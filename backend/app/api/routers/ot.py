from fastapi import APIRouter, Depends
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.ot_schedule import OTSchedule

router = APIRouter(prefix="/ot", tags=["ot"])


@router.get("/schedule")
def ot_schedule(db: Session = Depends(get_db)) -> list[dict]:
    rows = db.scalars(select(OTSchedule).order_by(OTSchedule.start_time.asc())).all()
    return [
        {
            "ot": r.ot_room,
            "patient": r.patient_name,
            "procedure": r.procedure_name,
            "surgeon": r.surgeon_name,
            "time": f"{r.start_time.strftime('%H:%M')}–{r.end_time.strftime('%H:%M')}",
            "status": r.status
        }
        for r in rows
    ]
