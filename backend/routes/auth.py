from flask import Blueprint, request, jsonify
from models.user import create_user, validate_user
from utils.jwt_utils import generate_token

auth_bp = Blueprint("auth", __name__)

@auth_bp.route('/signup', methods=['POST'])
def signup():
    data = request.json
    user = create_user(request.db, data['email'], data['password'])
    if not user:
        return jsonify({"error": "User already exists"}), 400
    token = generate_token(user['_id'])
    return jsonify({"token": token})

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    user = validate_user(request.db, data['email'], data['password'])
    if not user:
        return jsonify({"error": "Invalid credentials"}), 401
    token = generate_token(user['_id'])
    return jsonify({"token": token})
