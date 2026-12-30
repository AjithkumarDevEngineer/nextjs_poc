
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