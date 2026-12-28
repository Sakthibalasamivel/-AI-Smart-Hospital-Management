from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from models import Prediction
from schemas import SymptomInput

from auth import get_current_patient
from ai_prediction import predict_disease


router = APIRouter(
    prefix="/prediction",
    tags=["AI Disease Prediction"]
)


# Predict Disease
@router.post("/predict")
def predict(
    symptoms: SymptomInput,
    current_patient=Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    values = [
        symptoms.fever,
        symptoms.cough,
        symptoms.headache,
        symptoms.fatigue,
        symptoms.body_pain,
        symptoms.sore_throat
    ]

    if any(value not in [0, 1] for value in values):
        raise HTTPException(
            status_code=400,
            detail="Symptoms values must be 0 or 1"
        )

    if not any(values):
        raise HTTPException(
            status_code=400,
            detail="Please select at least one symptom"
        )

    # AI Prediction
    result = predict_disease(symptoms)

    symptom_text = (
        f"Fever: {symptoms.fever}, "
        f"Cough: {symptoms.cough}, "
        f"Headache: {symptoms.headache}, "
        f"Fatigue: {symptoms.fatigue}, "
        f"Body Pain: {symptoms.body_pain}, "
        f"Sore Throat: {symptoms.sore_throat}"
    )

    # patient_id = int(current_patient["patient_id"])
    patient_id = int(current_patient)

    # Save Prediction
    new_prediction = Prediction(
        patient_id=patient_id,
        symptoms=symptom_text,
        predicted_disease=result
    )

    db.add(new_prediction)
    db.commit()
    db.refresh(new_prediction)

    return {
        "message": "Prediction completed",
        "prediction_id": new_prediction.prediction_id,
        "predicted_disease": result,
        "note": (
            "Educational demonstration only. "
            "This is not a medical diagnosis."
        )
    }


# Patient Prediction History
@router.get("/history")
def prediction_history(
    current_patient=Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    patient_id = int(current_patient["patient_id"])

    history = db.query(Prediction).filter(
        Prediction.patient_id == patient_id
    ).order_by(
        Prediction.prediction_id.desc()
    ).all()

    return history