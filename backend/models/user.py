from flask import current_app
from werkzeug.security import generate_password_hash, check_password_hash

def create_user(db, email, password):
    if db.users.find_one({"email": email}):
        return None
    hashed = generate_password_hash(password)
    user = {"email": email, "password": hashed}
    db.users.insert_one(user)
    return user

def validate_user(db, email, password):
    user = db.users.find_one({"email": email})
    if user and check_password_hash(user["password"], password):
        return user
    return None
