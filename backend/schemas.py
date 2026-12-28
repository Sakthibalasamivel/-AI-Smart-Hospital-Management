from pydantic import BaseModel, ConfigDict, Field


class PatientRegister(BaseModel):

    name: str = Field(min_length=2, max_length=100)

    email: str

    phone: str

    age: int = Field(gt=0, le=120)

    gender: str

    address: str

    password: str = Field(min_length=8)


class PatientLogin(BaseModel):

    email: str

    password: str


class PatientUpdate(BaseModel):

    name: str | None = None

    phone: str | None = None

    age: int | None = Field(default=None, gt=0, le=120)

    gender: str | None = None

    address: str | None = None


class PatientResponse(BaseModel):

    patient_id: int

    name: str

    email: str

    phone: str | None

    age: int | None

    gender: str | None

    address: str | None

    model_config = ConfigDict(from_attributes=True)


class LoginResponse(BaseModel):

    access_token: str

    token_type: str


from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional


class DoctorRegister(BaseModel):

    name: str = Field(min_length=2, max_length=100)

    email: EmailStr

    phone: str

    specialization: str

    experience: int = Field(ge=0, le=60)

    password: str = Field(min_length=8)


class DoctorLogin(BaseModel):

    email: EmailStr

    password: str


class DoctorUpdate(BaseModel):

    name: Optional[str] = None

    phone: Optional[str] = None

    specialization: Optional[str] = None

    experience: Optional[int] = Field(default=None, ge=0, le=60)


class DoctorResponse(BaseModel):

    doctor_id: int

    name: str

    email: str

    phone: Optional[str]

    specialization: Optional[str]

    experience: Optional[int]

    model_config = ConfigDict(from_attributes=True)


from pydantic import BaseModel
from datetime import date, time
from typing import Optional


class AppointmentCreate(BaseModel):

    doctor_id: int

    appointment_date: date

    appointment_time: time


class AppointmentStatusUpdate(BaseModel):

    status: str


class AppointmentResponse(BaseModel):

    appointment_id: int

    patient_id: int

    doctor_id: int

    appointment_date: date

    appointment_time: time

    status: Optional[str] = "Pending"

from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class MedicalRecordCreate(BaseModel):

    patient_id: int

    symptoms: str = Field(min_length=2)

    diagnosis: str = Field(min_length=2)

    prescription: str = Field(min_length=2)


class MedicalRecordResponse(BaseModel):

    record_id: int

    patient_id: int

    doctor_id: int

    symptoms: str

    diagnosis: str

    prescription: str

    record_date: Optional[datetime] = None

    model_config = {
        "from_attributes": True
    }

from pydantic import BaseModel, Field
from datetime import date
from typing import Optional


class MedicineCreate(BaseModel):

    medicine_name: str = Field(min_length=2, max_length=100)

    quantity: int = Field(ge=0)

    price: float = Field(gt=0)

    expiry_date: date

    description: Optional[str] = None

    manufacturer: Optional[str] = None


class MedicineUpdate(BaseModel):

    medicine_name: Optional[str] = None

    quantity: Optional[int] = Field(default=None, ge=0)

    price: Optional[float] = Field(default=None, gt=0)

    expiry_date: Optional[date] = None

    description: Optional[str] = None

    manufacturer: Optional[str] = None


class MedicineResponse(BaseModel):

    medicine_id: int

    medicine_name: str

    quantity: int

    price: float

    expiry_date: date

    description: Optional[str] = None

    manufacturer: Optional[str] = None

    model_config = {
        "from_attributes": True
    }

from pydantic import BaseModel, Field
from decimal import Decimal
from typing import Optional

class BillCreate(BaseModel):
    patient_id: int

    consultation_fee: Decimal = Field(
        default=Decimal("0.00"),
        ge=0
    )

    medicine_fee: Decimal = Field(
        default=Decimal("0.00"),
        ge=0
    )

    lab_fee: Decimal = Field(
        default=Decimal("0.00"),
        ge=0
    )


class PaymentStatusUpdate(BaseModel):
    payment_status: str


class BillResponse(BaseModel):
    bill_id: int
    patient_id: int

    consultation_fee: Decimal
    medicine_fee: Decimal
    lab_fee: Decimal

    total_amount: Decimal
    payment_status: str

    class Config:
        from_attributes = True

from pydantic import BaseModel


class SymptomInput(BaseModel):

    fever: int
    cough: int
    headache: int
    fatigue: int
    body_pain: int
    sore_throat: int


class PredictionResponse(BaseModel):

    prediction_id: int
    patient_id: int
    symptoms: str
    predicted_disease: str

    class Config:
        from_attributes = True

from pydantic import BaseModel, Field


class ChatRequest(BaseModel):

    message: str = Field(
        min_length=1,
        max_length=1000
    )


class ChatResponse(BaseModel):

    chat_id: int

    message: str

    response: str

    class Config:
        from_attributes = True