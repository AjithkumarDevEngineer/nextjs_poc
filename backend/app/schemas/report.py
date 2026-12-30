
from datetime import datetime
from decimal import Decimal
from typing import List, Optional

from pydantic import (
    BaseModel,
    ConfigDict,
    Field,
    model_validator
)


# =====================================
# Base Schema
# =====================================

class ORMBaseSchema(BaseModel):
    model_config = ConfigDict(from_attributes=True)


# =====================================
# Request POST Schemas for Create Reports
# =====================================
class MetricValueQuarters(BaseModel):
    q1: int = Field(default=0)
    q2: int = Field(default=0)
    q3: int = Field(default=0)
    q4: int = Field(default=0)
# Metric
class MetricCreate(BaseModel):
    metric_id: str = Field(min_length=1, max_length=50)
    title: str = Field(min_length=1, max_length=255)
    quarters: MetricValueQuarters

# Category
class CategoryCreate(BaseModel):
    category_id: str = Field(min_length=1, max_length=50)
    title: str = Field(min_length=1, max_length=255)
    metrics: list[MetricCreate]=Field(default_factory=list)

# Report Year
class ReportYearCreate(BaseModel):
    year: int = Field(ge=1900, le=9999, default=2026)
    categories: list[CategoryCreate] = Field(default_factory=list)

##### Report Create schemas #####
class ReportCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    description: Optional[str] = None
    is_active: bool = True
    years: list[ReportYearCreate] = Field(default_factory=list)

    @model_validator(mode="after")
    def validate_unique_years(self):
        years = [item.year for item in self.years]

        if len(years) != len(set(years)):
            raise ValueError("Duplicate years are not allowed")

        return self

# =====================================
# Response POST Schemas for Create Reports
# =====================================

# Metric Response
class MetricResponse(ORMBaseSchema):
    id: int
    code: str
    title: str
    values: list[float] = Field(default_factory=list)


# Category Response
class CategoryResponse(ORMBaseSchema):
    id: int
    code: str
    title: str
    childrens: list[MetricResponse] = Field(
        default_factory=list
    )


# Report Year Response
class ReportYearResponse(ORMBaseSchema):
    id: int
    year: int
    categories: list[CategoryResponse] = Field(
        default_factory=list
    )


# Report Response
class ReportResponse(ORMBaseSchema):
    id: int
    title: str
    description: Optional[str] = None
    is_active: bool
    created_at: datetime
    updated_at: Optional[datetime] = None
    years: list[ReportYearResponse] = Field(
        default_factory=list
    )

# =====================================
# Response GET Schemas for Reports
# =====================================

class MetricGet(BaseModel):
    id: str
    title: str
    metric_id:int
    values: list[float]


class CategoryGet(BaseModel):
    id: str
    title: str
    category_id: int    
    report_id: int
    childrens: list[MetricGet]


class ReportResponseGet(BaseModel):
    data: dict[str, list[CategoryGet]]



# =====================================
# Request PUT Schemas for Report quarter(metric) values
# =====================================


class MetricValueQuarters(BaseModel):
    q1: float
    q2: float
    q3: float
    q4: float


class MetricValueUpdate(BaseModel):
    update_id: int  # MetricValue.id
    # report_id: int
    category_id: int
    metric_id: int
    values: MetricValueQuarters

    model_config = ConfigDict(from_attributes=True)