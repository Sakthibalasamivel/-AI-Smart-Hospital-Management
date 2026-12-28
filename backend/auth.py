import os
from datetime import datetime, timedelta, timezone

import jwt
from dotenv import load_dotenv
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from pwdlib import PasswordHash

load_dotenv()

SECRET_KEY = os.getenv("SECRET_KEY")

if not SECRET_KEY:
    raise RuntimeError("SECRET_KEY is missing in .env file")

ALGORITHM = "HS256"

password_hash = PasswordHash.recommended()

security = HTTPBearer()


# Password Hash
def hash_password(password: str):
    return password_hash.hash(password)


# Password Verify
def verify_password(plain_password: str, hashed_password: str):
    return password_hash.verify(plain_password, hashed_password)


# Create JWT Token
def create_access_token(user_id: int, role: str):

    expire = datetime.now(timezone.utc) + timedelta(minutes=60)

    payload = {
        "sub": str(user_id),
        "role": role,
        "exp": expire
    }

    token = jwt.encode(
        payload,
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return token


# Verify Token
def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):

    token = credentials.credentials

    try:
        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )

        user_id = int(payload.get("sub"))
        role = payload.get("role")

        if not user_id or role not in ["patient", "doctor"]:
            raise HTTPException(
                status_code=401,
                detail="Invalid token"
            )

        return {
            "id": user_id,
            "role": role
        }

    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token"
        )

    except (TypeError, ValueError):
        raise HTTPException(
            status_code=401,
            detail="Invalid token data"
        )


# Patient Authentication
def get_current_patient(
    current_user: dict = Depends(get_current_user)
):

    if current_user["role"] != "patient":
        raise HTTPException(
            status_code=403,
            detail="Patient access only"
        )

    return current_user["id"]


# Doctor Authentication
def get_current_doctor(
    current_user: dict = Depends(get_current_user)
):

    if current_user["role"] != "doctor":
        raise HTTPException(
            status_code=403,
            detail="Doctor access only"
        )

    return current_user["id"]







# new code
# import os
# from datetime import datetime, timedelta, timezone

# import jwt
# from dotenv import load_dotenv

# from fastapi import Depends, HTTPException
# from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# from pwdlib import PasswordHash


# load_dotenv()

# SECRET_KEY = os.getenv("SECRET_KEY")

# if not SECRET_KEY:
#     raise RuntimeError("SECRET_KEY is missing in .env file")

# ALGORITHM = "HS256"

# password_hash = PasswordHash.recommended()

# security = HTTPBearer(auto_error=False)


# # PASSWORD HASH
# def hash_password(password: str):
#     return password_hash.hash(password)


# # PASSWORD VERIFY
# def verify_password(plain_password: str, hashed_password: str):
#     return password_hash.verify(plain_password, hashed_password)


# # CREATE JWT TOKEN
# def create_access_token(user_id: int, role: str):

#     expire = datetime.now(timezone.utc) + timedelta(minutes=60)

#     payload = {
#         "sub": str(user_id),
#         "role": role,
#         "exp": expire
#     }

#     token = jwt.encode(
#         payload,
#         SECRET_KEY,
#         algorithm=ALGORITHM
#     )

#     return token


# # VERIFY JWT TOKEN
# def get_current_user(
#     credentials: HTTPAuthorizationCredentials = Depends(security)
# ):

#     if credentials is None:

#         raise HTTPException(
#             status_code=401,
#             detail="Token missing. Please login again."
#         )

#     token = credentials.credentials

#     try:

#         payload = jwt.decode(
#             token,
#             SECRET_KEY,
#             algorithms=[ALGORITHM]
#         )

#         user_id = int(payload.get("sub"))
#         role = payload.get("role")

#         if user_id <= 0:

#             raise HTTPException(
#                 status_code=401,
#                 detail="Invalid user ID"
#             )

#         if role not in ["patient", "doctor"]:

#             raise HTTPException(
#                 status_code=401,
#                 detail="Invalid user role"
#             )

#         return {
#             "id": user_id,
#             "role": role
#         }

#     except jwt.ExpiredSignatureError:

#         raise HTTPException(
#             status_code=401,
#             detail="Token expired. Please login again."
#         )

#     except jwt.InvalidTokenError:

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid JWT token"
#         )

#     except (TypeError, ValueError):

#         raise HTTPException(
#             status_code=401,
#             detail="Invalid token data"
#         )


# # PATIENT AUTHENTICATION
# def get_current_patient(
#     current_user: dict = Depends(get_current_user)
# ):

#     if current_user["role"] != "patient":

#         raise HTTPException(
#             status_code=403,
#             detail="Patient access only"
#         )

#     return current_user["id"]


# # DOCTOR AUTHENTICATION
# def get_current_doctor(
#     current_user: dict = Depends(get_current_user)
# ):

#     if current_user["role"] != "doctor":

#         raise HTTPException(
#             status_code=403,
#             detail="Doctor access only"
#         )

#     return current_user["id"]