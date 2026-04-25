# backend/utils/suggestion_model.py

class SuggestionModel:
    def predict(self, sleep, hr, spo2):
        return {
            'sleep_suggestion': (
                "Awesome sleep! You're well rested 😴" if sleep >= 7 else
                "Sleep a bit more, your body will thank you!"
            ),
            'heart_rate_suggestion': (
                "Your heart rate looks great 💓" if 60 <= hr <= 100 else
                "Your heart rate is a little off — keep an eye on it."
            ),
            'spo2_suggestion': (
                "Oxygen saturation is healthy 🫁" if spo2 >= 95 else
                "Try deep breathing or walk breaks to improve SPO2."
            )
        }
