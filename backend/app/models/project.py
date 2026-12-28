from pydantic import BaseModel

class Project(BaseModel):
    project_id: str
    name: str
    description: str