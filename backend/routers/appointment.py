from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db

from models import (
    Appointment,
    Patient,
    Doctor
)

from schemas import (
    AppointmentCreate,
    AppointmentStatusUpdate
)

from auth import (
    get_current_patient,
    get_current_doctor
)


router = APIRouter(
    prefix="/appointments",
    tags=["Appointment Module"]
)


# 1. View All Doctors
@router.get("/doctors")
def view_doctors(
    db: Session = Depends(get_db)
):

    doctors = db.query(Doctor).all()

    return [
        {
            "doctor_id": doctor.doctor_id,
            "name": doctor.name,
            "email": doctor.email,
            "specialization": doctor.specialization,
            "experience": doctor.experience
        }
        for doctor in doctors
    ]


# 2. Patient Book Appointment
@router.post("/book")
def book_appointment(
    data: AppointmentCreate,
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    # Check Doctor
    doctor = db.query(Doctor).filter(
        Doctor.doctor_id == data.doctor_id
    ).first()

    if not doctor:
        raise HTTPException(
            status_code=404,
            detail="Doctor not found"
        )

    # Check appointment date
    if data.appointment_date < date.today():

        raise HTTPException(
            status_code=400,
            detail="Past dates are not allowed"
        )

    # Check time slot availability
    existing = db.query(Appointment).filter(
        Appointment.doctor_id == data.doctor_id,
        Appointment.appointment_date == data.appointment_date,
        Appointment.appointment_time == data.appointment_time,
        Appointment.status.in_(["Pending", "Approved"])
    ).first()

    if existing:

        raise HTTPException(
            status_code=400,
            detail="This time slot is already booked"
        )

    appointment = Appointment(

        patient_id=patient_id,

        doctor_id=data.doctor_id,

        appointment_date=data.appointment_date,

        appointment_time=data.appointment_time,

        status="Pending"
    )

    db.add(appointment)

    db.commit()

    db.refresh(appointment)

    return {
        "message": "Appointment Booked Successfully",
        "appointment_id": appointment.appointment_id,
        "status": appointment.status
    }


# 3. Patient View Own Appointments
@router.get("/my")
def patient_appointments(
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    appointments = db.query(
        Appointment,
        Doctor.name
    ).join(
        Doctor,
        Appointment.doctor_id == Doctor.doctor_id
    ).filter(
        Appointment.patient_id == patient_id
    ).order_by(
        Appointment.appointment_date.desc()
    ).all()

    return [
        {
            "appointment_id": appointment.appointment_id,
            "doctor_name": doctor_name,
            "appointment_date": appointment.appointment_date,
            "appointment_time": appointment.appointment_time,
            "status": appointment.status
        }
        for appointment, doctor_name in appointments
    ]


# 4. Patient Cancel Appointment
@router.put("/cancel/{appointment_id}")
def cancel_appointment(
    appointment_id: int,
    patient_id: int = Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    appointment = db.query(Appointment).filter(
        Appointment.appointment_id == appointment_id,
        Appointment.patient_id == patient_id
    ).first()

    if not appointment:

        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    if appointment.status in ["Completed", "Rejected", "Cancelled"]:

        raise HTTPException(
            status_code=400,
            detail="This appointment cannot be cancelled"
        )

    appointment.status = "Cancelled"

    db.commit()

    return {
        "message": "Appointment Cancelled Successfully"
    }


# 5. Doctor View Appointments
@router.get("/doctor/my")
def doctor_appointments(
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    appointments = db.query(
        Appointment,
        Patient.name
    ).join(
        Patient,
        Appointment.patient_id == Patient.patient_id
    ).filter(
        Appointment.doctor_id == doctor_id
    ).order_by(
        Appointment.appointment_date.desc()
    ).all()

    # return [
    #     {
    #         "appointment_id": appointment.appointment_id,
    #         "patient_name": patient_name,
    #         "appointment_date": appointment.appointment_date,
    #         "appointment_time": appointment.appointment_time,
    #         "status": appointment.status
    #     }
    #     for appointment, patient_name in appointments
    # ]
    return [
    {
        "appointment_id": appointment.appointment_id,

        "patient_id": appointment.patient_id,

        "patient_name": patient_name,

        "appointment_date": appointment.appointment_date,

        "appointment_time": appointment.appointment_time,

        "status": appointment.status
    }

    for appointment, patient_name in appointments
]
    


# 6. Doctor Update Appointment Status
@router.put("/doctor/update/{appointment_id}")
def update_appointment_status(
    appointment_id: int,
    data: AppointmentStatusUpdate,
    doctor_id: int = Depends(get_current_doctor),
    db: Session = Depends(get_db)
):

    allowed_status = [
        "Approved",
        "Rejected",
        "Completed"
    ]

    if data.status not in allowed_status:

        raise HTTPException(
            status_code=400,
            detail="Invalid appointment status"
        )

    appointment = db.query(Appointment).filter(
        Appointment.appointment_id == appointment_id,
        Appointment.doctor_id == doctor_id
    ).first()

    if not appointment:

        raise HTTPException(
            status_code=404,
            detail="Appointment not found"
        )

    if appointment.status != "Pending":

        raise HTTPException(
            status_code=400,
            detail="Only pending appointments can be updated"
        )

    appointment.status = data.status

    db.commit()

    return {
        "message": "Appointment Status Updated Successfully",
        "status": appointment.status
    }