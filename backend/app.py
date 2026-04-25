from flask import Flask, request, jsonify
from flask_cors import CORS
from routes.sleep import sleep_bp  # ✅ <-- requires file below to exist
from pymongo import MongoClient
from dotenv import load_dotenv
import os
from gpa_model import predict_gpa

load_dotenv()

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017/")
client = MongoClient(MONGO_URI)
db = client["sleepsense"]  # This is your database name

app = Flask(__name__)
CORS(app)  # this is a MUST

app.register_blueprint(sleep_bp)

@app.route("/")
def index():
    return {"message": "SleepSense API is live!"}


@app.route("/api/auth/signup", methods=["POST"])
def signup():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if not email or not password:
        return jsonify({"error": "Missing fields"}), 400

    # Just return dummy token for now
    return jsonify({"token": "fake-jwt-token"}), 200

@app.route("/api/auth/login", methods=["POST"])
def login():
    data = request.json
    email = data.get("email")
    password = data.get("password")

    if email == "test@example.com" and password == "123456":
        return jsonify({"token": "fake-jwt-token"}), 200
    return jsonify({"error": "Invalid credentials"}), 401

@app.route("/api/test-db")
def test_db():
    try:
        test_doc = {
            "email": "test@example.com",
            "message": "Connection successful!"
        }
        db["test_collection"].insert_one(test_doc)
        return {"status": "✅ MongoDB connection successful!"}
    except Exception as e:
        return {"status": "❌ MongoDB connection failed", "error": str(e)}, 500

@app.route("/api/test-gpa")
def test_gpa():
    # Use dummy input for now
    sleep_hours = 7.2
    spo2_avg = 96.5
    heart_rate_avg = 68

    predicted_gpa = predict_gpa(sleep_hours, spo2_avg, heart_rate_avg)

    return {"predictedGPA": predicted_gpa}


# from routes.sleep import sleep_bp
# app.register_blueprint(sleep_bp)

if __name__ == "__main__":
    app.run(debug=True)
