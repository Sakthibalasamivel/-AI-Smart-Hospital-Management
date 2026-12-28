from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError

from database import get_db
from models import Doctor
from schemas import (
    DoctorRegister,
    DoctorLogin,
    DoctorUpdate,
    DoctorResponse
)

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_doctor
)


router = APIRouter(
    prefix="/doctors",
    tags=["Doctor Module"]
)


# 1. Doctor Registration
@router.post("/register", response_model=DoctorResponse)
def register_doctor(
    data: DoctorRegister,
    db: Session = Depends(get_db)
):

    existing_doctor = db.query(Doctor).filter(
        Doctor.email == data.email
    ).first()

    if existing_doctor:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    doctor = Doctor(
        name=data.name,
        email=data.email,
        phone=data.phone,
        specialization=data.specialization,
        experience=data.experience,
        password=hash_password(data.password)
    )

    try:
        db.add(doctor)
        db.commit()
        db.refresh(doctor)

        return doctor

    except IntegrityError:
        db.rollback()

        raise HTTPException(
            status_code=400,
            detail="Doctor registration failed"
        )


# 2. Doctor Login
@router.post("/login")
def doctor_login(
    data: DoctorLogin,
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.email == data.email
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(data.password, doctor.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        doctor.doctor_id,
        "doctor"
    )

    return {
        "message": "Doctor Login Successful",
        "access_token": token,
        "token_type": "bearer"
    }


# 3. View Doctor Profile
@router.get("/profile", response_model=DoctorResponse)
def doctor_profile(
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.doctor_id == doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    return doctor


# 4. Update Doctor Profile
@router.put("/update", response_model=DoctorResponse)
def update_doctor(
    data: DoctorUpdate,
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    doctor = db.query(Doctor).filter(
        Doctor.doctor_id == doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(doctor, key, value)

    db.commit()
    db.refresh(doctor)

    return doctor