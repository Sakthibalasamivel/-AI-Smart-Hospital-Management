from database import SessionLocal

from models import Admin

from security import hash_password


db = SessionLocal()

try:

    existing_admin = db.query(Admin).filter(
        Admin.username == "admin"
    ).first()

    if existing_admin:

        print("Admin already exists")

    else:

        new_admin = Admin(

            username="admin",

            email="admin@hospital.com",

            password=hash_password("Admin@123")

        )

        db.add(new_admin)

        db.commit()

        print("Admin Created Successfully")

finally:

    db.close()