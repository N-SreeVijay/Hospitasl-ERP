from datetime import datetime

from pydantic import BaseModel, Field


class FeatureCatalogItem(BaseModel):
    key: str
    module: str
    allowed_roles: list[str]
    has_access: bool


class FeatureRuntimeUpsert(BaseModel):
    scope_type: str = Field(default="global", max_length=30)
    scope_id: str = Field(default="global", max_length=80)
    status: str = Field(default="enabled", max_length=30)
    payload: dict = Field(default_factory=dict)
    notes: str | None = None


class FeatureRuntimeOut(BaseModel):
    id: int
    feature_key: str
    scope_type: str
    scope_id: str
    status: str
    payload: dict
    notes: str | None
    updated_by: str | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
