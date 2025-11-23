
import os
from pymongo import MongoClient
from dotenv import load_dotenv

load_dotenv()  # load .env file

MONGO_URI = os.environ.get("MONGO_URI")

client = MongoClient(MONGO_URI)
db = client["ScanSphereAI"]
