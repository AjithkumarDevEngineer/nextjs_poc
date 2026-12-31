from sqlalchemy import create_engine, text
from sqlalchemy.engine import make_url
from sqlalchemy_utils import database_exists, create_database

from app.core.config import settings

from sqlalchemy.orm import declarative_base, sessionmaker

DATABASE_URL = settings.DATABASE_URL

# Create database if it doesn't exist
database_url = make_url(DATABASE_URL)

engine = create_engine(DATABASE_URL)



if not database_exists(engine.url):
    create_database(engine.url)
    print(f"Database '{database_url.database}' created successfully.")
else:
    print(f"Database '{database_url.database}' already exists.")

# SQLAlchemy engine
engine = create_engine(DATABASE_URL)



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