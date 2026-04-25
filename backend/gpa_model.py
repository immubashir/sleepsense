import joblib
import numpy as np

model = joblib.load("models/gpa_predictor.pkl")

def predict_gpa(sleep_hours: float, spo2_avg: float, heart_rate_avg: float) -> float:
    features = np.array([[sleep_hours, spo2_avg, heart_rate_avg]])
    gpa = model.predict(features)[0]
    return round(gpa, 2)
