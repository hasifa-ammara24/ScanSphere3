from flask import Blueprint

scan_bp = Blueprint("scan_bp", __name__)

@scan_bp.route("/test", methods=["GET"])
def test_scan():
    return {"message": "Scan route working"}
