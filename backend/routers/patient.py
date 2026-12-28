from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from sqlalchemy.exc import IntegrityError

from database import get_db

from models import Patient

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_patient
)



from schemas import (
    PatientRegister,
    PatientLogin,
    PatientUpdate,
    PatientResponse,
    LoginResponse
)

from auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_patient
)


router = APIRouter(
    prefix="/patients",
    tags=["Patient Module"]
)


# 1. Patient Registration

@router.post("/register", response_model=PatientResponse)

def register_patient(
    patient: PatientRegister,
    db: Session = Depends(get_db)
):

    existing_patient = db.query(Patient).filter(
        Patient.email == patient.email
    ).first()

    if existing_patient:

        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    new_patient = Patient(

        name=patient.name,

        email=patient.email,

        phone=patient.phone,

        age=patient.age,

        gender=patient.gender,

        address=patient.address,

        password=hash_password(patient.password)

    )

    try:

        db.add(new_patient)

        db.commit()

        db.refresh(new_patient)

        return new_patient

    except IntegrityError:

        db.rollback()

        raise HTTPException(
            status_code=400,
            detail="Registration failed"
        )


# 2. Patient Login

# @router.post("/login", response_model=LoginResponse)

# def login_patient(
#     patient: PatientLogin,
#     db: Session = Depends(get_db)
# ):

#     db_patient = db.query(Patient).filter(
#         Patient.email == patient.email
#     ).first()

#     if not db_patient:

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     if not verify_password(
#         patient.password,
#         db_patient.password
#     ):

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     token = create_access_token(
#         db_patient.patient_id
#     )

#     return {
#         "access_token": token,
#         "token_type": "bearer"
#     }


@router.post("/login")
def login(
    data: PatientLogin,
    db: Session = Depends(get_db)
):

    patient = db.query(Patient).filter(
        Patient.email == data.email
    ).first()

    if not patient:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(data.password, patient.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    token = create_access_token(
        patient.patient_id,
        "patient"
    )

    return {
        "message": "Patient Login Successful",
        "access_token": token,
        "token_type": "bearer"
    }

# 3. View Patient Profile

@router.get("/profile", response_model=PatientResponse)

def view_profile(
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    patient = db.query(Patient).filter(
        Patient.patient_id == patient_id
    ).first()

    if not patient:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    return patient


# 4. Update Patient Profile

@router.put("/update", response_model=PatientResponse)

def update_profile(
    data: PatientUpdate,
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    patient = db.query(Patient).filter(
        Patient.patient_id == patient_id
    ).first()

    if not patient:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    update_data = data.model_dump(exclude_unset=True)

    for key, value in update_data.items():

        if value is not None:

            setattr(patient, key, value)

    db.commit()

    db.refresh(patient)

    return patient


# 5. Delete Patient Account

@router.delete("/delete")

def delete_patient(
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    patient = db.query(Patient).filter(
        Patient.patient_id == patient_id
    ).first()

    if not patient:

        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    db.delete(patient)

    db.commit()

    return {
        "message": "Patient account deleted successfully"
    }








# new code 
# from fastapi import APIRouter, Depends, HTTPException

# from sqlalchemy.orm import Session
# from sqlalchemy.exc import IntegrityError

# from database import get_db
# from models import Patient

# from auth import (
#     hash_password,
#     verify_password,
#     create_access_token,
#     get_current_patient
# )

# from schemas import (
#     PatientRegister,
#     PatientLogin,
#     PatientUpdate,
#     PatientResponse
# )


# router = APIRouter(
#     prefix="/patients",
#     tags=["Patient Module"]
# )


# # 1. PATIENT REGISTRATION

# @router.post("/register", response_model=PatientResponse)
# def register_patient(
#     patient: PatientRegister,
#     db: Session = Depends(get_db)
# ):

#     existing_patient = db.query(Patient).filter(
#         Patient.email == patient.email
#     ).first()

#     if existing_patient:

#         raise HTTPException(
#             status_code=400,
#             detail="Email already registered"
#         )

#     new_patient = Patient(

#         name=patient.name,
#         email=patient.email,
#         phone=patient.phone,
#         age=patient.age,
#         gender=patient.gender,
#         address=patient.address,
#         password=hash_password(patient.password)

#     )

#     try:

#         db.add(new_patient)

#         db.commit()

#         db.refresh(new_patient)

#         return new_patient

#     except IntegrityError:

#         db.rollback()

#         raise HTTPException(
#             status_code=400,
#             detail="Registration failed"
#         )


# # 2. PATIENT LOGIN

# @router.post("/login")
# def login(
#     data: PatientLogin,
#     db: Session = Depends(get_db)
# ):

#     patient = db.query(Patient).filter(
#         Patient.email == data.email
#     ).first()

#     if not patient:

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     if not verify_password(
#         data.password,
#         patient.password
#     ):

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid email or password"
#         )

#     token = create_access_token(
#         patient.patient_id,
#         "patient"
#     )

#     return {
#         "message": "Patient Login Successful",
#         "access_token": token,
#         "token_type": "bearer"
#     }


# # 3. VIEW PATIENT PROFILE

# @router.get("/profile", response_model=PatientResponse)
# def view_profile(
#     patient_id: int = Depends(get_current_patient),
#     db: Session = Depends(get_db)
# ):

#     patient = db.query(Patient).filter(
#         Patient.patient_id == patient_id
#     ).first()

#     if not patient:

#         raise HTTPException(
#             status_code=404,
#             detail="Patient not found"
#         )

#     return patient


# # 4. UPDATE PATIENT PROFILE

# @router.put("/update", response_model=PatientResponse)
# def update_profile(
#     data: PatientUpdate,
#     patient_id: int = Depends(get_current_patient),
#     db: Session = Depends(get_db)
# ):

#     patient = db.query(Patient).filter(
#         Patient.patient_id == patient_id
#     ).first()

#     if not patient:

#         raise HTTPException(
#             status_code=404,
#             detail="Patient not found"
#         )

#     update_data = data.model_dump(exclude_unset=True)

#     for key, value in update_data.items():

#         if value is not None:

#             setattr(patient, key, value)

#     db.commit()

#     db.refresh(patient)

#     return patient


# # 5. DELETE PATIENT ACCOUNT

# @router.delete("/delete")
# def delete_patient(
#     patient_id: int = Depends(get_current_patient),
#     db: Session = Depends(get_db)
# ):

#     patient = db.query(Patient).filter(
#         Patient.patient_id == patient_id
#     ).first()

#     if not patient:

#         raise HTTPException(
#             status_code=404,
#             detail="Patient not found"
#         )

#     db.delete(patient)

#     db.commit()

#     return {
#         "message": "Patient account deleted successfully"
#     }
