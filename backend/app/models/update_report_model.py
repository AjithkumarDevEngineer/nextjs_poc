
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


class UpdateReportHistory(Base):
    __tablename__ = "update_report_history"
    
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    
    year = Column(Integer, nullable=False)
    
    category_id = Column(Integer, nullable=False)
    # category_title = Column(String, nullable=True)

    report_year_id = Column(Integer, ForeignKey("report_years.id"), nullable=False)
    metric_id = Column(Integer, ForeignKey("metrics.id"), nullable=False)
    
    # metric_title = Column(String, nullable=True)

    # Quarterly database columns
    q1 = Column(Numeric(18, 2), nullable=False, default=0)
    q2 = Column(Numeric(18, 2), nullable=False, default=0)
    q3 = Column(Numeric(18, 2), nullable=False, default=0)
    q4 = Column(Numeric(18, 2), nullable=False, default=0)
    created_at = Column(
        DateTime(timezone=True),
        nullable=False,
        server_default=func.now()
    )

    report_year = relationship("ReportYear")
    metric = relationship("Metric")
    
    


