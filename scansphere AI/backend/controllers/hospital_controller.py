from database.mongo_connection import hospitals_collection, emergency_logs_collection
from datetime import datetime
from bson import ObjectId

def get_nearby_hospitals(lat, lng, radius_km=10):
    try:
        # Simple implementation - in production, use geospatial queries
        hospitals = list(hospitals_collection.find())
        for hospital in hospitals:
            hospital["_id"] = str(hospital["_id"])
        return {"hospitals": hospitals}, True
    except Exception as e:
        return {"message": str(e)}, False

def get_all_hospitals():
    try:
        hospitals = list(hospitals_collection.find())
        for hospital in hospitals:
            hospital["_id"] = str(hospital["_id"])
        return {"hospitals": hospitals}, True
    except Exception as e:
        return {"message": str(e)}, False

def send_emergency_notification(user_id, data):
    try:
        emergency_log = {
            "user_id": user_id,
            "timestamp": datetime.utcnow(),
            "message": data.get("message", "Emergency medical assistance required"),
            "hospital_notified": False
        }
        
        result = emergency_logs_collection.insert_one(emergency_log)
        
        # TODO: Send actual notifications to hospitals
        # This would integrate with SMS/Email services
        
        return {"message": "Emergency notification logged", "log_id": str(result.inserted_id)}, True
    except Exception as e:
        return {"message": str(e)}, False

