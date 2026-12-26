from app.storage.json_manager import read_json, write_json
from app.storage.storage_paths import USERS_FILE


def get_all_users():
    if not USERS_FILE.exists():
        USERS_FILE.parent.mkdir(parents=True, exist_ok=True)
        write_json(USERS_FILE, [])

    return read_json(USERS_FILE)


def get_user_by_email(email: str):
    users = get_all_users()

    for user in users:
        if user["email"] == email:
            return user

    return None


def create_user(user_data):
    users = get_all_users()
    users.append(user_data)
    write_json(USERS_FILE, users)

    return user_data


def get_user_by_id(user_id):
    users = get_all_users()

    for user in users:
        if user["user_id"] == user_id:
            return user

    return None