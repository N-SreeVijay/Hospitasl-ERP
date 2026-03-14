from pydantic import BaseModel, EmailStr, Field


class UserCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    role: str = Field(default="staff", max_length=40)
    department: str = Field(default="General", max_length=80)
    is_active: bool = True
    mfa_enabled: bool = False


class UserUpdate(BaseModel):
    full_name: str | None = Field(default=None, min_length=2, max_length=120)
    role: str | None = Field(default=None, max_length=40)
    department: str | None = Field(default=None, max_length=80)
    is_active: bool | None = None
    mfa_enabled: bool | None = None
