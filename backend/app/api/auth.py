from fastapi import APIRouter, Response, Cookie, HTTPException
from app.schemas.auth import RegisterRequest, LoginRequest
from app.services.auth_service import register_user, login_user
from app.core.session import verify_session
from app.repositories.user_repository import get_user_by_id

router = APIRouter()


@router.post("/register")
def register(data: RegisterRequest):
    return register_user(data)


@router.post("/login")
def login(data: LoginRequest, response: Response):

    result = login_user(data)

    response.set_cookie(
        key="session_token",
        value=result["token"],
        httponly=True,
        samesite="lax"
    )

    return {"message": result["message"]}


@router.get("/me")
def check_session(session_token: str = Cookie(default=None)):

    user_id = verify_session(session_token)

    if not user_id:
        raise HTTPException(
            status_code=401,
            detail="Please login"
        )

    user = get_user_by_id(user_id)

    if not user or not user["is_active"]:
        raise HTTPException(
            status_code=401,
            detail="Invalid or inactive user"
        )

    return {
        "message": "Session is valid",
        "user_id": user_id,
        "full_name": user["full_name"],
        "role": user["role"]
    }