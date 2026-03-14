from datetime import datetime
from sqlalchemy import DateTime, Integer, String, Float
from sqlalchemy.orm import Mapped, mapped_column
from app.db.base import Base

class InsuranceClaim(Base):
    __tablename__ = "insurance_claims"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    claim_code: Mapped[str] = mapped_column(String(40), nullable=False, unique=True, index=True)
    patient_name: Mapped[str] = mapped_column(String(120), nullable=False)
    provider_name: Mapped[str] = mapped_column(String(120), nullable=False) # Star Health, HDFC Ergo, etc.
    amount: Mapped[float] = mapped_column(Float, nullable=False)
    status: Mapped[str] = mapped_column(String(40), nullable=False, default="Submitted") # Submitted, Review, Approved, Rejected
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
