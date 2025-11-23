from models.user_model import users_collection
from werkzeug.security import generate_password_hash, check_password_hash
from utils.token_helper import create_token

def register_user(data):
    email = data.get("email")
    password = data.get("password")

    if users_collection.find_one({"email": email}):
        return {"message": "Email already exists"}, False
    
    hashed_password = generate_password_hash(password)
    users_collection.insert_one({"email": email, "password": hashed_password})
    return {"message": "User registered successfully"}, True

def login_user(data):
    email = data.get("email")
    password = data.get("password")

    user = users_collection.find_one({"email": email})
    if not user or not check_password_hash(user["password"], password):
        return {"message": "Invalid credentials"}, False

    token = create_token({"email": email})
    return {"message": "Login Successful", "token": token}, True
