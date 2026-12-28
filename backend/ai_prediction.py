import joblib
import os

MODEL_PATH = os.path.join(
    os.path.dirname(__file__),
    "disease_model.pkl"
)

model = joblib.load(MODEL_PATH)


def predict_disease(symptoms):

    input_data = [[
        symptoms.fever,
        symptoms.cough,
        symptoms.headache,
        symptoms.fatigue,
        symptoms.body_pain,
        symptoms.sore_throat
    ]]

    prediction = model.predict(input_data)

    return prediction[0]