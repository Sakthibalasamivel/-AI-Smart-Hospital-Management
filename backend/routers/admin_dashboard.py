from fastapi import APIRouter, Depends

from sqlalchemy.orm import Session

from sqlalchemy import text

from database import get_db

from admin_auth import get_current_admin


router = APIRouter(

    prefix="/admin-dashboard",

    tags=["Admin Dashboard"]

)


@router.get("/statistics")

def dashboard_statistics(

    current_admin=Depends(get_current_admin),

    db: Session = Depends(get_db)

):

    inspector = __import__(
        "sqlalchemy"
    ).inspect(db.bind)

    tables = set(inspector.get_table_names())


    def get_count(table_name):

        if table_name not in tables:

            return 0

        return db.execute(

            text(
                f"SELECT COUNT(*) FROM `{table_name}`"
            )

        ).scalar() or 0


    patient_count = get_count("patients")

    doctor_count = get_count("doctors")

    appointment_count = get_count("appointments")


    revenue = 0

    billing_table = next(

        (
            name for name in ["bills", "billing"]
            if name in tables
        ),

        None

    )


    if billing_table:

        columns = [
            column["name"]
            for column in inspector.get_columns(
                billing_table
            )
        ]

        amount_column = next(

            (
                name for name in [
                    "total_amount",
                    "amount",
                    "bill_amount"
                ]
                if name in columns
            ),

            None

        )

        if amount_column:

            revenue = db.execute(

                text(
                    f"SELECT COALESCE(SUM(`{amount_column}`), 0) "
                    f"FROM `{billing_table}`"
                )

            ).scalar() or 0


    return {

        "total_patients": patient_count,

        "total_doctors": doctor_count,

        "total_appointments": appointment_count,

        "total_revenue": float(revenue)

    }