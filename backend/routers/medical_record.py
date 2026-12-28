from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db

from models import (
    MedicalRecord,
    Patient,
    Doctor
)

from schemas import (
    MedicalRecordCreate,
    MedicalRecordResponse
)

from auth import (
    get_current_patient,
    get_current_doctor
)


router = APIRouter(
    prefix="/medical-records",
    tags=["Medical Records Module"]
)


# 1. Doctor Create Medical Record
@router.post("/create", response_model=MedicalRecordResponse)
def create_medical_record(
    data: MedicalRecordCreate,
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    # Check Patient
    patient = db.query(Patient).filter(
        Patient.patient_id == data.patient_id
    ).first()

    if not patient:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    record = MedicalRecord(

        patient_id=data.patient_id,

        doctor_id=doctor_id,

        symptoms=data.symptoms,

        diagnosis=data.diagnosis,

        prescription=data.prescription
    )

    db.add(record)

    db.commit()

    db.refresh(record)

    return record


# 2. Patient View Own Medical History
@router.get("/my-history")
def patient_medical_history(
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    records = db.query(
        MedicalRecord,
        Doctor.name
    ).join(
        Doctor,
        MedicalRecord.doctor_id == Doctor.doctor_id
    ).filter(
        MedicalRecord.patient_id == patient_id
    ).order_by(
        MedicalRecord.record_date.desc()
    ).all()

    return [

        {
            "record_id": record.record_id,

            "doctor_name": doctor_name,

            "symptoms": record.symptoms,

            "diagnosis": record.diagnosis,

            "prescription": record.prescription,

            "record_date": record.record_date

        }

        for record, doctor_name in records

    ]


# 3. Doctor View Records Created by Them
@router.get("/doctor/my-records")
def doctor_medical_records(
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    records = db.query(
        MedicalRecord,
        Patient.name
    ).join(
        Patient,
        MedicalRecord.patient_id == Patient.patient_id
    ).filter(
        MedicalRecord.doctor_id == doctor_id
    ).order_by(
        MedicalRecord.record_date.desc()
    ).all()

    return [

        {
            "record_id": record.record_id,

            "patient_id": record.patient_id,

            "patient_name": patient_name,

            "symptoms": record.symptoms,

            "diagnosis": record.diagnosis,

            "prescription": record.prescription,

            "record_date": record.record_date

        }

        for record, patient_name in records

    ]