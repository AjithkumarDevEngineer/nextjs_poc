from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models import ( Report, ReportYear, Category, Metric, MetricValue, UpdateReportHistory )
from app.schemas import ( MetricValueUpdate )
from sqlalchemy import inspect


def update_metric_history_service(
    data: MetricValueUpdate,
    db: Session
):
    try:

        # 1. Create history table only if not exists
        inspector = inspect(db.bind)

        if not inspector.has_table("update_report_history"):
            UpdateReportHistory.__table__.create(
                bind=db.bind,
                checkfirst=True
            )

        # 2. Find report
        report = (
            db.query(Report)
            .filter(Report.id == data.report_id)
            .first()
        )

        if not report:
            raise HTTPException(
                status_code=404,
                detail="Report not found"
            )

        # 3. Find report year
        report_year = (
            db.query(ReportYear)
            .filter(
                ReportYear.report_id == data.report_id,
                ReportYear.year == data.year
            )
            .first()
        )

        if not report_year:
            raise HTTPException(
                status_code=404,
                detail="Report year not found"
            )

        # 4. Find existing metric
        metric = (
            db.query(Metric)
            .filter(Metric.id == data.metric_id)
            .first()
        )

        if not metric:
            raise HTTPException(
                status_code=404,
                detail="Metric not found"
            )

        # 6. Find existing metric value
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
                detail="Metric value not found"
            )

        # 7. Create history with OLD values
        history = UpdateReportHistory(
            year=report_year.year,
            category_id=metric.category_id,
            category_title=metric.category_title,
            report_year_id=report_year.id,
            metric_id=metric.id,
            metric_title=metric.title,

            q1=existing_value.q1,
            q2=existing_value.q2,
            q3=existing_value.q3,
            q4=existing_value.q4
        )

        db.add(history)

        # 8. Update ONLY quarterly values
        existing_value.q1 = data.values.q1
        existing_value.q2 = data.values.q2
        existing_value.q3 = data.values.q3
        existing_value.q4 = data.values.q4

        # 9. Commit both operations
        db.commit()

        db.refresh(existing_value)
        db.refresh(history)

        return {
            "message": "Metric updated and history tracked successfully",
            "updated_data": existing_value,
            "history": history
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