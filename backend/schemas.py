from pydantic import BaseModel, EmailStr
from typing import Optional, List, Dict, Any
from datetime import datetime

# User Schemas
class UserCreate(BaseModel):
    email: EmailStr
    full_name: str
    password: str
    role: str = "viewer"

class UserResponse(BaseModel):
    id: str
    email: str
    full_name: str
    role: str
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True

# Lake Zone Schemas
class LakeZoneCreate(BaseModel):
    name: str
    latitude: float
    longitude: float
    area: float
    radius: float

class LakeZoneResponse(BaseModel):
    id: str
    name: str
    latitude: float
    longitude: float
    area: float
    radius: float
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# Water Quality Measurement Schemas
class WaterQualityCreate(BaseModel):
    zone_id: str
    ph: float
    dissolved_oxygen: float
    turbidity: float
    temperature: float
    conductivity: float
    salinity: float
    total_suspended_solids: float
    nitrogen: Optional[float] = None
    phosphorus: Optional[float] = None
    heavy_metals: Optional[float] = None
    rainfall: Optional[float] = None
    runoff: Optional[float] = None
    sewage_overflow: Optional[float] = None

class WaterQualityResponse(BaseModel):
    id: str
    zone_id: str
    timestamp: datetime
    ph: float
    dissolved_oxygen: float
    turbidity: float
    temperature: float
    conductivity: float
    salinity: float
    total_suspended_solids: float

    class Config:
        from_attributes = True

# Prediction Schemas
class PredictionCreate(BaseModel):
    zone_id: str
    forecast_date: datetime
    predicted_pollution: float
    predicted_ph: float
    predicted_dissolved_oxygen: float
    confidence_score: float
    risk_level: str
    recommendations: List[str]

class PredictionResponse(BaseModel):
    id: str
    zone_id: str
    timestamp: datetime
    forecast_date: datetime
    predicted_pollution: float
    confidence_score: float
    risk_level: str
    recommendations: List[str]

    class Config:
        from_attributes = True

# Alert Schemas
class AlertCreate(BaseModel):
    zone_id: str
    alert_type: str
    title: str
    message: str
    metric: str
    threshold_value: float
    actual_value: float
    metadata: Optional[Dict[str, Any]] = None

class AlertResponse(BaseModel):
    id: str
    zone_id: str
    timestamp: datetime
    alert_type: str
    title: str
    message: str
    is_acknowledged: bool

    class Config:
        from_attributes = True

# Health Score Schemas
class HealthScoreResponse(BaseModel):
    id: str
    zone_id: str
    timestamp: datetime
    overall_score: float
    water_quality_score: float
    pollution_score: float
    trend: str

    class Config:
        from_attributes = True

# Dashboard Schemas
class DashboardMetrics(BaseModel):
    water_quality: float
    pollution_level: float
    rainfall: float
    runoff: float
    sewage_overflow: float
    industrial_activity: float
    population_density: float
    land_use_changes: float

class DashboardResponse(BaseModel):
    zones: List[LakeZoneResponse]
    metrics: DashboardMetrics
    predictions: List[PredictionResponse]
    alerts: List[AlertResponse]
    health_score: float

# Environmental Insights
class EnvironmentalInsight(BaseModel):
    zone_id: str
    timestamp: datetime
    insight_type: str
    message: str
    severity: str
    data_points: Dict[str, Any]

class RecommendationResponse(BaseModel):
    zone_id: str
    recommendations: List[str]
    priority: str
    estimated_impact: str
