from flask import Blueprint, request, jsonify
from controllers.medicine_controller import verify_medicines, get_user_medicines
from middleware.auth_middleware import token_required

medicine_bp = Blueprint("medicine_bp", __name__)

@medicine_bp.route("/verify", methods=["POST"])
@token_required
def verify(current_user):
    data = request.get_json()
    user_id = str(current_user["_id"])
    medicines = data.get("medicines", [])
    symptoms = data.get("symptoms", "")
    
    response, status = verify_medicines(user_id, medicines, symptoms)
    status_code = 200 if status else 400
    return jsonify(response), status_code

@medicine_bp.route("", methods=["GET"])
@token_required
def get_all(current_user):
    user_id = str(current_user["_id"])
    response, status = get_user_medicines(user_id)
    status_code = 200 if status else 400
    return jsonify(response), status_code

