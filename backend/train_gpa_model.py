import pandas as pd
from sklearn.linear_model import LinearRegression
import joblib

# 🧪 Dummy dataset
data = {
    "sleep_hours": [6, 7, 8, 5.5, 7.5, 6.8, 8.2],
    "spo2_avg": [96, 97, 98, 95, 97, 96.5, 98.2],
    "heart_rate_avg": [72, 68, 65, 75, 67, 70, 64],
    "gpa": [3.1, 3.5, 3.8, 2.9, 3.6, 3.4, 3.9]
}

df = pd.DataFrame(data)

X = df[["sleep_hours", "spo2_avg", "heart_rate_avg"]]
y = df["gpa"]

model = LinearRegression()
model.fit(X, y)

# Save the model
joblib.dump(model, "models/gpa_predictor.pkl")
print("✅ GPA Predictor model saved to models/gpa_predictor.pkl")
