import pandas as pd
import joblib

from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import LabelEncoder

df = pd.read_csv("datasets/fertilizer.csv")

le_soil = LabelEncoder()
le_crop = LabelEncoder()
le_fertilizer = LabelEncoder()

df["Soil_Type"] = le_soil.fit_transform(df["Soil_Type"])
df["Crop_Type"] = le_crop.fit_transform(df["Crop_Type"])

X = df.drop("Fertilizer", axis=1)

y = le_fertilizer.fit_transform(df["Fertilizer"])

model = RandomForestClassifier()

model.fit(X, y)

joblib.dump(
    model,
    "models/fertilizer_model.pkl"
)

joblib.dump(
    le_soil,
    "models/soil_encoder.pkl"
)

joblib.dump(
    le_crop,
    "models/crop_encoder.pkl"
)

joblib.dump(
    le_fertilizer,
    "models/fertilizer_encoder.pkl"
)

print("Fertilizer Model Saved!")