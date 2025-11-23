from flask import Blueprint, request, jsonify
from controllers.hospital_controller import get_nearby_hospitals, get_all_hospitals, send_emergency_notification
from middleware.auth_middleware import token_required

hospital_bp = Blueprint("hospital_bp", __name__)

@hospital_bp.route("/nearby", methods=["GET"])
@token_required
def nearby(current_user):
    lat = request.args.get("lat", type=float)
    lng = request.args.get("lng", type=float)
    
    if lat and lng:
        response, status = get_nearby_hospitals(lat, lng)
    else:
        response, status = get_all_hospitals()
    
    status_code = 200 if status else 400
    return jsonify(response), status_code

@hospital_bp.route("", methods=["GET"])
@token_required
def get_all(current_user):
    response, status = get_all_hospitals()
    status_code = 200 if status else 400
    return jsonify(response), status_code

@hospital_bp.route("/emergency", methods=["POST"])
@token_required
def emergency(current_user):
    data = request.get_json()
    user_id = str(current_user["_id"])
    
    response, status = send_emergency_notification(user_id, data)
    status_code = 200 if status else 400
    return jsonify(response), status_code

