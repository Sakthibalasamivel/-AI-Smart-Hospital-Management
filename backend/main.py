# # # # # from fastapi import FastAPI
# # # # # from fastapi.middleware.cors import CORSMiddleware

# # # # # app = FastAPI(
# # # # #     title="AI Smart Hospital Management System",
# # # # #     description="Hospital Management API",
# # # # #     version="1.0"
# # # # # )

# # # # # app.add_middleware(
# # # # #     CORSMiddleware,
# # # # #     allow_origins=["http://localhost:5173"],
# # # # #     allow_credentials=True,
# # # # #     allow_methods=["*"],
# # # # #     allow_headers=["*"]
# # # # # )


# # # # # @app.get("/")
# # # # # def home():
# # # # #     return {
# # # # #         "message": "AI Hospital Management System Running Successfully"
# # # # #     }


# # # # # @app.get("/health")
# # # # # def health():
# # # # #     return {
# # # # #         "status": "OK"
# # # # #     }


# # # # idhu codeuh

# # # from fastapi import FastAPI
# # # from sqlalchemy import text
# # # from database import engine

# # # from fastapi import FastAPI

# # # from fastapi.middleware.cors import CORSMiddleware

# # # from routers import patient

# # # app = FastAPI(

# # #     title="AI Smart Hospital Management System",

# # #     description="Hospital Management API",

# # #     version="1.0"

# # # )
# # # app.add_middleware(

# # #     CORSMiddleware,

# # #     allow_origins=["http://localhost:5173"],

# # #     allow_credentials=True,

# # #     allow_methods=["*"],

# # #     allow_headers=["*"]

# # # )


# # # app.include_router(patient.router)


# # # @app.get("/")

# # # def home():

# # #     return {

# # #         "message": "AI Hospital Management System Running Successfully"

# # #     }

# # # @app.get("/")
# # # def home():
# # #     return {
# # #         "message": "AI Hospital Management System"
# # #     }


# # # @app.get("/database-test")
# # # def database_test():

# # #     try:
# # #         with engine.connect() as connection:

# # #             connection.execute(text("SELECT 1"))

# # #         return {
# # #             "status": "Success",
# # #             "message": "MySQL Connected Successfully"
# # #         }

# # #     except Exception as e:

# # #         return {
# # #             "status": "Error",
# # #             "message": str(e)
# # #         }


# # # # idhu codeuh

# # # from fastapi import FastAPI

# # # from fastapi.middleware.cors import CORSMiddleware

# # # from routers import patient


# # # app = FastAPI(

# # #     title="AI Smart Hospital Management System",

# # #     description="Hospital Management API",

# # #     version="1.0"

# # # )


# # # app.add_middleware(

# # #     CORSMiddleware,

# # #     allow_origins=["http://localhost:5173"],

# # #     allow_credentials=True,

# # #     allow_methods=["*"],

# # #     allow_headers=["*"]

# # # )


# # # app.include_router(patient.router)


# # # @app.get("/")

# # # def home():

# # #     return {

# # #         "message": "AI Hospital Management System Running Successfully"

# # #     }

# # # from fastapi import FastAPI

# # # from fastapi.middleware.cors import CORSMiddleware

# # # from routers import patient


# # # app = FastAPI(

# # #     title="AI Smart Hospital Management System",

# # #     description="Hospital Management API",

# # #     version="1.0"

# # # )


# # # app.add_middleware(

# # #     CORSMiddleware,

# # #     allow_origins=["http://localhost:5173"],

# # #     allow_credentials=True,

# # #     allow_methods=["*"],

# # #     allow_headers=["*"]

# # # )


# # # app.include_router(patient.router)


# # # @app.get("/")

# # # def home():

# # #     return {

# # #         "message": "AI Hospital Management System Running Successfully"

# # #     }



# # from fastapi import FastAPI
# # from fastapi.middleware.cors import CORSMiddleware

# # from routers import patient, doctor


# # app = FastAPI(
# #     title="AI Smart Hospital Management System",
# #     description="Hospital Management API",
# #     version="1.0"
# # )


# # app.add_middleware(
# #     CORSMiddleware,
# #     allow_origins=["http://localhost:5173"],
# #     allow_credentials=True,
# #     allow_methods=["*"],
# #     allow_headers=["*"]
# # )


# # app.include_router(patient.router)

# # app.include_router(doctor.router)


# # @app.get("/")
# # def home():

# #     return {
# #         "message": "AI Hospital Management System Running Successfully"
# #     }


# from fastapi import FastAPI
# from fastapi.middleware.cors import CORSMiddleware

# from routers import patient, doctor, appointment
# from routers import patient, doctor, appointment, medical_record

# from routers import billing

# from routers import prediction

# from routers import chatbot

# from routers import reports

# from routers import admin
# from routers import admin_dashboard

# from routers import (
#     patient,
#     doctor,
#     appointment,
#     medical_record,
#     pharmacy
# )


# app = FastAPI(
#     title="AI Smart Hospital Management System",
#     description="Hospital Management API",
#     version="1.0"
# )


# app.add_middleware(
#     # CORSMiddleware,
#     # allow_origins=["http://localhost:5173"],
#     # allow_credentials=True,
#     # allow_methods=["*"],
#     # allow_headers=["*"]
#     CORSMiddleware,
#     allow_origins=[
#         "http://localhost:5173",
#         "http://127.0.0.1:5173",
#         "https://ai-smart-hospital-management.vercel.app"
#     ],
#     allow_credentials=True,
#     allow_methods=["*"],
#     allow_headers=["*"],
# )


# # app.include_router(patient.router)

# # app.include_router(doctor.router)

# # app.include_router(appointment.router)
# app.include_router(patient.router)

# app.include_router(doctor.router)

# app.include_router(appointment.router)

# app.include_router(medical_record.router)

# app.include_router(pharmacy.router)

# app.include_router(billing.router)

# app.include_router(prediction.router)

# app.include_router(chatbot.router)

# app.include_router(reports.router)

# app.include_router(admin.router)

# app.include_router(admin_dashboard.router)


# @app.get("/")
# def home():

#     return {
#         "message": "AI Hospital Management System Running Successfully"
#     }


from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import (
    patient,
    doctor,
    appointment,
    medical_record,
    pharmacy,
    billing,
    prediction,
    chatbot,
    reports,
    admin,
    admin_dashboard
)


# ==========================================
# FASTAPI APPLICATION
# ==========================================

app = FastAPI(
    title="AI Smart Hospital Management System",
    description="Hospital Management API",
    version="1.0"
)


# ==========================================
# CORS CONFIGURATION
# ==========================================

app.add_middleware(
    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",

        "https://ai-smart-hospital-management.vercel.app"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],
)


# ==========================================
# REGISTER ALL ROUTERS
# ==========================================

app.include_router(patient.router)

app.include_router(doctor.router)

app.include_router(appointment.router)

app.include_router(medical_record.router)

app.include_router(pharmacy.router)

app.include_router(billing.router)

app.include_router(prediction.router)

app.include_router(chatbot.router)

app.include_router(reports.router)

app.include_router(admin.router)

app.include_router(admin_dashboard.router)


# ==========================================
# HOME ROUTE
# ==========================================

@app.get("/")
def home():

    return {
        "message": "AI Hospital Management System Running Successfully"
    }


# ==========================================
# HEALTH CHECK
# ==========================================

@app.get("/health")
def health():

    return {
        "status": "OK",
        "message": "Backend is running successfully"
    }