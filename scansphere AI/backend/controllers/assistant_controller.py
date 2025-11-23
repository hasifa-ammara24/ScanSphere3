from services.gemini_service import chat_with_assistant
from database.mongo_connection import users_collection

def chat_with_ai(user_id, message, conversation_history=None):
    """
    Handle AI assistant chat
    """
    try:
        # Get user info for context
        user = users_collection.find_one({"_id": user_id})
        user_context = ""
        if user:
            if user.get("medical_history"):
                user_context += f"Medical History: {user.get('medical_history')}\n"
            if user.get("lifestyle_info"):
                user_context += f"Lifestyle: {user.get('lifestyle_info')}\n"
        
        # Add user context to message if available
        if user_context:
            enhanced_message = f"{user_context}\n\nUser Question: {message}"
        else:
            enhanced_message = message
        
        # Get response from Gemini
        response = chat_with_assistant(enhanced_message, conversation_history)
        
        return {"message": response, "success": True}, True
    except Exception as e:
        return {"message": f"Error: {str(e)}", "success": False}, False

