import time
from app.core.security import generate_session_token

sessions = {}

def create_session(user_id):
    token = generate_session_token()

    sessions[token] = {
        "user_id": user_id,
        "expiry_time": time.time() + 1800
    }

    return token


def verify_session(token):
    session = sessions.get(token)

    if not session:
        return None

    if time.time() >= session["expiry_time"]:
        sessions.pop(token, None)
        return None

    return session["user_id"]