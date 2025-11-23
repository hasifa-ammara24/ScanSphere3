from flask import Flask
from flask_cors import CORS
from routes.auth_routes import auth_bp
from routes.report_routes import report_bp
from routes.history_routes import history_bp
from routes.hospital_routes import hospital_bp
from routes.medicine_routes import medicine_bp
from routes.doctor_routes import doctor_bp
from routes.assistant_routes import assistant_bp

app = Flask(__name__)
CORS(app, resources={r"/*": {"origins": "*"}})

# Register Blueprints
app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(report_bp, url_prefix="/reports")
app.register_blueprint(history_bp, url_prefix="/history")
app.register_blueprint(hospital_bp, url_prefix="/hospitals")
app.register_blueprint(medicine_bp, url_prefix="/medicine")
app.register_blueprint(doctor_bp, url_prefix="/doctor")
app.register_blueprint(assistant_bp, url_prefix="/assistant")

@app.route("/")
def home():
    return {"message": "AI Medical Assistant API is running", "status": "success"}

@app.route("/health")
def health():
    return {"status": "healthy"}

if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)

