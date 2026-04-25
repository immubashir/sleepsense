import pandas as pd
import numpy as np
import os

# === Load your original dataset ===
input_path = "uploads/dataset.csv"  # change if needed
output_path = "uploads/cleaned_sleep_data.csv"

df = pd.read_csv(input_path)
df.columns = df.columns.str.lower().str.strip()

# === Step 1: Remove invalid or unrealistic entries ===
df = df[
    (df['avg_sleep'] > 3) & (df['avg_sleep'] < 10) &
    (df['spo2_avg'] >= 85) & (df['spo2_avg'] <= 100) &
    (df['heart_rate_avg'] >= 40) & (df['heart_rate_avg'] <= 100)
].copy()

# === Step 2: (Optional) Normalize the inputs (0–1 scale) ===
from sklearn.preprocessing import MinMaxScaler

scaler = MinMaxScaler()
df[['avg_sleep', 'spo2_avg', 'heart_rate_avg']] = scaler.fit_transform(
    df[['avg_sleep', 'spo2_avg', 'heart_rate_avg']]
)

# === Step 3: Override or Recompute GPA based on healthiness ===
def adjust_gpa(row):
    sleep_score = row['avg_sleep']  # Already normalized 0–1
    spo2_score = row['spo2_avg']    # Already normalized 0–1
    hr_score = 1.0 - abs(row['heart_rate_avg'] - 0.65) / 0.25  # Ideal HR ~0.65 (normalized ~65 bpm)

    # Weighted sum
    score = 0.4 * sleep_score + 0.35 * spo2_score + 0.25 * hr_score
    return round(2.0 + score * 2.0, 2)  # GPA in [2.0, 4.0]

df['gpa'] = df.apply(adjust_gpa, axis=1)

# === Step 4: Save cleaned dataset ===
os.makedirs("uploads", exist_ok=True)
df.to_csv(output_path, index=False)
print(f"✅ Cleaned dataset saved to: {output_path}")
