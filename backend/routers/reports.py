from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import StreamingResponse

from sqlalchemy.orm import Session
from sqlalchemy import inspect, MetaData, Table, select

from database import get_db

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4, landscape
from reportlab.platypus import (
    SimpleDocTemplate,
    Table as PDFTable,
    TableStyle,
    Paragraph,
    Spacer
)
from reportlab.lib.styles import getSampleStyleSheet

from io import BytesIO
from datetime import datetime


router = APIRouter(
    prefix="/reports",
    tags=["Hospital Reports"]
)


# Available Report Tables

REPORT_TABLES = {

    "patients": ["patients"],

    "doctors": ["doctors"],

    "appointments": ["appointments"],

    "medical_records": ["medical_records"],

    "pharmacy": ["medicines", "pharmacy"],

    "billing": ["bills", "billing"]

}


# Get Report Data

def get_report_data(report_type, db):

    if report_type not in REPORT_TABLES:

        raise HTTPException(
            status_code=400,
            detail="Invalid report type"
        )

    inspector = inspect(db.bind)

    available_tables = inspector.get_table_names()

    table_name = next(
        (
            name for name in REPORT_TABLES[report_type]
            if name in available_tables
        ),
        None
    )

    if table_name is None:

        raise HTTPException(
            status_code=404,
            detail=f"Table for {report_type} report not found"
        )

    metadata = MetaData()

    table = Table(
        table_name,
        metadata,
        autoload_with=db.bind
    )

    query = select(table).limit(500)

    result = db.execute(query)

    rows = result.fetchall()

    columns = list(result.keys())

    return columns, rows


# JSON Report API

@router.get("/{report_type}")

def get_report(
    report_type: str,
    db: Session = Depends(get_db)
):

    columns, rows = get_report_data(
        report_type,
        db
    )

    return {

        "report_type": report_type,

        "total_records": len(rows),

        "columns": columns,

        "data": [
            list(row)
            for row in rows
        ]

    }


# PDF Report API

@router.get("/{report_type}/pdf")

def download_report(

    report_type: str,

    db: Session = Depends(get_db)

):

    columns, rows = get_report_data(
        report_type,
        db
    )

    buffer = BytesIO()

    document = SimpleDocTemplate(
        buffer,
        pagesize=landscape(A4)
    )

    styles = getSampleStyleSheet()

    elements = []

    title = Paragraph(
        f"Hospital {report_type.title()} Report",
        styles["Title"]
    )

    elements.append(title)

    elements.append(Spacer(1, 20))

    date = Paragraph(
        f"Generated Date: {datetime.now().strftime('%d-%m-%Y %H:%M')}",
        styles["Normal"]
    )

    elements.append(date)

    elements.append(Spacer(1, 20))

    data = [columns]

    for row in rows:

        data.append([
            str(value) if value is not None else ""
            for value in row
        ])

    pdf_table = PDFTable(
        data,
        repeatRows=1
    )

    pdf_table.setStyle(

        TableStyle([

            ("BACKGROUND", (0, 0), (-1, 0), colors.teal),

            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),

            ("GRID", (0, 0), (-1, -1), 0.5, colors.grey),

            ("ALIGN", (0, 0), (-1, -1), "CENTER"),

            ("FONTSIZE", (0, 0), (-1, -1), 7),

            ("PADDING", (0, 0), (-1, -1), 6)

        ])

    )

    elements.append(pdf_table)

    document.build(elements)

    buffer.seek(0)

    filename = f"{report_type}_report.pdf"

    return StreamingResponse(

        buffer,

        media_type="application/pdf",

        headers={

            "Content-Disposition":
            f"attachment; filename={filename}"

        }

    )