from datetime import datetime
from sqlalchemy import DateTime, Integer, String
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class OTSchedule(Base):
    __tablename__ = "ot_schedules"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    ot_room: Mapped[str] = mapped_column(String(20), nullable=False) # OT-1, OT-2, etc.
    patient_name: Mapped[str] = mapped_column(String(120), nullable=False)
    procedure_name: Mapped[str] = mapped_column(String(200), nullable=False)
    surgeon_name: Mapped[str] = mapped_column(String(120), nullable=False)
    start_time: Mapped[datetime] = mapped_column(DateTime, nullable=False)
    end_time: Mapped[datetime] = mapped_column(DateTime, nullable=False)
    status: Mapped[str] = mapped_column(String(40), nullable=False, default="Scheduled") # Done, Active, Scheduled
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
