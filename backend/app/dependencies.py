from fastapi import Cookie, HTTPException
from app.core.session import verify_session
from app.repositories.user_repository import get_user_by_id


def get_current_user(session_token: str = Cookie(default=None)):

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

    return user