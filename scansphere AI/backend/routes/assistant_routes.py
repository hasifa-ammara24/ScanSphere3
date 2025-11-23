from flask import Blueprint, request, jsonify
from controllers.assistant_controller import chat_with_ai
from middleware.auth_middleware import token_required

assistant_bp = Blueprint("assistant_bp", __name__)

@assistant_bp.route("/chat", methods=["POST"])
@token_required
def chat(current_user):
    data = request.get_json()
    user_id = str(current_user["_id"])
    message = data.get("message", "")
    conversation_history = data.get("conversation_history", [])
    
    if not message:
        return jsonify({"message": "Message is required", "success": False}), 400
    
    response, status = chat_with_ai(user_id, message, conversation_history)
    status_code = 200 if status else 500
    return jsonify(response), status_code

