from flask import Blueprint, request, jsonify
from controllers.auth_controller import register_user, login_user, verify_token
from middleware.auth_middleware import token_required

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    response, status = register_user(data)
    status_code = 201 if status else 400
    return jsonify(response), status_code

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    response, status = login_user(data)
    status_code = 200 if status else 401
    return jsonify(response), status_code

@auth_bp.route("/verify", methods=["GET"])
@token_required
def verify(current_user):
    user_data = {
        "_id": str(current_user["_id"]),
        "email": current_user["email"],
        "name": current_user.get("name", ""),
        "role": current_user.get("role", "patient"),
        "language": current_user.get("language", "en")
    }
    return jsonify({"user": user_data}), 200

