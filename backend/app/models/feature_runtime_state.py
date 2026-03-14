from datetime import datetime

from sqlalchemy import DateTime, Integer, JSON, String, Text, UniqueConstraint
from sqlalchemy.orm import Mapped, mapped_column

from app.db.base import Base


class FeatureRuntimeState(Base):
    __tablename__ = "feature_runtime_states"
    __table_args__ = (
        UniqueConstraint("feature_key", "scope_type", "scope_id", name="uq_feature_scope"),
    )

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)
    feature_key: Mapped[str] = mapped_column(String(120), nullable=False, index=True)
    scope_type: Mapped[str] = mapped_column(String(30), nullable=False, default="global", index=True)
    scope_id: Mapped[str] = mapped_column(String(80), nullable=False, default="global", index=True)
    status: Mapped[str] = mapped_column(String(30), nullable=False, default="enabled")
    payload: Mapped[dict] = mapped_column(JSON, nullable=False, default=dict)
    notes: Mapped[str | None] = mapped_column(Text, nullable=True)
    updated_by: Mapped[str | None] = mapped_column(String(200), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow)
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
