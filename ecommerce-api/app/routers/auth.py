"""
Auth router — registration and login endpoints.
"""

from fastapi import APIRouter, Depends, Request
from sqlalchemy.orm import Session

from app.database import get_db
from app.schemas.user import UserCreate, UserResponse
from app.services.auth_service import register_user, authenticate_user
from app.utils.limiter import limiter

router = APIRouter(prefix="/auth", tags=["Authentication"])


# ─── Token response schema (inline, small enough) ───

from pydantic import BaseModel


class TokenResponse(BaseModel):
    access_token: str
    token_type: str


# ─── Endpoints ───


@router.post("/register", response_model=UserResponse, status_code=201)
@limiter.limit("5/minute")
async def register(request: Request, user_data: UserCreate, db: Session = Depends(get_db)):
    """
    Register a new user account.

    - Validates email format and password length (min 8 chars).
    - Returns the created user profile (without password).
    """
    new_user = register_user(db, user_data)
    return new_user


@router.post("/login", response_model=TokenResponse)
@limiter.limit("10/minute")
async def login(request: Request, user_data: UserCreate, db: Session = Depends(get_db)):
    """
    Authenticate and receive a JWT access token.

    - Send email + password in the request body.
    - Returns `{ access_token, token_type }` on success.
    - Use the token as `Authorization: Bearer <token>` for protected routes.
    """
    token_data = authenticate_user(db, user_data.email, user_data.password)
    return token_data
