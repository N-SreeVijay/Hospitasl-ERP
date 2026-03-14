from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.rbac import FEATURE_ROLE_ACCESS, can_access_feature, get_feature_roles
from app.core.security import get_current_role, get_current_user_claims
from app.core.realtime import get_realtime_manager
from app.db.session import get_db
from app.models.feature_runtime_state import FeatureRuntimeState
from app.schemas.feature_runtime import FeatureCatalogItem, FeatureRuntimeOut, FeatureRuntimeUpsert

router = APIRouter(prefix="/features", tags=["features"])


@router.get("/catalog", response_model=list[FeatureCatalogItem])
def feature_catalog(role: str = Depends(get_current_role)) -> list[FeatureCatalogItem]:
    rows: list[FeatureCatalogItem] = []
    for key in sorted(FEATURE_ROLE_ACCESS.keys()):
        module = key.split(".", 1)[0] if "." in key else "system"
        rows.append(
            FeatureCatalogItem(
                key=key,
                module=module,
                allowed_roles=sorted(get_feature_roles(key)),
                has_access=can_access_feature(role, key),
            )
        )
    return rows


@router.get("/states", response_model=list[FeatureRuntimeOut])
def list_feature_states(
    scope_type: str | None = None,
    scope_id: str | None = None,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> list[FeatureRuntimeState]:
    stmt = select(FeatureRuntimeState)

    if scope_type:
        stmt = stmt.where(FeatureRuntimeState.scope_type == scope_type)
    if scope_id:
        stmt = stmt.where(FeatureRuntimeState.scope_id == scope_id)

    rows = db.scalars(stmt.order_by(FeatureRuntimeState.feature_key.asc())).all()
    if role == "super_admin":
        return rows

    return [row for row in rows if can_access_feature(role, row.feature_key)]


@router.get("/states/{feature_key:path}", response_model=FeatureRuntimeOut)
def get_feature_state(
    feature_key: str,
    scope_type: str = "global",
    scope_id: str = "global",
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> FeatureRuntimeState:
    if not can_access_feature(role, feature_key):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Role '{role}' is not allowed for feature '{feature_key}'.",
        )

    row = db.scalar(
        select(FeatureRuntimeState).where(
            FeatureRuntimeState.feature_key == feature_key,
            FeatureRuntimeState.scope_type == scope_type,
            FeatureRuntimeState.scope_id == scope_id,
        )
    )
    if not row:
        raise HTTPException(status_code=404, detail="Feature runtime state not found")
    return row


@router.put("/states/{feature_key:path}", response_model=FeatureRuntimeOut)
async def upsert_feature_state(
    feature_key: str,
    payload: FeatureRuntimeUpsert,
    db: Session = Depends(get_db),
    claims: dict = Depends(get_current_user_claims),
    role: str = Depends(get_current_role),
) -> FeatureRuntimeState:
    if feature_key not in FEATURE_ROLE_ACCESS:
        raise HTTPException(status_code=400, detail="Unknown feature key")

    if not can_access_feature(role, feature_key):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Role '{role}' is not allowed for feature '{feature_key}'.",
        )

    row = db.scalar(
        select(FeatureRuntimeState).where(
            FeatureRuntimeState.feature_key == feature_key,
            FeatureRuntimeState.scope_type == payload.scope_type,
            FeatureRuntimeState.scope_id == payload.scope_id,
        )
    )

    actor = str(claims.get("email", "unknown"))
    if row:
        row.status = payload.status
        row.payload = payload.payload
        row.notes = payload.notes
        row.updated_by = actor
    else:
        row = FeatureRuntimeState(
            feature_key=feature_key,
            scope_type=payload.scope_type,
            scope_id=payload.scope_id,
            status=payload.status,
            payload=payload.payload,
            notes=payload.notes,
            updated_by=actor,
        )
        db.add(row)

    db.commit()
    db.refresh(row)

    manager = get_realtime_manager()
    await manager.broadcast_json(
        {
            "type": "feature_runtime_updated",
            "feature_key": row.feature_key,
            "scope_type": row.scope_type,
            "scope_id": row.scope_id,
            "status": row.status,
            "payload": row.payload,
            "updated_by": row.updated_by,
            "updated_at": row.updated_at.isoformat() if row.updated_at else None,
        }
    )

    return row
