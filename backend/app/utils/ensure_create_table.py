from sqlalchemy import inspect

from app.models.report_model import Base
from app.database.connection import engine


def check_and_create_tables():

    inspector = inspect(engine)

    required_tables = [
        "reports",
        "report_years",
        "categories",
        "metrics",
        "metric_values"
    ]

    existing_tables = inspector.get_table_names()

    missing_tables = [
        table for table in required_tables
        if table not in existing_tables
    ]

    if missing_tables:

        print("Missing tables:", missing_tables)

        # Select only missing tables from SQLAlchemy metadata
        tables_to_create = [
            Base.metadata.tables[table]
            for table in missing_tables
            if table in Base.metadata.tables
        ]

        # Create only missing tables
        Base.metadata.create_all(
            bind=engine,
            tables=tables_to_create
        )

        print("Missing tables created successfully")

    else:
        print("All required tables already exist")