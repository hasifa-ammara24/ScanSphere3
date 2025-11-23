from database.mongo_connection import medicines_collection
from bson import ObjectId

def verify_medicines(user_id, medicines, symptoms):
    try:
        verification_results = []
        
        for medicine in medicines:
            # Simple verification logic - replace with actual AI/ML model
            result = {
                "verified": True,  # Placeholder
                "message": f"{medicine.get('name', 'Medicine')} appears to be appropriate for the described symptoms.",
                "warnings": [],
                "interactions": []
            }
            
            # TODO: Integrate with actual medicine verification AI service
            # This would check:
            # - Medicine appropriateness for symptoms
            # - Drug interactions
            # - Dosage verification
            # - Allergies
            
            verification_results.append(result)
            
            # Save to database
            medicine_record = {
                "user_id": user_id,
                "name": medicine.get("name"),
                "dosage": medicine.get("dosage"),
                "symptoms_treated": medicine.get("symptoms", "").split(",") if medicine.get("symptoms") else [],
                "verification_result": result,
                "verified_at": None  # Will be set by AI service
            }
            medicines_collection.insert_one(medicine_record)
        
        return {"verification": verification_results}, True
    except Exception as e:
        return {"message": str(e)}, False

def get_user_medicines(user_id):
    try:
        medicines = list(medicines_collection.find({"user_id": user_id}))
        for medicine in medicines:
            medicine["_id"] = str(medicine["_id"])
        return {"medicines": medicines}, True
    except Exception as e:
        return {"message": str(e)}, False

