from fastapi import Depends, HTTPException
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from app.database.connection import get_db
from app.models import ( Category, Metric, MetricValue, Report, ReportYear )
from app.schemas.report_schemas import ReportCreate
from app.utils.ensure_create_table import check_and_create_tables

# cSpell:ignore jsonable_encoder
from fastapi.encoders import jsonable_encoder

def create_report_service(
    data: ReportCreate,
    db: Session = Depends(get_db)
):
    try:
        # 1. Check and create missing tables
        check_and_create_tables()

        # 2. Create or get report
        report = (
            db.query(Report)
            .filter(Report.title == data.title)
            .first()
        )

        if report is None:
            report = Report(
                title=data.title,
                description=data.description,
                is_active=data.is_active
            )
            db.add(report)
            db.flush()

        # 3. Get existing report years
        existing_years = {
            item.year: item
            for item in report.years
        }

        # 4. Process years
        for year_data in data.years:

            report_year = existing_years.get(year_data.year)

            if report_year is None:
                report_year = ReportYear(
                    report_id=report.id,
                    year=year_data.year
                )
                db.add(report_year)
                db.flush()

                existing_years[year_data.year] = report_year

            # 5. Process categories
            for category_data in year_data.categories:

                category = (
                    db.query(Category)
                    .filter(
                        Category.code == category_data.category_id
                    )
                    .first()
                )

                if category is None:
                    category = Category(
                        code=category_data.category_id,
                        title=category_data.title
                    )
                    db.add(category)
                    db.flush()

                # 6. Process metrics
                for metric_data in category_data.metrics:

                    metric = (
                        db.query(Metric)
                        .filter(
                            Metric.code == metric_data.metric_id
                        )
                        .first()
                    )

                    if metric is None:
                        metric = Metric(
                            code=metric_data.metric_id,
                            title=metric_data.title,
                            category_id=category.id
                        )
                        db.add(metric)
                        db.flush()

                    # 7. Insert quarterly values
                    quarters = {
                        1: metric_data.quarters.q1,
                        2: metric_data.quarters.q2,
                        3: metric_data.quarters.q3,
                        4: metric_data.quarters.q4
                    }

                    # 7. Insert or update quarterly values

                    existing_value = (
                        db.query(MetricValue)
                        .filter(
                            MetricValue.report_year_id == report_year.id,
                            MetricValue.metric_id == metric.id
                        )
                        .first()
                    )

                    if existing_value is None:

                        value = MetricValue(
                            report_year_id=report_year.id,
                            metric_id=metric.id,
                            q1=metric_data.quarters.q1,
                            q2=metric_data.quarters.q2,
                            q3=metric_data.quarters.q3,
                            q4=metric_data.quarters.q4
                        )

                        db.add(value)

                    else:

                        existing_value.q1 = metric_data.quarters.q1
                        existing_value.q2 = metric_data.quarters.q2
                        existing_value.q3 = metric_data.quarters.q3
                        existing_value.q4 = metric_data.quarters.q4

        # 8. Commit
        db.commit()
        db.refresh(report)

        # 9. Return database object
        return report

    except IntegrityError as e:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail=str(e.orig)
        )

    except Exception as exc:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )


def get_all_reports_service(db: Session = Depends(get_db)):

    try:
        check_and_create_tables()

        reports = db.query(Report).all()

        result = {}

        for report in reports:
            
            

            for report_year in report.years:

                year = str(report_year.year)

                if year not in result:
                    result[year] = []

                categories = {
                    category["id"]: category
                    for category in result[year]
                }

                for item in report_year.values:

                    metric = item.metric
                    category = metric.category

                    category_id = category.code
                    metric_id = metric.code

                    # Create category if missing
                    if category_id not in categories:

                        new_category = {
                            "id": category_id,
                            "category_id": category.id,
                            "report_id": report.id,
                            "title": category.title,
                            "childrens": []
                        }

                        result[year].append(new_category)
                        categories[category_id] = new_category

                    current_category = categories[category_id]

                    # Existing metrics
                    metrics = {
                        child["id"]: child
                        for child in current_category["childrens"]
                    }

                    metric_values = [
                        float(item.q1 or 0),
                        float(item.q2 or 0),
                        float(item.q3 or 0),
                        float(item.q4 or 0)
                    ]
                   
                    if metric_id not in metrics:

                        current_category["childrens"].append({
                            "id": metric_id,
                            "metric_id": metric.id,
                            "title": metric.title,
                            "values": metric_values
                        })

                    else:

                        metrics[metric_id]["values"] = metric_values
                        

        return {
            "data": result
        }

    except IntegrityError as exc:
        db.rollback()
        raise HTTPException(
            status_code=409,
            detail="Database integrity error"
        )

    except SQLAlchemyError as exc:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail="Database query error"
        )

    except HTTPException:
        raise

    except Exception as exc:
        db.rollback()
        raise HTTPException(
            status_code=500,
            detail=str(exc)
        )