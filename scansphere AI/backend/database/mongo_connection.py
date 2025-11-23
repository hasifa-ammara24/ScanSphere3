import os
from pymongo import MongoClient
from config import MONGO_URI, DATABASE_NAME
import ssl

# MongoDB connection with SSL support for Atlas
try:
    client = MongoClient(
        MONGO_URI,
        tlsAllowInvalidCertificates=True  # For development - remove in production
    )
    db = client[DATABASE_NAME]
    # Test connection
    client.admin.command('ping')
except Exception as e:
    print(f"MongoDB connection error: {e}")
    raise

# Collections
users_collection = db["users"]
reports_collection = db["reports"]
medicines_collection = db["medicines"]
hospitals_collection = db["hospitals"]
emergency_logs_collection = db["emergency_logs"]
doctor_notes_collection = db["doctor_notes"]

