from flask import Blueprint, request, jsonify
from controllers.doctor_controller import get_patients, get_patient_reports, add_doctor_note
from middleware.auth_middleware import token_required

doctor_bp = Blueprint("doctor_bp", __name__)

@doctor_bp.route("/patients", methods=["GET"])
@token_required
def patients(current_user):
    if current_user.get("role") != "doctor":
        return jsonify({"message": "Access denied"}), 403
    
    response, status = get_patients()
    status_code = 200 if status else 400
    return jsonify(response), status_code

@doctor_bp.route("/patients/<patient_id>/reports", methods=["GET"])
@token_required
def patient_reports(current_user, patient_id):
    if current_user.get("role") != "doctor":
        return jsonify({"message": "Access denied"}), 403
    
    response, status = get_patient_reports(patient_id)
    status_code = 200 if status else 400
    return jsonify(response), status_code

@doctor_bp.route("/notes", methods=["POST"])
@token_required
def add_note(current_user):
    if current_user.get("role") != "doctor":
        return jsonify({"message": "Access denied"}), 403
    
    data = request.get_json()
    doctor_id = str(current_user["_id"])
    patient_id = data.get("patientId")
    report_id = data.get("reportId")
    notes = data.get("notes")
    
    response, status = add_doctor_note(doctor_id, patient_id, report_id, notes)
    status_code = 201 if status else 400
    return jsonify(response), status_code

