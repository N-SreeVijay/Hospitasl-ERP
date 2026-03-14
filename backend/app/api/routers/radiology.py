from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.radiology_queue import RadiologyQueue

router = APIRouter(prefix="/radiology", tags=["radiology"])


@router.get("/queue")
def radiology_queue(db: Session = Depends(get_db)) -> list[dict]:
    rows = db.scalars(select(RadiologyQueue).order_by(RadiologyQueue.id.desc())).all()
    return [
        {
            "patient": r.patient_name,
            "scan": r.scan_type,
            "urgency": r.urgency,
            "status": r.status,
            "ordered_by": r.ordered_by
        }
        for r in rows
    ]
