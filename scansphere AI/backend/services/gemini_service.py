"""
Gemini API Service
Handles all interactions with Google Gemini API for:
- Medical report analysis
- Image analysis
- Chatbot conversations
- Voice-to-text processing
"""

import google.generativeai as genai
from config import GEMINI_API_KEY
import os
import base64
from PIL import Image

# Configure Gemini API
model = genai.GenerativeModel("gemini-1.5-pro")
chat_model = genai.GenerativeModel("gemini-1.5-pro")


# Strip whitespace from API key
GEMINI_API_KEY_CLEAN = GEMINI_API_KEY.strip() if GEMINI_API_KEY else ""

if GEMINI_API_KEY_CLEAN:
    try:
        genai.configure(api_key=GEMINI_API_KEY_CLEAN)
       try:
    genai.configure(api_key=GEMINI_API_KEY_CLEAN)

    # Unified model for images + text
    model = genai.GenerativeModel("gemini-1.5-pro")
    chat_model = genai.GenerativeModel("gemini-1.5-pro")

    print(f"✅ Gemini API configured successfully (Key length: {len(GEMINI_API_KEY_CLEAN)})")

except Exception as e:
    print(f"❌ Error configuring Gemini API: {e}")
    model = None
    chat_model = None

        print(f"✅ Gemini API configured successfully (Key length: {len(GEMINI_API_KEY_CLEAN)})")
    except Exception as e:
        print(f"❌ Error configuring Gemini API: {e}")
        model = None
        chat_model = None
else:
    print("⚠️  GEMINI_API_KEY not found or empty in .env file")

def analyze_medical_report(image_path=None, text_data=None, symptoms=None, medicines=None):
    """
    Analyze medical report using Gemini API
    Returns: detected_diseases, severity_score, confidence, recommendations
    """
    if not GEMINI_API_KEY_CLEAN or not model or not chat_model:
        return None, None, None, ["Please configure GEMINI_API_KEY in backend/.env file and restart the server"]
    
    try:
        prompt = """You are a medical AI assistant. Analyze the provided medical report and provide:
1. List of detected diseases/conditions (with confidence scores)
2. Severity score (1-10, where 10 is most severe)
3. Overall confidence level (0-1)
4. Personalized recommendations

Format your response as JSON with the following structure:
{
    "detected_diseases": [
        {"name": "disease name", "description": "brief description", "confidence": 0.85}
    ],
    "severity_score": 5,
    "confidence": 0.90,
    "recommendations": [
        "Recommendation 1",
        "Recommendation 2"
    ]
}

Be accurate and professional. Only provide information based on what you can see in the report."""

        if symptoms:
            prompt += f"\n\nPatient Symptoms: {symptoms}"
        if medicines:
            prompt += f"\n\nCurrent Medications: {medicines}"

        if image_path and os.path.exists(image_path):
            # Analyze image
            img = Image.open(image_path)
            response = model.generate_content([prompt, img])
        elif text_data:
            # Analyze text
            prompt += f"\n\nReport Text:\n{text_data}"
            response = chat_model.generate_content(prompt)
        else:
            return None, None, None, ["No image or text data provided"]

        # Parse response
        response_text = response.text
        
        # Try to extract JSON from response
        import json
        import re
        
        # Find JSON in response
        json_match = re.search(r'\{.*\}', response_text, re.DOTALL)
        if json_match:
            result = json.loads(json_match.group())
            detected_diseases = result.get("detected_diseases", [])
            severity_score = result.get("severity_score", 5)
            confidence = result.get("confidence", 0.8)
            recommendations = result.get("recommendations", [])
            
            return detected_diseases, severity_score, confidence, recommendations
        else:
            # Fallback: parse text response
            detected_diseases = [{"name": "Analysis Complete", "description": response_text[:200], "confidence": 0.7}]
            severity_score = 5
            confidence = 0.7
            recommendations = ["Consult with a healthcare professional", "Review the full analysis"]
            
            return detected_diseases, severity_score, confidence, recommendations
            
    except Exception as e:
        print(f"Gemini API Error: {e}")
        return None, None, None, [f"Error analyzing report: {str(e)}"]

def chat_with_assistant(message, conversation_history=None):
    """
    Chat with Gemini AI assistant
    Returns: response text
    """
    if not GEMINI_API_KEY_CLEAN or not chat_model:
        return "Please configure GEMINI_API_KEY in backend/.env file and restart the server"
    
    try:
        system_prompt = """You are a helpful medical AI assistant. You provide general health information, 
        answer questions about medical reports, explain medical terms, and offer guidance. 
        Always remind users to consult with healthcare professionals for medical advice.
        Be clear, empathetic, and professional."""
        
        if conversation_history:
            # Build conversation context
            full_prompt = system_prompt + "\n\nConversation History:\n"
            for msg in conversation_history[-5:]:  # Last 5 messages for context
                full_prompt += f"{msg['role']}: {msg['content']}\n"
            full_prompt += f"\nUser: {message}\nAssistant:"
        else:
            full_prompt = f"{system_prompt}\n\nUser: {message}\nAssistant:"
        
        response = chat_model.generate_content(full_prompt)
        return response.text
        
    except Exception as e:
        print(f"Gemini Chat Error: {e}")
        return f"I apologize, but I encountered an error: {str(e)}"

def extract_text_from_image(image_path):
    """
    Extract text from medical report image using Gemini Vision
    """
    if not GEMINI_API_KEY_CLEAN or not model:
        return "Please configure GEMINI_API_KEY in backend/.env file"
    
    try:
        img = Image.open(image_path)
        prompt = "Extract all text from this medical report image. Provide a clear, structured text output."
        response = model.generate_content([prompt, img])
        return response.text
    except Exception as e:
        print(f"OCR Error: {e}")
        return f"Error extracting text: {str(e)}"

