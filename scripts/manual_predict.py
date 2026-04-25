import os
import sys
import joblib
import json

# Fix path so the suggestion_model module can be found
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), '..', 'backend', 'utils')))
from suggestion_model import SuggestionModel  # 🔁 Now it’s known!

base_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
gpa_model_path = os.path.join(base_dir, 'backend', 'models', 'gpa_predictor.pkl')
suggestion_model_path = os.path.join(base_dir, 'backend', 'models', 'suggestion_model.pkl')

gpa_model = joblib.load(gpa_model_path)
suggestion_model = joblib.load(suggestion_model_path)

sleep = float(sys.argv[1])
hr = float(sys.argv[2])
spo2 = float(sys.argv[3])

gpa = gpa_model.predict([[sleep, spo2, hr]])[0]
suggestions = suggestion_model.predict(sleep, hr, spo2)

print(json.dumps({
    "gpa": round(gpa, 2),
    "suggestions": suggestions
}))
