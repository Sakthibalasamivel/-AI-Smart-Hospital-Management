from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from decimal import Decimal

from database import get_db
from models import Bill, Patient
from schemas import BillCreate, BillResponse, PaymentStatusUpdate

from auth import get_current_patient

router = APIRouter(
    prefix="/billing",
    tags=["Billing"]
)


# 1. Create New Bill
@router.post("/create", response_model=BillResponse)
def create_bill(
    bill_data: BillCreate,
    db: Session = Depends(get_db)
):

    patient = db.query(Patient).filter(
        Patient.patient_id == bill_data.patient_id
    ).first()

    if not patient:
        raise HTTPException(
            status_code=404,
            detail="Patient not found"
        )

    total = (
        bill_data.consultation_fee
        + bill_data.medicine_fee
        + bill_data.lab_fee
    )

    new_bill = Bill(
        patient_id=bill_data.patient_id,
        consultation_fee=bill_data.consultation_fee,
        medicine_fee=bill_data.medicine_fee,
        lab_fee=bill_data.lab_fee,
        total_amount=total,
        payment_status="Pending"
    )

    db.add(new_bill)
    db.commit()
    db.refresh(new_bill)

    return new_bill


# 2. Patient View Own Bills
@router.get("/my-bills")
def get_my_bills(
    current_patient=Depends(get_current_patient),
    db: Session = Depends(get_db)
):

    patient_id = int(current_patient["patient_id"])

    bills = db.query(Bill).filter(
        Bill.patient_id == patient_id
    ).order_by(Bill.bill_id.desc()).all()

    return bills


# 3. View All Bills
@router.get("/all")
def get_all_bills(
    db: Session = Depends(get_db)
):

    bills = db.query(Bill).order_by(
        Bill.bill_id.desc()
    ).all()

    return bills


# 4. View Bill By ID
@router.get("/{bill_id}")
def get_bill(
    bill_id: int,
    db: Session = Depends(get_db)
):

    bill = db.query(Bill).filter(
        Bill.bill_id == bill_id
    ).first()

    if not bill:
        raise HTTPException(
            status_code=404,
            detail="Bill not found"
        )

    return bill


# 5. Update Payment Status
@router.put("/payment/{bill_id}")
def update_payment_status(
    bill_id: int,
    payment_data: PaymentStatusUpdate,
    db: Session = Depends(get_db)
):

    bill = db.query(Bill).filter(
        Bill.bill_id == bill_id
    ).first()

    if not bill:
        raise HTTPException(
            status_code=404,
            detail="Bill not found"
        )

    if payment_data.payment_status not in ["Paid", "Pending"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid payment status"
        )

    bill.payment_status = payment_data.payment_status

    db.commit()
    db.refresh(bill)

    return {
        "message": "Payment status updated successfully",
        "payment_status": bill.payment_status
    }