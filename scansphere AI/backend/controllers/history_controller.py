from database.mongo_connection import reports_collection
from bson import ObjectId

def get_user_history(user_id):
    try:
        reports = list(reports_collection.find({"user_id": user_id}).sort("upload_date", -1))
        for report in reports:
            report["_id"] = str(report["_id"])
        return {"reports": reports}, True
    except Exception as e:
        return {"message": str(e)}, False

def compare_reports(user_id, report1_id, report2_id):
    try:
        report1 = reports_collection.find_one({"_id": ObjectId(report1_id), "user_id": user_id})
        report2 = reports_collection.find_one({"_id": ObjectId(report2_id), "user_id": user_id})
        
        if not report1 or not report2:
            return {"message": "One or both reports not found"}, False
        
        comparison = {
            "report1": {
                "_id": str(report1["_id"]),
                "severity_score": report1.get("severity_score"),
                "detected_diseases": report1.get("detected_diseases", []),
                "upload_date": report1.get("upload_date")
            },
            "report2": {
                "_id": str(report2["_id"]),
                "severity_score": report2.get("severity_score"),
                "detected_diseases": report2.get("detected_diseases", []),
                "upload_date": report2.get("upload_date")
            },
            "changes": {
                "severity_change": (report2.get("severity_score", 0) or 0) - (report1.get("severity_score", 0) or 0),
                "new_diseases": list(set(report2.get("detected_diseases", [])) - set(report1.get("detected_diseases", []))),
                "resolved_diseases": list(set(report1.get("detected_diseases", [])) - set(report2.get("detected_diseases", [])))
            }
        }
        
        return comparison, True
    except Exception as e:
        return {"message": str(e)}, False

