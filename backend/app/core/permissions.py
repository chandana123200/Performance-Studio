from fastapi import Depends, HTTPException
from app.dependencies import get_current_user


def require_admin(user=Depends(get_current_user)):

    if user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Access denied. Admin only"
        )

    return user