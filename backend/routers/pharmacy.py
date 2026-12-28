from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import date

from database import get_db

from models import Medicine

from schemas import (
    MedicineCreate,
    MedicineUpdate,
    MedicineResponse
)


router = APIRouter(
    prefix="/pharmacy",
    tags=["Pharmacy Module"]
)


# 1. Add Medicine
@router.post("/add", response_model=MedicineResponse)
def add_medicine(
    data: MedicineCreate,
    db: Session = Depends(get_db)
):

    if data.expiry_date <= date.today():

        raise HTTPException(
            status_code=400,
            detail="Expiry date must be in the future"
        )

    medicine = Medicine(

        medicine_name=data.medicine_name,

        quantity=data.quantity,

        price=data.price,

        expiry_date=data.expiry_date,

        description=data.description,

        manufacturer=data.manufacturer

    )

    db.add(medicine)

    db.commit()

    db.refresh(medicine)

    return medicine


# 2. View All Medicines
@router.get("/medicines")
def view_medicines(
    db: Session = Depends(get_db)
):

    medicines = db.query(Medicine).order_by(
        Medicine.medicine_id.desc()
    ).all()

    return medicines


# 3. View Single Medicine
@router.get("/medicine/{medicine_id}")
def view_medicine(
    medicine_id: int,
    db: Session = Depends(get_db)
):

    medicine = db.query(Medicine).filter(
        Medicine.medicine_id == medicine_id
    ).first()

    if not medicine:

        raise HTTPException(
            status_code=404,
            detail="Medicine not found"
        )

    return medicine


# 4. Update Medicine
@router.put("/update/{medicine_id}")
def update_medicine(
    medicine_id: int,
    data: MedicineUpdate,
    db: Session = Depends(get_db)
):

    medicine = db.query(Medicine).filter(
        Medicine.medicine_id == medicine_id
    ).first()

    if not medicine:

        raise HTTPException(
            status_code=404,
            detail="Medicine not found"
        )

    update_data = data.model_dump(exclude_unset=True)

    if (
        "expiry_date" in update_data
        and update_data["expiry_date"] <= date.today()
    ):

        raise HTTPException(
            status_code=400,
            detail="Expiry date must be in the future"
        )

    for key, value in update_data.items():

        setattr(medicine, key, value)

    db.commit()

    db.refresh(medicine)

    return {
        "message": "Medicine Updated Successfully",
        "medicine": medicine
    }


# 5. Delete Medicine
@router.delete("/delete/{medicine_id}")
def delete_medicine(
    medicine_id: int,
    db: Session = Depends(get_db)
):

    medicine = db.query(Medicine).filter(
        Medicine.medicine_id == medicine_id
    ).first()

    if not medicine:

        raise HTTPException(
            status_code=404,
            detail="Medicine not found"
        )

    db.delete(medicine)

    db.commit()

    return {
        "message": "Medicine Deleted Successfully"
    }


# 6. Low Stock Medicines
@router.get("/low-stock")
def low_stock_medicines(
    db: Session = Depends(get_db)
):

    medicines = db.query(Medicine).filter(
        Medicine.quantity <= 10
    ).all()

    return medicines


# 7. Expiring Medicines
@router.get("/expiring")
def expiring_medicines(
    db: Session = Depends(get_db)
):

    medicines = db.query(Medicine).filter(
        Medicine.expiry_date <= date.today()
    ).all()

    return medicines