from fastapi import APIRouter, Depends, HTTPException
from app.schemas.project import ProjectCreate
from app.services.project_service import create_new_project
from app.repositories.project_repository import get_all_projects, get_project_by_id
from app.dependencies import get_current_user

router = APIRouter()


@router.post("/projects", status_code=201)
def create_project(data: ProjectCreate, user=Depends(get_current_user)):
    return create_new_project(data)


@router.get("/projects")
def view_projects(user=Depends(get_current_user)):
    return get_all_projects()


@router.get("/projects/{project_id}")
def view_project_details(project_id: str, user=Depends(get_current_user)):
    project = get_project_by_id(project_id)

    if project is None:
        raise HTTPException(status_code=404, detail="Project not found")

    return project