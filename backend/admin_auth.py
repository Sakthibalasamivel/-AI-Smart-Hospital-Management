from fastapi import Depends, HTTPException

from fastapi.security import OAuth2PasswordBearer

from jose import jwt, JWTError

from sqlalchemy.orm import Session

from database import get_db

from models import Admin


SECRET_KEY = "change-this-to-a-long-random-secret"

ALGORITHM = "HS256"


oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/admin/login"
)


def get_current_admin(

    token: str = Depends(oauth2_scheme),

    db: Session = Depends(get_db)

):

    credentials_exception = HTTPException(

        status_code=401,

        detail="Invalid admin authentication"

    )

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        admin_id = payload.get("sub")

        role = payload.get("role")

        if admin_id is None or role != "admin":

            raise credentials_exception

    except JWTError:

        raise credentials_exception

    admin = db.query(Admin).filter(
        Admin.admin_id == int(admin_id)
    ).first()

    if admin is None:

        raise credentials_exception

    return admin