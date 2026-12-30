import os
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI
from sqlalchemy import create_engine, inspect
from sqlalchemy.orm import sessionmaker
from app.database.connection import Base, engine
from app.routes.report import router
from app.routes.metric_report import router as metric_router

app = FastAPI(title="Reports API")

@app.get("/")
def check_tables():
    existing = set(inspect(engine).get_table_names())
    return {name: name in existing for name in Base.metadata.tables}

app.include_router(router)
app.include_router(metric_router)
