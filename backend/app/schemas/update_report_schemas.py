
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
# Request PUT Schemas for Report quarter(metric) values
# =====================================


class QuarterlyValues(BaseModel):
    q1: Optional[float] = None
    q2: Optional[float] = None
    q3: Optional[float] = None
    q4: Optional[float] = None


class MetricValueUpdate(BaseModel):   
    report_id: int
    year: int
    category_id: int
    metric_id: int
    values: QuarterlyValues