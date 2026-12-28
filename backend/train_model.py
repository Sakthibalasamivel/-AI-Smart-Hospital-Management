import pandas as pd
import joblib

from sklearn.tree import DecisionTreeClassifier
from sklearn.model_selection import train_test_split


# Load Dataset
data = pd.read_csv("dataset/disease_dataset.csv")


# Input Features
X = data[
    [
        "fever",
        "cough",
        "headache",
        "fatigue",
        "body_pain",
        "sore_throat"
    ]
]


# Output Label
y = data["disease"]


# Split Dataset
X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.25,
    random_state=42,
    stratify=y
)


# Create Model
model = DecisionTreeClassifier(random_state=42)


# Train Model
model.fit(X_train, y_train)


# Test Model
accuracy = model.score(X_test, y_test)

print("Model Training Completed")
print("Test Accuracy:", accuracy)


# Save Model
joblib.dump(model, "disease_model.pkl")

print("Model Saved Successfully")