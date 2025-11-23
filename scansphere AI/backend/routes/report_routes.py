from flask import Blueprint, request, jsonify
from controllers.report_controller import upload_report, get_user_reports, get_report_by_id, delete_report
from middleware.auth_middleware import token_required

report_bp = Blueprint("report_bp", __name__)

@report_bp.route("/upload", methods=["POST"])
@token_required
def upload(current_user):
    user_id = str(current_user["_id"])
    files = request.files
    data = request.form.to_dict()
    
    response, status = upload_report(user_id, files, data)
    status_code = 201 if status else 400
    return jsonify(response), status_code

@report_bp.route("", methods=["GET"])
@token_required
def get_all(current_user):
    user_id = str(current_user["_id"])
    response, status = get_user_reports(user_id)
    status_code = 200 if status else 400
    return jsonify(response), status_code

@report_bp.route("/<report_id>", methods=["GET"])
@token_required
def get_one(current_user, report_id):
    user_id = str(current_user["_id"])
    try:
        response, status = get_report_by_id(report_id, user_id)
        status_code = 200 if status else 404
        return jsonify(response), status_code
    except Exception as e:
        return jsonify({"message": str(e), "error": "Failed to fetch report"}), 500

@report_bp.route("/<report_id>", methods=["DELETE"])
@token_required
def delete(current_user, report_id):
    user_id = str(current_user["_id"])
    response, status = delete_report(report_id, user_id)
    status_code = 200 if status else 404
    return jsonify(response), status_code

