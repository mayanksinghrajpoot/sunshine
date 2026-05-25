"""
User Pydantic schemas (request / response).
"""

from datetime import datetime
from typing import Optional

from pydantic import BaseModel, EmailStr, Field


# ─── Request Schemas ───


class UserCreate(BaseModel):
    """Schema for user registration."""
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    full_name: Optional[str] = Field(None, max_length=255)


class UserUpdate(BaseModel):
    """Schema for updating user profile."""
    full_name: Optional[str] = Field(None, max_length=255)
    email: Optional[EmailStr] = None


class UserLogin(BaseModel):
    """Schema for user login."""
    email: EmailStr
    password: str


# ─── Response Schemas ───


class UserResponse(BaseModel):
    """Schema for returning user data (never includes password)."""
    id: int
    email: str
    full_name: Optional[str] = None
    is_active: bool
    role: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class UserListResponse(BaseModel):
    """Schema for paginated user list."""
    users: list[UserResponse]
    total: int
