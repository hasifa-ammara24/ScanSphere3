from flask import Blueprint, request, jsonify
from controllers.history_controller import get_user_history, compare_reports
from middleware.auth_middleware import token_required

history_bp = Blueprint("history_bp", __name__)

@history_bp.route("", methods=["GET"])
@token_required
def get_history(current_user):
    user_id = str(current_user["_id"])
    response, status = get_user_history(user_id)
    status_code = 200 if status else 400
    return jsonify(response), status_code

@history_bp.route("/compare", methods=["GET"])
@token_required
def compare(current_user):
    user_id = str(current_user["_id"])
    report1_id = request.args.get("report1")
    report2_id = request.args.get("report2")
    
    response, status = compare_reports(user_id, report1_id, report2_id)
    status_code = 200 if status else 400
    return jsonify(response), status_code

