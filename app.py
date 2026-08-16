from flask import Flask, request, jsonify
from flask_cors import CORS
import google.generativeai as genai
import joblib
import numpy as np
import os
import requests

from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image

app = Flask(__name__)
CORS(app)
genai.configure(api_key="Gemini-API-Key")

gemini_model = genai.GenerativeModel(
    "gemini-2.0-flash-lite"
)

# =========================
# LOAD MODELS
# =========================

crop_model = joblib.load("models/crop_model.pkl")

disease_model = load_model(
    "models/disease_model.h5"
)

disease_classes = joblib.load(
    "models/disease_classes.pkl"
)
fertilizer_model = joblib.load(
    "models/fertilizer_model.pkl"
)

soil_encoder = joblib.load(
    "models/soil_encoder.pkl"
)

crop_encoder = joblib.load(
    "models/crop_encoder.pkl"
)

fertilizer_encoder = joblib.load(
    "models/fertilizer_encoder.pkl"
)
# =========================
# CONFIG
# =========================

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

API_KEY = "YOUR_OPENWEATHER_API_KEY"

# =========================
# HOME
# =========================

@app.route("/")
def home():
    return "FarmMind AI Backend Running"

# =========================
# CROP RECOMMENDATION
# =========================

@app.route("/recommend-crop", methods=["POST"])
def recommend_crop():

    data = request.json

    features = np.array([[
        data["N"],
        data["P"],
        data["K"],
        data["temperature"],
        data["humidity"],
        data["ph"],
        data["rainfall"]
    ]])

    prediction = crop_model.predict(features)

    return jsonify({
        "recommended_crop": prediction[0]
    })

# =========================
# DISEASE DETECTION
# =========================

@app.route("/detect-disease", methods=["POST"])
def detect_disease():

    file = request.files["image"]

    filepath = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )

    file.save(filepath)

    img = image.load_img(
        filepath,
        target_size=(128, 128)
    )

    img_array = image.img_to_array(img)

    img_array = np.expand_dims(
        img_array,
        axis=0
    )

    img_array = img_array / 255.0

    prediction = disease_model.predict(img_array)

    predicted_index = int(
        np.argmax(prediction)
    )

    class_names = list(
        disease_classes.keys()
    )

    predicted_disease = class_names[
        predicted_index
    ]

    confidence = float(
        np.max(prediction) * 100
    )

    return jsonify({
        "disease": predicted_disease,
        "confidence": round(confidence, 2)
    })

# =========================
# WEATHER ADVISORY
# =========================

@app.route("/weather/<city>")
def get_weather(city):

    url = f"https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric"

    response = requests.get(url)
    data = response.json()

    temp = data["main"]["temp"]
    humidity = data["main"]["humidity"]

    if humidity > 70:
        recommendation = (
            "High humidity. Monitor crops for fungal diseases."
        )

    elif temp > 35:
        recommendation = (
            "High temperature. Increase irrigation."
        )

    else:
        recommendation = (
            "Weather conditions are normal."
        )

    return jsonify({
        "city": city,
        "temperature": temp,
        "humidity": humidity,
        "recommendation": recommendation
    })
@app.route("/recommend-fertilizer", methods=["POST"])
def recommend_fertilizer():

    data = request.json

    soil = soil_encoder.transform(
        [data["soil_type"]]
    )[0]

    crop = crop_encoder.transform(
        [data["crop_type"]]
    )[0]

    features = [[
        data["temperature"],
        data["humidity"],
        data["moisture"],
        soil,
        crop,
        data["nitrogen"],
        data["potassium"],
        data["phosphorous"]
    ]]

    prediction = fertilizer_model.predict(
        features
    )

    fertilizer = fertilizer_encoder.inverse_transform(
        prediction
    )[0]

    return jsonify({
        "recommended_fertilizer": fertilizer
    })


@app.route("/assistant", methods=["POST"])
def assistant():

    data = request.json
    query = data["query"].lower()

    try:
        prompt = f"""
        You are FarmMind AI, an agriculture expert.

        Farmer Question:
        {query}
        """

        response = gemini_model.generate_content(prompt)

        return jsonify({
            "response": response.text
        })

    except Exception:

        if "yellow" in query:
            return jsonify({
                "response": "Yellow leaves may indicate nitrogen deficiency. Consider applying urea fertilizer and checking soil nutrients."
            })

        elif "rice" in query:
            return jsonify({
                "response": "Rice grows best in humid conditions with adequate water supply."
            })

        elif "tomato" in query:
            return jsonify({
                "response": "Monitor tomato plants for blight, leaf spot, and nutrient deficiencies."
            })

        else:
            return jsonify({
                "response": "AI service is busy. Please try again later."
            })
# =========================
# RUN APP
# =========================

if __name__ == "__main__":
    app.run(debug=True)