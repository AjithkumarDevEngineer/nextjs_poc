from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.schemas import ( ReportCreate, ReportResponse, MetricValueUpdate, ReportResponseGet )
from app.services.report_service import create_report_service, get_all_reports_service


router = APIRouter(
    prefix="/viewprojects/reports",
    tags=["Reports"]
)


@router.post("", response_model=ReportResponse)
def create_report(
    data: ReportCreate,
    db: Session = Depends(get_db)
):
    return create_report_service(data, db)


@router.get("", response_model=ReportResponseGet)
def get_report(
        db: Session = Depends(get_db)
):
    return get_all_reports_service(db)
