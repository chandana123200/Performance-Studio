from app.storage.json_manager import read_json, write_json
from app.storage.storage_paths import PROJECTS_FILE


def get_all_projects():
    if not PROJECTS_FILE.exists():
        PROJECTS_FILE.parent.mkdir(parents=True, exist_ok=True)
        write_json(PROJECTS_FILE, [])

    return read_json(PROJECTS_FILE)


def create_project(project_data):
    projects = get_all_projects()
    projects.append(project_data)
    write_json(PROJECTS_FILE, projects)

    return project_data
def get_project_by_id(project_id):
    projects = get_all_projects()

    for project in projects:
        if project["project_id"] == project_id:
            return project

    return None