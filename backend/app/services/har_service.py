import json
from uuid import uuid4, UUID
from datetime import datetime
from fastapi import HTTPException, UploadFile
from fastapi.responses import FileResponse
from app.storage.storage_paths import PROJECTS_DIR
from app.storage.json_manager import write_json, read_json
from app.repositories.project_repository import get_project_by_id


# Upload HAR File

async def upload_har_file(project_id: str, file: UploadFile):

    project = get_project_by_id(project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    if not file.filename or not file.filename.lower().endswith(".har"):
        raise HTTPException(
            status_code=400,
            detail="Only HAR files are allowed"
        )

    max_size = 100 * 1024 * 1024

    content = await file.read(max_size + 1)

    if len(content) > max_size:
        raise HTTPException(
            status_code=400,
            detail="File size must not exceed 100 MB"
        )

    try:
        har_data = json.loads(content)

        entries = har_data["log"]["entries"]

        if not isinstance(entries, list):
            raise ValueError("Invalid entries")

    except (ValueError, KeyError, TypeError):
        raise HTTPException(
            status_code=400,
            detail="Invalid HAR file"
        )

    file_id = str(uuid4())

    har_folder = PROJECTS_DIR / project_id / "har_files"

    har_folder.mkdir(parents=True, exist_ok=True)

    file_path = har_folder / f"{file_id}.har"

    with open(file_path, "wb") as har_file:
        har_file.write(content)

    metadata = {
        "file_id": file_id,
        "file_name": file.filename,
        "file_type": "HAR",
        "file_size": len(content),
        "request_count": len(entries),
        "uploaded_at": datetime.now().isoformat()
    }

    write_json(
        har_folder / f"{file_id}.json",
        metadata
    )

    return metadata


# View Uploaded HAR Files

def get_uploaded_har_files(project_id: str):

    project = get_project_by_id(project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    har_folder = PROJECTS_DIR / project_id / "har_files"

    uploaded_files = []

    for file in har_folder.glob("*.json"):

        metadata = read_json(file)

        uploaded_files.append(metadata)

    return uploaded_files


# Download HAR File

def download_har_file(project_id: str, file_id: str):

    project = get_project_by_id(project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    try:
        file_id = str(UUID(file_id))

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    har_folder = PROJECTS_DIR / project_id / "har_files"

    file_path = har_folder / f"{file_id}.har"

    metadata_path = har_folder / f"{file_id}.json"

    if not file_path.is_file() or not metadata_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="HAR file not found"
        )

    metadata = read_json(metadata_path)

    return FileResponse(
        path=file_path,
        filename=metadata["file_name"],
        media_type="application/octet-stream"
    )


# Delete HAR File

def delete_har_file(project_id: str, file_id: str):

    project = get_project_by_id(project_id)

    if project is None:
        raise HTTPException(
            status_code=404,
            detail="Project not found"
        )

    try:
        file_id = str(UUID(file_id))

    except ValueError:
        raise HTTPException(
            status_code=400,
            detail="Invalid file ID"
        )

    har_folder = PROJECTS_DIR / project_id / "har_files"

    file_path = har_folder / f"{file_id}.har"

    metadata_path = har_folder / f"{file_id}.json"

    if not file_path.is_file() or not metadata_path.is_file():
        raise HTTPException(
            status_code=404,
            detail="HAR file not found"
        )

    file_path.unlink()

    metadata_path.unlink()

    return {
        "message": "HAR file deleted successfully"
    }