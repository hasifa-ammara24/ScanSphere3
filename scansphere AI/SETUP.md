# Setup Guide - AI Medical Assistant

## Quick Start Commands

### 1. Backend Setup

```bash
# Navigate to backend
cd "scansphere AI/backend"

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cat > .env << EOF
MONGO_URI=mongodb://localhost:27017/
JWT_SECRET=$(openssl rand -hex 32)
DATABASE_NAME=ai_medical_assistant
UPLOAD_FOLDER=uploads
EOF

# Create uploads directory
mkdir -p uploads

# Run Flask server
python app.py
```

Backend will run on: `http://127.0.0.1:5000`

### 2. Frontend Setup

```bash
# Navigate to frontend (in a new terminal)
cd "scansphere AI/frontend"

# Install dependencies
npm install

# Create .env file (optional)
echo "VITE_API_URL=http://127.0.0.1:5000" > .env

# Run development server
npm run dev
```

Frontend will run on: `http://localhost:3000`

## MongoDB Setup

### Local MongoDB

```bash
# macOS (Homebrew)
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community

# Or run directly
mongod
```

### MongoDB Atlas (Cloud)

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Update `MONGO_URI` in backend `.env`:
   ```
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/
   ```

## Testing the Setup

### 1. Test Backend

```bash
curl http://127.0.0.1:5000/
# Should return: {"message": "AI Medical Assistant API is running", "status": "success"}
```

### 2. Test Frontend

Open browser: `http://localhost:3000`

### 3. Register a User

```bash
curl -X POST http://127.0.0.1:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123","name":"Test User","role":"patient"}'
```

### 4. Login

```bash
curl -X POST http://127.0.0.1:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"test123"}'
```

## Project Structure

```
scansphere AI/
├── frontend/
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/          # Page components
│   │   ├── routes/         # Routing configuration
│   │   ├── context/        # React Context (Auth)
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── routes/             # API route definitions
│   ├── controllers/       # Business logic
│   ├── services/          # AI/ML services
│   ├── middleware/        # Auth middleware
│   ├── database/          # MongoDB connection
│   ├── utils/             # Helper functions
│   ├── app.py             # Flask app entry point
│   └── requirements.txt
└── README.md
```

## Environment Variables

### Backend (.env)

- `MONGO_URI` - MongoDB connection string (required)
- `JWT_SECRET` - Secret key for JWT tokens (required)
- `DATABASE_NAME` - Database name (default: ai_medical_assistant)
- `UPLOAD_FOLDER` - Folder for uploaded files (default: uploads)

### Frontend (.env)

- `VITE_API_URL` - Backend API URL (default: http://127.0.0.1:5000)

## Troubleshooting

### Backend Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify MONGO_URI in .env
   - Test connection: `mongosh` or `mongo`

2. **Import Errors**
   - Ensure virtual environment is activated
   - Reinstall dependencies: `pip install -r requirements.txt`

3. **Port Already in Use**
   - Change port in `app.py`: `app.run(port=5001)`

### Frontend Issues

1. **npm install fails**
   - Clear cache: `npm cache clean --force`
   - Delete node_modules and reinstall

2. **API Connection Error**
   - Check backend is running
   - Verify VITE_API_URL in .env
   - Check CORS settings in backend

3. **Build Errors**
   - Check Node.js version (18+)
   - Clear build cache: `rm -rf node_modules/.vite`

## Next Steps

1. **Add AI Models**: Integrate actual ML models in `backend/services/ai_processing.py`
2. **Add Hospital Data**: Populate hospitals collection with real data
3. **Configure Email/SMS**: Set up emergency notification services
4. **Add Map Integration**: Integrate Google Maps or Mapbox in HospitalMap component
5. **Deploy**: Follow production deployment guide in README.md

## Support

For issues or questions, check the main README.md file.

