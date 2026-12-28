from fastapi import APIRouter, Depends, HTTPException

from sqlalchemy.orm import Session

from datetime import datetime, timedelta, timezone

from jose import jwt

from database import get_db

from models import Admin

from security import verify_password

from admin_auth import (
    get_current_admin,
    SECRET_KEY,
    ALGORITHM
)


router = APIRouter(

    prefix="/admin",

    tags=["Admin Management"]

)


# Admin Login

@router.post("/login")

def admin_login(

    username: str,

    password: str,

    db: Session = Depends(get_db)

):

    admin = db.query(Admin).filter(

        Admin.username == username

    ).first()


    if not admin:

        raise HTTPException(

            status_code=401,

            detail="Invalid username or password"

        )


    if not verify_password(
        password,
        admin.password
    ):

        raise HTTPException(

            status_code=401,

            detail="Invalid username or password"

        )


    expire = datetime.now(timezone.utc) + timedelta(
        minutes=60
    )


    token = jwt.encode(

        {

            "sub": str(admin.admin_id),

            "role": "admin",

            "exp": expire

        },

        SECRET_KEY,

        algorithm=ALGORITHM

    )


    return {

        "message": "Admin Login Successful",

        "access_token": token,

        "token_type": "bearer",

        "admin_id": admin.admin_id,

        "username": admin.username

    }


# Admin Profile

@router.get("/profile")

def admin_profile(

    current_admin=Depends(get_current_admin)

):

    return {

        "admin_id": current_admin.admin_id,

        "username": current_admin.username,

        "email": current_admin.email

    }