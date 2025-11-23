from flask import Flask
from flask_cors import CORS
from routes.auth_routes import auth_bp
from routes.scan_routes import scan_bp

app = Flask(__name__)
CORS(app)

# Register Blueprints (Routes)
app.register_blueprint(auth_bp, url_prefix="/auth")
app.register_blueprint(scan_bp, url_prefix="/scan")

@app.route("/")
def home():
    return {"message": "Backend server running successfully"}

if __name__ == "__main__":
    app.run(debug=True)
