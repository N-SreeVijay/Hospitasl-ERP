from datetime import datetime
from sqlalchemy import DateTime, Integer, String
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class RadiologyQueue(Base):
    __tablename__ = "radiology_queue"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    patient_name: Mapped[str] = mapped_column(String(120), nullable=False)
    scan_type: Mapped[str] = mapped_column(String(100), nullable=False)  # Echo, MRI, X-Ray
    urgency: Mapped[str] = mapped_column(String(40), nullable=False, default="Routine") # STAT, Urgent, Routine
    status: Mapped[str] = mapped_column(String(40), nullable=False, default="Waiting") # Scheduled, Waiting, Done
    ordered_by: Mapped[str | None] = mapped_column(String(120), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
