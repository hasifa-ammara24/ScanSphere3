from database.mongo_connection import reports_collection, users_collection
from datetime import datetime
from bson import ObjectId
import os
from werkzeug.utils import secure_filename
from config import UPLOAD_FOLDER, ALLOWED_EXTENSIONS

def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

def upload_report(user_id, files, data):
    try:
        scan_url = None
        report_url = None
        
        # Handle file uploads
        if "scan_image" in files:
            file = files["scan_image"]
            if file and allowed_file(file.filename):
                filename = secure_filename(f"{user_id}_{datetime.now().timestamp()}_{file.filename}")
                filepath = os.path.join(UPLOAD_FOLDER, filename)
                os.makedirs(UPLOAD_FOLDER, exist_ok=True)
                file.save(filepath)
                scan_url = f"/uploads/{filename}"
        
        if "report_pdf" in files:
            file = files["report_pdf"]
            if file and allowed_file(file.filename):
                filename = secure_filename(f"{user_id}_{datetime.now().timestamp()}_{file.filename}")
                filepath = os.path.join(UPLOAD_FOLDER, filename)
                os.makedirs(UPLOAD_FOLDER, exist_ok=True)
                file.save(filepath)
                report_url = f"/uploads/{filename}"
        
        # Create report document
        report_data = {
            "user_id": user_id,
            "upload_date": datetime.utcnow(),
            "scan_image_url": scan_url,
            "report_pdf_url": report_url,
            "symptoms": data.get("symptoms", ""),
            "medicines": data.get("medicines", ""),
            "detected_diseases": [],  # Will be populated by AI processing
            "severity_score": None,
            "confidence": None,
            "recommendations": [],
            "status": "processing"
        }
        
        result = reports_collection.insert_one(report_data)
        report_id = str(result.inserted_id)
        
        # Trigger AI processing service
        from services.ai_processing import process_report
        process_report(report_id)
        
        return {"message": "Report uploaded successfully", "report_id": report_id}, True
    except Exception as e:
        return {"message": str(e)}, False


def get_user_reports(user_id):
    try:
        reports = list(reports_collection.find({"user_id": user_id}).sort("upload_date", -1))
        for report in reports:
            report["_id"] = str(report["_id"])
        return {"reports": reports}, True
    except Exception as e:
        return {"message": str(e)}, False

def get_report_by_id(report_id, user_id):
    try:
        report = reports_collection.find_one({"_id": ObjectId(report_id), "user_id": user_id})
        if not report:
            return {"message": "Report not found"}, False
        
        report["_id"] = str(report["_id"])
        
        # Get previous report for comparison
        previous_report = reports_collection.find_one({
            "user_id": user_id,
            "upload_date": {"$lt": report["upload_date"]}
        }, sort=[("upload_date", -1)])
        
        if previous_report:
            previous_report["_id"] = str(previous_report["_id"])
            report["previous_report_id"] = previous_report["_id"]
        
        return report, True
    except Exception as e:
        return {"message": str(e)}, False

def delete_report(report_id, user_id):
    try:
        result = reports_collection.delete_one({"_id": ObjectId(report_id), "user_id": user_id})
        if result.deleted_count > 0:
            return {"message": "Report deleted successfully"}, True
        return {"message": "Report not found"}, False
    except Exception as e:
        return {"message": str(e)}, False

