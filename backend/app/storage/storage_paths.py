from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]

USERS_FILE = BASE_DIR / "data" / "users" / "users.json"

PROJECTS_DIR = BASE_DIR / "data" / "projects"
PROJECTS_FILE = PROJECTS_DIR / "projects.json"
