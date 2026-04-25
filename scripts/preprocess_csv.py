import pandas as pd
import sys

# Load raw dataset
df = pd.read_csv('uploads/dataset.csv')

# 🧮 Calculate average sleep duration
df['avg_sleep'] = (df['Weekday Sleep Duration'] + df['Weekend Sleep Duration']) / 2

# 📊 Rename useful columns
df['heart_rate_avg'] = df['Resting Heart Rate (RHR)']
df['spo2_avg'] = df['SpO2 Levels']

# 🧪 Optional: Filter invalid data
df = df[(df['avg_sleep'] > 0) & (df['heart_rate_avg'] > 0) & (df['spo2_avg'] > 0)]

# 🧠 Dummy GPA (randomized — you can replace it)
import numpy as np
np.random.seed(42)
df['gpa'] = np.round(np.random.uniform(2.0, 4.0, len(df)), 2)

# 🧼 Final training DataFrame
final_df = df[['avg_sleep', 'heart_rate_avg', 'spo2_avg', 'gpa']]

# 💾 Save cleaned version
final_df.to_csv('uploads/dataset_cleaned.csv', index=False)

print("✅ Preprocessing complete. Saved to uploads/dataset_cleaned.csv")
