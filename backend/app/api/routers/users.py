from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import or_, select
from sqlalchemy.orm import Session

from app.core.rbac import can_access_feature
from app.core.security import get_current_role, get_current_user_claims
from app.db.session import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserUpdate

router = APIRouter(prefix="/users", tags=["users"])


@router.get("")
def list_users(
    search: str | None = Query(default=None),
    role: str | None = Query(default=None),
    department: str | None = Query(default=None),
    active: bool | None = Query(default=None),
    db: Session = Depends(get_db),
) -> list[dict]:
    stmt = select(User)

    if search:
        needle = f"%{search.strip()}%"
        stmt = stmt.where(or_(User.full_name.ilike(needle), User.email.ilike(needle), User.department.ilike(needle)))
    if role:
        stmt = stmt.where(User.role == role)
    if department:
        stmt = stmt.where(User.department == department)
    if active is not None:
        stmt = stmt.where(User.is_active == active)

    rows = db.scalars(stmt.order_by(User.id.desc())).all()
    return [
        {
            "id": u.id,
            "full_name": u.full_name,
            "email": u.email,
            "role": u.role,
            "department": u.department,
            "is_active": u.is_active,
            "mfa_enabled": u.mfa_enabled,
        }
        for u in rows
    ]


@router.get("/roles")
def get_user_roles(db: Session = Depends(get_db)) -> dict:
    roles = sorted({r for r in db.scalars(select(User.role)).all() if r})
    departments = sorted({d for d in db.scalars(select(User.department)).all() if d})
    return {"roles": roles, "departments": departments}


@router.post("", status_code=status.HTTP_201_CREATED)
def create_user(
    payload: UserCreate,
    db: Session = Depends(get_db),
    current_role: str = Depends(get_current_role),
) -> dict:
    if not can_access_feature(current_role, "users.add"):
        raise HTTPException(status_code=403, detail="Not allowed to add users")

    existing = db.scalar(select(User).where(User.email == str(payload.email).lower()))
    if existing:
        raise HTTPException(status_code=400, detail="User with this email already exists")

    row = User(
        full_name=payload.full_name,
        email=str(payload.email).lower(),
        role=payload.role,
        department=payload.department,
        is_active=payload.is_active,
        mfa_enabled=payload.mfa_enabled,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return {
        "id": row.id,
        "full_name": row.full_name,
        "email": row.email,
        "role": row.role,
        "department": row.department,
        "is_active": row.is_active,
        "mfa_enabled": row.mfa_enabled,
    }


@router.patch("/{user_id}")
def update_user(
    user_id: int,
    payload: UserUpdate,
    db: Session = Depends(get_db),
    current_role: str = Depends(get_current_role),
) -> dict:
    if not can_access_feature(current_role, "users.edit"):
        raise HTTPException(status_code=403, detail="Not allowed to edit users")

    row = db.get(User, user_id)
    if not row:
        raise HTTPException(status_code=404, detail="User not found")

    if payload.full_name is not None:
        row.full_name = payload.full_name
    if payload.role is not None:
        row.role = payload.role
    if payload.department is not None:
        row.department = payload.department
    if payload.is_active is not None:
        row.is_active = payload.is_active
    if payload.mfa_enabled is not None:
        row.mfa_enabled = payload.mfa_enabled

    db.commit()
    db.refresh(row)
    return {
        "id": row.id,
        "full_name": row.full_name,
        "email": row.email,
        "role": row.role,
        "department": row.department,
        "is_active": row.is_active,
        "mfa_enabled": row.mfa_enabled,
    }


@router.post("/{user_id}/toggle-active")
def toggle_user_active(
    user_id: int,
    db: Session = Depends(get_db),
    current_role: str = Depends(get_current_role),
) -> dict:
    if not can_access_feature(current_role, "users.toggle_active"):
        raise HTTPException(status_code=403, detail="Not allowed to change user active state")

    row = db.get(User, user_id)
    if not row:
        raise HTTPException(status_code=404, detail="User not found")

    row.is_active = not row.is_active
    db.commit()
    db.refresh(row)
    return {"id": row.id, "is_active": row.is_active}


@router.post("/{user_id}/toggle-mfa")
def toggle_user_mfa(
    user_id: int,
    db: Session = Depends(get_db),
    current_role: str = Depends(get_current_role),
) -> dict:
    if not can_access_feature(current_role, "users.toggle_mfa"):
        raise HTTPException(status_code=403, detail="Not allowed to change MFA state")

    row = db.get(User, user_id)
    if not row:
        raise HTTPException(status_code=404, detail="User not found")

    row.mfa_enabled = not row.mfa_enabled
    db.commit()
    db.refresh(row)
    return {"id": row.id, "mfa_enabled": row.mfa_enabled}
