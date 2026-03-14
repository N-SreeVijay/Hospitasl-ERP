from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.lab_order import LabOrder

router = APIRouter(prefix="/lab", tags=["lab"])


@router.get("/orders")
def list_lab_orders(db: Session = Depends(get_db)) -> list[dict]:
    rows = db.scalars(select(LabOrder).order_by(LabOrder.id.desc())).all()
    return [
        {
            "id": r.id,
            "order_code": r.order_code,
            "patient_name": r.patient_name,
            "test_name": r.test_name,
            "ordered_by": r.ordered_by,
            "status": r.status,
            "result_flag": r.result_flag,
            "time": r.created_at.strftime("%H:%M") if r.created_at else "--:--"
        }
        for r in rows
    ]
