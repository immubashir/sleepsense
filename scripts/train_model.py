import pandas as pd
import joblib
import os
import sys
from sklearn.ensemble import RandomForestRegressor

# --- Load dataset ---
csv_path = sys.argv[1]  # e.g., 'uploads/dataset_cleaned.csv'
df = pd.read_csv(csv_path)

# Optional: lowercase column names for safety
df.columns = df.columns.str.strip().str.lower()

# --- Filter valid rows ---
df = df[(df['avg_sleep'] > 0) & (df['heart_rate_avg'] > 0) & (df['spo2_avg'] > 0)]

# --- Features and target ---
X = df[['avg_sleep', 'spo2_avg', 'heart_rate_avg']]
y = df['gpa']

# --- Train Random Forest Regressor ---
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X, y)

# --- Save model ---
os.makedirs('backend/models', exist_ok=True)
joblib.dump(model, 'backend/models/gpa_predictor.pkl')

print("Model trained and saved using RandomForest")
