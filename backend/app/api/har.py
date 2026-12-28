from fastapi import APIRouter, UploadFile, File, Depends
from app.services.har_service import (
    upload_har_file,
    get_uploaded_har_files,
    download_har_file,
    delete_har_file
)
from app.dependencies import get_current_user

router = APIRouter()


# Upload HAR File

@router.post("/projects/{project_id}/har", status_code=201)
async def upload_har(
    project_id: str,
    file: UploadFile = File(...),
    user=Depends(get_current_user)
):
    return await upload_har_file(project_id, file)


# View Uploaded HAR Files

@router.get("/projects/{project_id}/har")
def view_uploaded_har_files(
    project_id: str,
    user=Depends(get_current_user)
):
    return get_uploaded_har_files(project_id)


# Download HAR File

@router.get("/projects/{project_id}/har/{file_id}/download")
def download_har(
    project_id: str,
    file_id: str,
    user=Depends(get_current_user)
):
    return download_har_file(project_id, file_id)


# Delete HAR File

@router.delete("/projects/{project_id}/har/{file_id}")
def delete_har(
    project_id: str,
    file_id: str,
    user=Depends(get_current_user)
):
    return delete_har_file(project_id, file_id)