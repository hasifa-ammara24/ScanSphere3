# Gemini API Setup Guide

## Getting Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy your API key

## Adding API Key to Backend

1. Open `backend/.env` file
2. Add your Gemini API key:
   ```
   GEMINI_API_KEY=your-actual-api-key-here
   ```
3. Save the file
4. Restart the backend server

## Features Enabled

Once configured, the following features will use Gemini API:

### 1. Medical Report Analysis
- When you upload a medical report, Gemini will:
  - Analyze images (X-rays, scans, etc.)
  - Extract text from reports
  - Detect diseases and conditions
  - Calculate severity scores
  - Generate personalized recommendations

### 2. AI Assistant Chatbot
- Access from Dashboard → AI Assistant
- Features:
  - Chat with AI about health questions
  - Voice input support
  - Voice output (text-to-speech)
  - Report explanations
  - General health information

## Testing

1. **Test Report Analysis:**
   - Upload a medical report/image
   - Wait for processing
   - Check results - should show accurate analysis from Gemini

2. **Test AI Assistant:**
   - Go to Dashboard → AI Assistant
   - Type a question or use voice input
   - Get AI-powered responses

## Troubleshooting

### API Key Not Working
- Verify the key is correct in `.env`
- Check if there are any spaces around the key
- Restart the backend server after adding the key

### Rate Limits
- Free tier has rate limits
- If you hit limits, wait a few minutes and try again

### Image Analysis Not Working
- Ensure image format is supported (PNG, JPG, JPEG)
- Check file size (should be under 10MB)
- Verify Gemini Pro Vision model is available

## API Usage

The application uses:
- **Gemini Pro Vision** for image analysis and OCR
- **Gemini Pro** for text-based chat and analysis

Both models are accessed through the same API key.

