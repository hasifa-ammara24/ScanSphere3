import jwt
from datetime import datetime, timedelta
from config import JWT_SECRET

def create_token(data):
    payload = {
        "data": data,
        "exp": datetime.utcnow() + timedelta(days=1)
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")

def decode_token(token):
    return jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
