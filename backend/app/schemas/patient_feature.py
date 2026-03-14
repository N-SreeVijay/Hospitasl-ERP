from datetime import datetime

from pydantic import BaseModel, Field


class PatientFeatureCatalogItem(BaseModel):
    key: str
    label: str
    category: str
    allowed_roles: list[str]
    has_access: bool


class PatientFeatureUpsert(BaseModel):
    status: str = Field(default="enabled", max_length=30)
    payload: dict = Field(default_factory=dict)
    notes: str | None = None


class PatientFeatureOut(BaseModel):
    id: int
    patient_id: int
    feature_key: str
    status: str
    payload: dict
    notes: str | None
    updated_by: str | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
