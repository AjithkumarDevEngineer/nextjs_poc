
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
        inspector = inspect(db.bind)

        if not inspector.has_table("update_report_history"):
            UpdateReportHistory.__table__.create(
                bind=db.bind,
                checkfirst=True
            )

        updated_data = []
        history_data = []

        for item in data:

            # 1. Find report year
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

            # 2. Find metric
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

            # 3. Find existing metric value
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

            # 4. Get only submitted quarterly values
            new_values = item.values.model_dump(
                exclude_unset=True,
                exclude_none=True
            )

            old_values = {}
            changed_values = {}

            # 5. Compare old vs new values
            for quarter, new_value in new_values.items():

                old_value = getattr(existing_value, quarter)

                if old_value != new_value:
                    old_values[quarter] = old_value
                    changed_values[quarter] = new_value

            # Skip unchanged metrics
            if not changed_values:
                continue

            # 6. Save OLD values in history
            history = UpdateReportHistory(
                year=report_year.year,
                category_id=metric.category_id,
                report_year_id=report_year.id,
                metric_id=metric.id,

                q1=old_values.get("q1", 0),
                q2=old_values.get("q2", 0),
                q3=old_values.get("q3", 0),
                q4=old_values.get("q4", 0)
            )

            db.add(history)

            # 7. Update only changed quarters
            for quarter, new_value in changed_values.items():
                setattr(existing_value, quarter, new_value)

            # 8. Prepare updated response
            updated_data.append({
                "metric_id": metric.id,
                "year": report_year.year,
                "values": {
                    "q1": float(existing_value.q1 or 0),
                    "q2": float(existing_value.q2 or 0),
                    "q3": float(existing_value.q3 or 0),
                    "q4": float(existing_value.q4 or 0)
                }
            })

            # 9. Prepare history response
            history_data.append({
                "metric_id": metric.id,
                "year": report_year.year,
                "old_values": {
                    key: float(value or 0)
                    for key, value in old_values.items()
                }
            })

        # 10. Commit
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
