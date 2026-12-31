
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models import (
    ReportYear,
    Metric,
    MetricValue,
    UpdateReportHistory
)
from app.schemas import ( MetricValueUpdate )
from sqlalchemy import inspect



def update_metric_history_service(
    data: list[MetricValueUpdate],
    db: Session
):
    try:
        # 1. Create history table only if it does not exist
        inspector = inspect(db.bind)

        if not inspector.has_table("update_report_history"):
            UpdateReportHistory.__table__.create(
                bind=db.bind,
                checkfirst=True
            )

        updated_data = []
        history_data = []

        # 2. Process multiple metrics
        for item in data:

            # 3. Find report year
            report_year = (
                db.query(ReportYear)
                .filter(
                    ReportYear.report_id == item.report_id,
                    ReportYear.year == item.year
                )
                .first()
            )

            if not report_year:
                raise HTTPException(
                    status_code=404,
                    detail=f"Report year {item.year} not found"
                )

            # 4. Find metric
            metric = (
                db.query(Metric)
                .filter(Metric.id == item.metric_id)
                .first()
            )

            if not metric:
                raise HTTPException(
                    status_code=404,
                    detail=f"Metric {item.metric_id} not found"
                )

            # 5. Find existing metric value
            existing_value = (
                db.query(MetricValue)
                .filter(
                    MetricValue.report_year_id == report_year.id,
                    MetricValue.metric_id == metric.id
                )
                .first()
            )

            if not existing_value:
                raise HTTPException(
                    status_code=404,
                    detail=f"Metric value not found for metric {metric.id}"
                )

            # 6. Save OLD values in history
            history = UpdateReportHistory(
                year=report_year.year,
                category_id=metric.category_id,
                report_year_id=report_year.id,
                metric_id=metric.id,

                q1=existing_value.q1,
                q2=existing_value.q2,
                q3=existing_value.q3,
                q4=existing_value.q4
            )

            db.add(history)

            # 7. Update NEW quarterly values
            existing_value.q1 = item.values.q1
            existing_value.q2 = item.values.q2
            existing_value.q3 = item.values.q3
            existing_value.q4 = item.values.q4

            # 8. Prepare updated response
            updated_data.append({
                "metric_id": metric.id,
                "year": report_year.year,
                "values": {
                    "q1": existing_value.q1,
                    "q2": existing_value.q2,
                    "q3": existing_value.q3,
                    "q4": existing_value.q4
                }
            })

            # 9. Prepare history response
            history_data.append({
                "metric_id": metric.id,
                "year": report_year.year,
                "old_values": {
                    "q1": history.q1,
                    "q2": history.q2,
                    "q3": history.q3,
                    "q4": history.q4
                }
            })

        # 10. Commit all updates and history together
        db.commit()

        return {
            "message": "Metrics updated and history tracked successfully",
            "updated_data": updated_data,
            "history": history_data
        }

    except HTTPException:
        db.rollback()
        raise

    except Exception as exc:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )
