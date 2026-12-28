from uuid import uuid4
from fastapi import HTTPException
from app.schemas.project import ProjectCreate
from app.models.project import Project
from app.repositories.project_repository import create_project
from app.storage.storage_paths import PROJECTS_DIR
from app.storage.json_manager import write_json


def create_new_project(data: ProjectCreate):

    if not data.name.strip():
        raise HTTPException(
            status_code=400,
            detail="Please enter project name"
        )

    project_id = "PRJ-" + str(uuid4())

    new_project = Project(
        project_id=project_id,
        name=data.name.strip(),
        description=data.description.strip()
    )

    project_folder = PROJECTS_DIR / project_id
    project_folder.mkdir(parents=True, exist_ok=False)

    folders = [
        "har_files",
        "collections",
        "scripts",
        "test_data",
        "configurations",
        "executions",
        "logs",
        "reports"
    ]

    for folder in folders:
        (project_folder / folder).mkdir()

    project_data = new_project.model_dump()

    write_json(project_folder / "project.json", project_data)

    create_project(project_data)

    return project_data