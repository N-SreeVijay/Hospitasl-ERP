from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.rbac import PATIENT_FEATURE_CATALOG, can_access_feature, get_feature_roles
from app.core.security import get_current_role, get_current_user_claims
from app.db.session import get_db
from app.models.patient import Patient
from app.models.patient_feature_state import PatientFeatureState
from app.schemas.patient_feature import PatientFeatureCatalogItem, PatientFeatureOut, PatientFeatureUpsert
from app.schemas.patient import PatientCreate, PatientOut

router = APIRouter(prefix="/patients", tags=["patients"])


def _require_feature_or_403(role: str, feature_key: str) -> None:
    if not can_access_feature(role, feature_key):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Role '{role}' is not allowed for feature '{feature_key}'.",
        )


@router.get("", response_model=list[PatientOut])
def list_patients(
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> list[Patient]:
    _require_feature_or_403(role, "patients.advanced_search_api")
    return db.scalars(select(Patient).order_by(Patient.id.desc())).all()


@router.post("", response_model=PatientOut, status_code=status.HTTP_201_CREATED)
def create_patient(
    payload: PatientCreate,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> Patient:
    _require_feature_or_403(role, "patients.online_registration")

    latest_id = db.scalar(select(func.max(Patient.id))) or 0
    patient_code = f"P-{(478 + latest_id + 1):05d}"

    row = Patient(
        patient_code=patient_code,
        full_name=payload.full_name,
        date_of_birth=payload.date_of_birth,
        gender=payload.gender,
        blood_group=payload.blood_group,
        phone=payload.phone,
        admission_type=payload.admission_type,
        department=payload.department,
        assigned_doctor=payload.assigned_doctor,
        status=payload.status,
    )
    db.add(row)
    db.commit()
    db.refresh(row)
    return row


@router.get("/features/catalog", response_model=list[PatientFeatureCatalogItem])
def get_patient_feature_catalog(role: str = Depends(get_current_role)) -> list[PatientFeatureCatalogItem]:
    items: list[PatientFeatureCatalogItem] = []
    for item in PATIENT_FEATURE_CATALOG:
        key = item["key"]
        items.append(
            PatientFeatureCatalogItem(
                key=key,
                label=item["label"],
                category=item["category"],
                allowed_roles=sorted(get_feature_roles(key)),
                has_access=can_access_feature(role, key),
            )
        )
    return items


@router.get("/{patient_id}", response_model=PatientOut)
def get_patient(
    patient_id: int,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> Patient:
    _require_feature_or_403(role, "patients.advanced_search_api")

    row = db.get(Patient, patient_id)
    if not row:
        raise HTTPException(status_code=404, detail="Patient not found")
    return row


@router.get("/{patient_id}/features", response_model=list[PatientFeatureOut])
def list_patient_feature_states(
    patient_id: int,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> list[PatientFeatureState]:
    _require_feature_or_403(role, "patients.advanced_search_api")

    patient = db.get(Patient, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    return db.scalars(
        select(PatientFeatureState)
        .where(PatientFeatureState.patient_id == patient_id)
        .order_by(PatientFeatureState.feature_key.asc())
    ).all()


@router.get("/{patient_id}/features/{feature_key:path}", response_model=PatientFeatureOut)
def get_patient_feature_state(
    patient_id: int,
    feature_key: str,
    db: Session = Depends(get_db),
    role: str = Depends(get_current_role),
) -> PatientFeatureState:
    _require_feature_or_403(role, feature_key)

    patient = db.get(Patient, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    state = db.scalar(
        select(PatientFeatureState).where(
            PatientFeatureState.patient_id == patient_id,
            PatientFeatureState.feature_key == feature_key,
        )
    )
    if not state:
        raise HTTPException(status_code=404, detail="Feature state not found")
    return state


@router.put("/{patient_id}/features/{feature_key:path}", response_model=PatientFeatureOut)
def upsert_patient_feature_state(
    patient_id: int,
    feature_key: str,
    payload: PatientFeatureUpsert,
    db: Session = Depends(get_db),
    claims: dict = Depends(get_current_user_claims),
    role: str = Depends(get_current_role),
) -> PatientFeatureState:
    _require_feature_or_403(role, feature_key)

    patient = db.get(Patient, patient_id)
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    if not any(item["key"] == feature_key for item in PATIENT_FEATURE_CATALOG):
        raise HTTPException(status_code=400, detail="Unknown patient feature key")

    row = db.scalar(
        select(PatientFeatureState).where(
            PatientFeatureState.patient_id == patient_id,
            PatientFeatureState.feature_key == feature_key,
        )
    )

    actor = str(claims.get("email", "unknown"))
    if row:
        row.status = payload.status
        row.payload = payload.payload
        row.notes = payload.notes
        row.updated_by = actor
    else:
        row = PatientFeatureState(
            patient_id=patient_id,
            feature_key=feature_key,
            status=payload.status,
            payload=payload.payload,
            notes=payload.notes,
            updated_by=actor,
        )
        db.add(row)

    db.commit()
    db.refresh(row)
    return row
