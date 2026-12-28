# # # from sqlalchemy import create_engine
# # # from sqlalchemy.orm import sessionmaker, declarative_base

# # # DATABASE_URL = "mysql+pymysql://root:sakthibala$2003@localhost/ai_hospital_db"

# # # engine = create_engine(DATABASE_URL)

# # # SessionLocal = sessionmaker(
# # #     autocommit=False,
# # #     autoflush=False,
# # #     bind=engine
# # # )

# # # Base = declarative_base()


# # # def get_db():
# # #     db = SessionLocal()

# # #     try:
# # #         yield db

# # #     finally:
# # #         db.close()

# # import os

# # from dotenv import load_dotenv
# # from sqlalchemy import create_engine
# # from sqlalchemy.orm import sessionmaker, declarative_base

# # load_dotenv()

# # DB_USER = os.getenv("DB_USER")
# # DB_PASSWORD = os.getenv("DB_PASSWORD")
# # DB_HOST = os.getenv("DB_HOST")
# # DB_NAME = os.getenv("DB_NAME")

# # DATABASE_URL = (
# #     f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}"
# #     f"@{DB_HOST}/{DB_NAME}"
# # )

# # engine = create_engine(DATABASE_URL)

# # SessionLocal = sessionmaker(
# #     autocommit=False,
# #     autoflush=False,
# #     bind=engine
# # )

# # Base = declarative_base()


# # def get_db():
# #     db = SessionLocal()

# #     try:
# #         yield db

# #     finally:
# #         db.close()

# import os

# from dotenv import load_dotenv

# from sqlalchemy import create_engine

# from sqlalchemy.orm import sessionmaker, declarative_base


# load_dotenv()


# DB_USER = os.getenv("DB_USER")

# DB_PASSWORD = os.getenv("DB_PASSWORD")

# DB_HOST = os.getenv("DB_HOST")

# DB_NAME = os.getenv("DB_NAME")


# DATABASE_URL = (
#     f"mysql+pymysql://{DB_USER}:{DB_PASSWORD}"
#     f"@{DB_HOST}/{DB_NAME}"
# )


# engine = create_engine(DATABASE_URL)


# SessionLocal = sessionmaker(
#     autocommit=False,
#     autoflush=False,
#     bind=engine
# )


# Base = declarative_base()


# def get_db():

#     db = SessionLocal()

#     try:

#         yield db

#     finally:

#         db.close()







import os

from dotenv import load_dotenv

from sqlalchemy import create_engine
from sqlalchemy.engine import URL
from sqlalchemy.orm import sessionmaker, declarative_base


load_dotenv()


DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")
DB_PORT = int(os.getenv("DB_PORT", "4000"))
DB_NAME = os.getenv("DB_NAME")


if not all([DB_USER, DB_PASSWORD, DB_HOST, DB_NAME]):
    raise ValueError("Database environment variables are missing!")


DATABASE_URL = URL.create(
    drivername="mysql+pymysql",
    username=DB_USER,
    password=DB_PASSWORD,
    host=DB_HOST,
    port=DB_PORT,
    database=DB_NAME,
    query={
        "ssl_verify_cert": "true",
        "ssl_verify_identity": "true"
    }
)


engine = create_engine(
    DATABASE_URL,
    pool_pre_ping=True,
    pool_recycle=300
)


SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine
)


Base = declarative_base()


def get_db():

    db = SessionLocal()

    try:
        yield db

    finally:
        db.close()