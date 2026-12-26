import re
from fastapi import HTTPException
from uuid import uuid4

from app.schemas.auth import RegisterRequest, LoginRequest
from app.models.user import User
from app.core.security import hash_password, verify_password
from app.repositories.user_repository import get_user_by_email, create_user
from app.core.session import create_session


def register_user(data: RegisterRequest):

    email = data.email.strip().lower()

    existing_user = get_user_by_email(email)

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    if not data.full_name.strip():
        raise HTTPException(
            status_code=400,
            detail="Please enter your full name"
        )

    if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        raise HTTPException(
            status_code=400,
            detail="Please enter a valid email"
        )

    password_regex = r"(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}"

    if not re.fullmatch(password_regex, data.password):
        raise HTTPException(
            status_code=400,
            detail="Invalid password format"
        )

    hashed_password = hash_password(data.password)

    new_user = User(
        user_id=str(uuid4()),
        full_name=data.full_name.strip(),
        email=email,
        password_hash=hashed_password,
        role="user",
        is_active=True
    )

    create_user(new_user.model_dump())

    return {"message": "Registration successful"}


def login_user(data: LoginRequest):

    email = data.email.strip().lower()

    user = get_user_by_email(email)

    if not user:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(data.password, user["password_hash"]):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not user["is_active"]:
        raise HTTPException(
            status_code=403,
            detail="Account is inactive"
        )

    token = create_session(user["user_id"])

    return {
        "message": "Login successful",
        "token": token
    }