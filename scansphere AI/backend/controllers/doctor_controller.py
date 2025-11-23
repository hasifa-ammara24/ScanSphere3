from database.mongo_connection import users_collection, reports_collection, doctor_notes_collection
from datetime import datetime
from bson import ObjectId

def get_patients():
    try:
        patients = list(users_collection.find({"role": "patient"}))
        for patient in patients:
            patient["_id"] = str(patient["_id"])
            del patient["password"]
        return {"patients": patients}, True
    except Exception as e:
        return {"message": str(e)}, False

def get_patient_reports(patient_id):
    try:
        reports = list(reports_collection.find({"user_id": patient_id}).sort("upload_date", -1))
        for report in reports:
            report["_id"] = str(report["_id"])
        return {"reports": reports}, True
    except Exception as e:
        return {"message": str(e)}, False

def add_doctor_note(doctor_id, patient_id, report_id, notes):
    try:
        note_data = {
            "doctor_id": doctor_id,
            "patient_id": patient_id,
            "report_id": report_id,
            "notes": notes,
            "timestamp": datetime.utcnow()
        }
        
        result = doctor_notes_collection.insert_one(note_data)
        return {"message": "Note added successfully", "note_id": str(result.inserted_id)}, True
    except Exception as e:
        return {"message": str(e)}, False

