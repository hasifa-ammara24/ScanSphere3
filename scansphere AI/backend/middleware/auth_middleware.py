from functools import wraps
from flask import request, jsonify
from utils.token_helper import decode_token
from database.mongo_connection import users_collection

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None
        
        if "Authorization" in request.headers:
            auth_header = request.headers["Authorization"]
            try:
                token = auth_header.split(" ")[1]  # Bearer <token>
            except IndexError:
                return jsonify({"message": "Invalid token format"}), 401
        
        if not token:
            return jsonify({"message": "Token is missing"}), 401
        
        try:
            decoded = decode_token(token)
            email = decoded["data"].get("email")
            user = users_collection.find_one({"email": email})
            
            if not user:
                return jsonify({"message": "User not found"}), 401
            
            # Add user to kwargs
            kwargs["current_user"] = user
            return f(*args, **kwargs)
        except Exception as e:
            return jsonify({"message": str(e)}), 401
    
    return decorated

