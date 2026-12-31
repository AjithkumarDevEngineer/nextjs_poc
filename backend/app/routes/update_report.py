from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.schemas import ( MetricValueUpdate ) 
from app.services.update_report_service import update_metric_history_service


router = APIRouter(
    prefix="/viewprojects/reports",
    tags=["Quarter Update"]
)

@router.put(
    "/metric-values-update",
)
def update_metric_value(
    data: list[MetricValueUpdate],
    db: Session = Depends(get_db)
):
    return update_metric_history_service(data, db)