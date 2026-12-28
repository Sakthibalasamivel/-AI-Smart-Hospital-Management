from sqlalchemy import Column, Integer, String, Text, DateTime, func
from sqlalchemy.sql import func

from database import Base


class Patient(Base):

    __tablename__ = "patients"

    patient_id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    name = Column(String(100), nullable=False)

    email = Column(
        String(100),
        unique=True,
        nullable=False
    )

    phone = Column(String(15))

    age = Column(Integer)

    gender = Column(String(20))

    address = Column(Text)

    password = Column(String(255), nullable=False)

    created_at = Column(
        DateTime,
        server_default=func.current_timestamp()
    )

# from sqlalchemy import Column, Integer, String, DateTime
# from sqlalchemy.sql import func
# from database import Base
class Doctor(Base):

    __tablename__ = "doctors"

    doctor_id = Column(
        Integer,
        primary_key=True,
        index=True,
        autoincrement=True
    )

    name = Column(String(100), nullable=False)

    email = Column(String(100), unique=True, nullable=False)

    phone = Column(String(15))

    specialization = Column(String(100))

    experience = Column(Integer)

    password = Column(String(255), nullable=False)

    created_at = Column(
        DateTime,
        server_default=func.current_timestamp()
    )

from sqlalchemy import (
    Column,
    Integer,
    String,
    Date,
    Time,
    ForeignKey
)

from database import Base


class Appointment(Base):

    __tablename__ = "appointments"

    appointment_id = Column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id"),
        nullable=False
    )

    appointment_date = Column(
        Date,
        nullable=False
    )

    appointment_time = Column(
        Time,
        nullable=False
    )

    status = Column(
        String(30),
        default="Pending"
    )

from sqlalchemy import (
    Column,
    Integer,
    Text,
    DateTime,
    ForeignKey
)

from sqlalchemy.sql import func
from database import Base


class MedicalRecord(Base):

    __tablename__ = "medical_records"

    record_id = Column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    doctor_id = Column(
        Integer,
        ForeignKey("doctors.doctor_id"),
        nullable=False
    )

    symptoms = Column(
        Text,
        nullable=False
    )

    diagnosis = Column(
        Text,
        nullable=False
    )

    prescription = Column(
        Text,
        nullable=False
    )

    record_date = Column(
        DateTime,
        server_default=func.current_timestamp()
    )

from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Date,
    Numeric
)

from database import Base


class Medicine(Base):

    __tablename__ = "medicines"

    medicine_id = Column(
        Integer,
        primary_key=True,
        autoincrement=True
    )

    medicine_name = Column(
        String(100),
        nullable=False
    )

    quantity = Column(
        Integer,
        nullable=False,
        default=0
    )

    price = Column(
        Numeric(10, 2),
        nullable=False
    )

    expiry_date = Column(
        Date,
        nullable=False
    )

    description = Column(
        Text
    )

    manufacturer = Column(
        String(100)
    )

from sqlalchemy import Column, Integer, String, DECIMAL, TIMESTAMP, ForeignKey
from sqlalchemy import func

class Bill(Base):
    __tablename__ = "bills"

    bill_id = Column(Integer, primary_key=True, index=True)

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    consultation_fee = Column(DECIMAL(10, 2), nullable=False, default=0)
    medicine_fee = Column(DECIMAL(10, 2), nullable=False, default=0)
    lab_fee = Column(DECIMAL(10, 2), nullable=False, default=0)

    total_amount = Column(DECIMAL(10, 2), nullable=False)

    payment_status = Column(String(30), default="Pending")

    bill_date = Column(
        TIMESTAMP,
        server_default=func.current_timestamp()
    )

from sqlalchemy import Text
class Prediction(Base):
    __tablename__ = "predictions"

    prediction_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    symptoms = Column(Text)

    predicted_disease = Column(
        String(150),
        nullable=False
    )

    prediction_date = Column(
        TIMESTAMP,
        server_default=func.current_timestamp()
    )

class ChatMessage(Base):

    __tablename__ = "chat_messages"

    chat_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    patient_id = Column(
        Integer,
        ForeignKey("patients.patient_id"),
        nullable=False
    )

    message = Column(
        Text,
        nullable=False
    )

    response = Column(
        Text,
        nullable=False
    )

    chat_date = Column(
        TIMESTAMP,
        server_default=func.current_timestamp()
    )

class Admin(Base):

    __tablename__ = "admins"

    admin_id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    username = Column(
        String(100),
        unique=True,
        nullable=False
    )

    email = Column(
        String(150),
        unique=True,
        nullable=False
    )

    password = Column(
        String(255),
        nullable=False
    )

    created_at = Column(
        TIMESTAMP,
        server_default=func.current_timestamp()
    )