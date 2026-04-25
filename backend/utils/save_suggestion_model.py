import os
import joblib
from suggestion_model import SuggestionModel  # ✅ this is the key

os.makedirs('../models', exist_ok=True)

model = SuggestionModel()
joblib.dump(model, '../models/suggestion_model.pkl')
