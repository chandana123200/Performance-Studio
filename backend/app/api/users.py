from fastapi import APIRouter, Depends
from app.core.permissions import require_admin

router = APIRouter()


@router.get("/admin/check")
def check_admin(user=Depends(require_admin)):

    return {
        "message": "Admin access allowed",
        "role": user["role"]
    }