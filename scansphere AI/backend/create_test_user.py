"""
Script to create a test user in the database
Run this after starting MongoDB connection
"""
from database.mongo_connection import users_collection
from werkzeug.security import generate_password_hash

def create_test_user():
    # Test user credentials
    email = "test@example.com"
    password = "test123"
    name = "Test User"
    role = "patient"
    
    # Check if user already exists
    if users_collection.find_one({"email": email}):
        print(f"User with email {email} already exists!")
        return
    
    # Create user
    hashed_password = generate_password_hash(password)
    user_data = {
        "email": email,
        "password": hashed_password,
        "name": name,
        "role": role,
        "language": "en",
        "medical_history": "",
        "lifestyle_info": ""
    }
    
    result = users_collection.insert_one(user_data)
    print("=" * 50)
    print("Test User Created Successfully!")
    print("=" * 50)
    print(f"Email: {email}")
    print(f"Password: {password}")
    print(f"Name: {name}")
    print(f"Role: {role}")
    print("=" * 50)
    print("\nYou can now login with these credentials!")

if __name__ == "__main__":
    try:
        create_test_user()
    except Exception as e:
        print(f"Error creating user: {e}")
        print("\nMake sure:")
        print("1. MongoDB is running and accessible")
        print("2. MONGO_URI in .env is correct")
        print("3. Your IP is whitelisted in MongoDB Atlas (if using cloud)")

