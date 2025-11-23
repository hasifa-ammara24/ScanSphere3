# AI Medical Assistant - ScanSphere AI

A production-ready AI-powered medical assistant application with React frontend and Flask backend.

## Tech Stack

- **Frontend**: React 18 + Vite + Tailwind CSS
- **Backend**: Flask (Python)
- **Database**: MongoDB
- **Authentication**: JWT tokens

## Project Structure

```
scansphere AI/
├── frontend/          # React application
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── routes/
│   │   ├── context/
│   │   └── utils/
│   └── package.json
├── backend/           # Flask API
│   ├── routes/
│   ├── controllers/
│   ├── models/
│   ├── services/
│   ├── middleware/
│   └── app.py
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Python 3.11+
- MongoDB (local or cloud)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Create virtual environment:
```bash
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your MongoDB URI and JWT secret.

5. Run the Flask server:
```bash
python app.py
```

Backend runs on `http://127.0.0.1:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (optional):
```bash
echo "VITE_API_URL=http://127.0.0.1:5000" > .env
```

4. Run development server:
```bash
npm run dev
```

Frontend runs on `http://localhost:3000`

## Features

- ✅ User authentication (Register/Login)
- ✅ Medical report upload
- ✅ AI-powered disease detection (placeholder)
- ✅ Severity scoring
- ✅ Report history and comparison
- ✅ Medicine verification
- ✅ Hospital finder
- ✅ Doctor panel
- ✅ QR code report sharing
- ✅ Multi-language support (UI ready)
- ✅ Responsive design

## API Endpoints

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/verify` - Verify token

### Reports
- `POST /reports/upload` - Upload medical report
- `GET /reports` - Get all user reports
- `GET /reports/<id>` - Get report by ID
- `DELETE /reports/<id>` - Delete report

### History
- `GET /history` - Get report history
- `GET /history/compare?report1=<id>&report2=<id>` - Compare reports

### Hospitals
- `GET /hospitals/nearby?lat=<lat>&lng=<lng>` - Get nearby hospitals
- `POST /hospitals/emergency` - Send emergency notification

### Medicine
- `POST /medicine/verify` - Verify medicines
- `GET /medicine` - Get user medicines

### Doctor
- `GET /doctor/patients` - Get all patients (doctor only)
- `GET /doctor/patients/<id>/reports` - Get patient reports
- `POST /doctor/notes` - Add doctor note

## Development

### Adding AI Models

AI processing is handled in `backend/services/ai_processing.py`. Replace placeholder functions with actual ML model integrations:

- OCR: Tesseract, Google Vision API
- Image Analysis: TensorFlow, PyTorch models
- Disease Detection: NLP models, medical classification models
- Severity Scoring: Custom algorithms

### Database Collections

- `users` - User accounts
- `reports` - Medical reports
- `medicines` - Medicine records
- `hospitals` - Hospital data
- `emergency_logs` - Emergency notifications
- `doctor_notes` - Doctor notes

## Production Deployment

1. Set environment variables properly
2. Use production MongoDB (Atlas recommended)
3. Configure CORS for your domain
4. Use a production WSGI server (Gunicorn)
5. Build React app: `npm run build`
6. Serve static files with Nginx or similar

## License

MIT

