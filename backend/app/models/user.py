from pydantic import BaseModel


class User(BaseModel):
    user_id: str
    full_name: str
    email: str
    password_hash: str
    role: str
    is_active: bool = True