from database.mongo_connection import users_collection
from werkzeug.security import generate_password_hash, check_password_hash
from utils.token_helper import create_token, decode_token
from bson import ObjectId

def register_user(data):
    email = data.get("email")
    password = data.get("password")
    name = data.get("name", "")
    role = data.get("role", "patient")
    language = data.get("language", "en")

    if users_collection.find_one({"email": email}):
        return {"message": "Email already exists"}, False
    
    hashed_password = generate_password_hash(password)
    user_data = {
        "email": email,
        "password": hashed_password,
        "name": name,
        "role": role,
        "language": language,
        "medical_history": "",
        "lifestyle_info": ""
    }
    
    result = users_collection.insert_one(user_data)
    user_data["_id"] = str(result.inserted_id)
    del user_data["password"]
    
    token = create_token({"email": email, "user_id": str(result.inserted_id)})
    return {"message": "User registered successfully", "token": token, "user": user_data}, True

def login_user(data):
    email = data.get("email")
    password = data.get("password")

    user = users_collection.find_one({"email": email})
    if not user or not check_password_hash(user["password"], password):
        return {"message": "Invalid credentials"}, False

    user_data = {
        "_id": str(user["_id"]),
        "email": user["email"],
        "name": user.get("name", ""),
        "role": user.get("role", "patient"),
        "language": user.get("language", "en")
    }
    
    token = create_token({"email": email, "user_id": str(user["_id"])})
    return {"message": "Login Successful", "token": token, "user": user_data}, True

def verify_token(token):
    try:
        decoded = decode_token(token)
        email = decoded["data"].get("email")
        user = users_collection.find_one({"email": email})
        
        if not user:
            return None
        
        return {
            "_id": str(user["_id"]),
            "email": user["email"],
            "name": user.get("name", ""),
            "role": user.get("role", "patient"),
            "language": user.get("language", "en")
        }
    except:
        return None

