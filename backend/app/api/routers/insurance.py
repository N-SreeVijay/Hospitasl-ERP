from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.insurance_claim import InsuranceClaim

router = APIRouter(prefix="/insurance", tags=["insurance"])


@router.get("/claims")
def list_claims(db: Session = Depends(get_db)) -> list[dict]:
    rows = db.scalars(select(InsuranceClaim).order_by(InsuranceClaim.id.desc())).all()
    return [
        {
            "id": c.claim_code,
            "patient": c.patient_name,
            "provider": c.provider_name,
            "amount": c.amount,
            "status": c.status
        }
        for c in rows
    ]
