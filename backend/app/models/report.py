
from sqlalchemy import (
    Column,
    Integer,
    String,
    Text,
    Boolean,
    DateTime,
    Numeric,
    ForeignKey,
    UniqueConstraint,
    CheckConstraint,
    func
)
from sqlalchemy.orm import relationship
from app.database.connection import Base


# =====================================
# Report
# =====================================

class Report(Base):
    __tablename__ = "reports"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=False, unique=True)
    description = Column(Text, nullable=True)
    is_active = Column(Boolean, default=True, nullable=False)

    created_at = Column(DateTime, server_default=func.now())
    updated_at = Column(
        DateTime,
        server_default=func.now(),
        onupdate=func.now()
    )

    years = relationship(
        "ReportYear",
        back_populates="report",
        cascade="all, delete-orphan"
    )

    versions = relationship(
        "ReportVersion",
        back_populates="report",
        cascade="all, delete-orphan"
    )


# =====================================
# Report Version
# =====================================

class ReportVersion(Base):
    __tablename__ = "report_versions"

    __table_args__ = (
        UniqueConstraint(
            "report_id",
            "version_number",
            name="uq_report_version"
        ),
    )

    id = Column(Integer, primary_key=True)
    report_id = Column(
        ForeignKey("reports.id"),
        nullable=False
    )

    version_number = Column(Integer, nullable=False)
    note = Column(Text, nullable=True)
    created_at = Column(DateTime, server_default=func.now())

    report = relationship(
        "Report",
        back_populates="versions"
    )


# =====================================
# Report Year
# =====================================

class ReportYear(Base):
    __tablename__ = "report_years"

    __table_args__ = (
        UniqueConstraint(
            "report_id",
            "year",
            name="uq_report_year"
        ),
    )

    id = Column(Integer, primary_key=True)

    report_id = Column(
        ForeignKey("reports.id"),
        nullable=False
    )

    year = Column(Integer, nullable=False)

    report = relationship(
        "Report",
        back_populates="years"
    )

    values = relationship(
        "MetricValue",
        back_populates="report_year",
        cascade="all, delete-orphan"
    )


# =====================================
# Category
# =====================================

class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True)

    code = Column(
        String(50),
        unique=True,
        nullable=False
    )

    title = Column(String(255), nullable=False)

    metrics = relationship(
        "Metric",
        back_populates="category"
    )


# =====================================
# Metric
# =====================================

class Metric(Base):
    __tablename__ = "metrics"

    __table_args__ = (
        UniqueConstraint(
            "category_id",
            "code",
            name="uq_category_metric_code"
        ),
    )

    id = Column(Integer, primary_key=True)

    category_id = Column(
        ForeignKey("categories.id"),
        nullable=False
    )

    code = Column(String(50), nullable=False)
    title = Column(String(255), nullable=False)

    category = relationship(
        "Category",
        back_populates="metrics"
    )

    values = relationship(
        "MetricValue",
        back_populates="metric"
    )

# =====================================
# Metric Value
# =====================================

class MetricValue(Base):
    __tablename__ = "metric_values"

    __table_args__ = (
        UniqueConstraint(
            "report_year_id",
            "metric_id",
            name="uq_report_metric"
        ),
    )

    id = Column(Integer, primary_key=True, index=True)

    report_year_id = Column(ForeignKey("report_years.id"), nullable=False)
    metric_id = Column(ForeignKey("metrics.id"), nullable=False)

    # Quarterly database columns
    q1 = Column(Numeric(18, 2), nullable=False, default=0)
    q2 = Column(Numeric(18, 2), nullable=False, default=0)
    q3 = Column(Numeric(18, 2), nullable=False, default=0)
    q4 = Column(Numeric(18, 2), nullable=False, default=0)

    report_year = relationship("ReportYear", back_populates="values")
    metric = relationship("Metric", back_populates="values")