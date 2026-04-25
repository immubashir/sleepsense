import random

class SuggestionModel:
    def __init__(self):
        self.suggestions = {
            "sleep": {
                "good": [
                    "You're doing great! Keep it up and you'll rock the day!",
                    "Fantastic sleep! You're on your way to becoming a sleep pro!",
                    "Great job! Keep sleeping like that, and you'll conquer the world!"
                ],
                "medium": [
                    "Try getting a little more sleep for better performance tomorrow!",
                    "You're almost there! A bit more rest will do wonders.",
                    "A little more sleep will make a huge difference. You're doing great!"
                ],
                "bad": [
                    "Much sleep needed! Careful, it’ll hurt your performance!",
                    "Your body needs more rest! Let’s aim for better sleep tonight!",
                    "Not enough sleep! Be sure to get more rest to stay sharp!"
                ]
            },
            "heart_rate": {
                "good": [
                    "Your heart rate is just perfect! Keep up the good work!",
                    "You're on track! A healthy heart rate will keep you energetic.",
                    "Well done! Your heart is in great shape."
                ],
                "medium": [
                    "Your heart rate is okay, but aim for a bit more consistency!",
                    "A little more balance, and you’ll be on top of your game!",
                    "It’s all good, but try to maintain a steady heart rate!"
                ],
                "bad": [
                    "Your heart rate is a bit off! Consider resting more.",
                    "Your heart rate is too high! Try relaxing and staying calm.",
                    "Consider consulting a professional about your heart rate for better performance."
                ]
            },
            "spo2": {
                "good": [
                    "Your SPO2 levels are perfect! Keep breathing easy!",
                    "Great oxygen levels! You're staying healthy and strong.",
                    "You’ve got this! Keep those SPO2 levels high!"
                ],
                "medium": [
                    "Your SPO2 levels are okay, but they could use a slight improvement.",
                    "Try breathing exercises to boost your oxygen levels!",
                    "A bit more oxygen will help you feel more energized. Keep it up!"
                ],
                "bad": [
                    "Your SPO2 levels are a bit low. Consider getting some fresh air.",
                    "Oxygen levels are lower than expected. Try breathing deeply!",
                    "Low oxygen levels can affect performance. Try resting and relaxing."
                ]
            }
        }

    def predict(self, avg_sleep, avg_hr, avg_spo2):
        # Suggestion based on sleep
        if avg_sleep >= 7:
            sleep_suggestion = random.choice(self.suggestions["sleep"]["good"])
        elif 5 <= avg_sleep < 7:
            sleep_suggestion = random.choice(self.suggestions["sleep"]["medium"])
        else:
            sleep_suggestion = random.choice(self.suggestions["sleep"]["bad"])

        # Suggestion based on heart rate
        if 60 <= avg_hr <= 100:
            hr_suggestion = random.choice(self.suggestions["heart_rate"]["good"])
        elif 50 <= avg_hr < 60 or 100 < avg_hr <= 120:
            hr_suggestion = random.choice(self.suggestions["heart_rate"]["medium"])
        else:
            hr_suggestion = random.choice(self.suggestions["heart_rate"]["bad"])

        # Suggestion based on SPO2
        if avg_spo2 >= 95:
            spo2_suggestion = random.choice(self.suggestions["spo2"]["good"])
        elif 90 <= avg_spo2 < 95:
            spo2_suggestion = random.choice(self.suggestions["spo2"]["medium"])
        else:
            spo2_suggestion = random.choice(self.suggestions["spo2"]["bad"])

        return {
            "sleep_suggestion": sleep_suggestion,
            "heart_rate_suggestion": hr_suggestion,
            "spo2_suggestion": spo2_suggestion
        }
