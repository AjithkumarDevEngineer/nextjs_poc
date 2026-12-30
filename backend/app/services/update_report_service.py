from fastapi import Depends, HTTPException
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models.report import MetricValue
from app.schemas.report_schemas import MetricValueUpdate

def update_metric_value_service(
    data: MetricValueUpdate,
    db: Session
):
    try:
        # 1. Find existing metric value
        existing_value = (
            db.query(MetricValue)
            .filter(
                MetricValue.id == data.update_id,
                MetricValue.report_id == data.report_id,
                MetricValue.category_id == data.category_id,
                MetricValue.metric_id == data.metric_id
            )
            .first()
        )

        if existing_value is None:
            raise HTTPException(
                status_code=404,
                detail="Metric value not found"
            )

        # 2. Save previous values in update history
        history = MetricValueUpdate(
            metric_value_id=existing_value.id,
            report_id=existing_value.report_id,
            category_id=existing_value.category_id,
            metric_id=existing_value.metric_id,
            q1=existing_value.q1,
            q2=existing_value.q2,
            q3=existing_value.q3,
            q4=existing_value.q4
        )

        db.add(history)

        # 3. Update existing quarterly values
        existing_value.q1 = data.values.q1
        existing_value.q2 = data.values.q2
        existing_value.q3 = data.values.q3
        existing_value.q4 = data.values.q4

        # 4. Commit both operations
        db.commit()

        db.refresh(existing_value)
        db.refresh(history)

        return {
            "message": "Metric values updated successfully",
            "data": existing_value,
            "history": history
        }

    except HTTPException:
        raise

    except Exception as exc:
        db.rollback()

        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )