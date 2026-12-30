from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.schemas.report import ReportCreate, ReportResponse, MetricValueUpdate
from app.schemas.report import ReportResponseGet
from app.services.report_service import create_report_service, get_all_reports_service
from app.services.update_report_service import update_metric_value_service


router = APIRouter(
    prefix="/reports",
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
