from flask import Blueprint, request
from controllers.auth_controller import register_user, login_user

auth_bp = Blueprint("auth_bp", __name__)

@auth_bp.route("/register", methods=["POST"])
def register():
    data = request.get_json()
    response, status = register_user(data)
    return response, (200 if status else 400)

@auth_bp.route("/login", methods=["POST"])
def login():
    data = request.get_json()
    response, status = login_user(data)
    return response, (200 if status else 401)
