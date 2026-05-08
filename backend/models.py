from sqlalchemy import Column, String, Float, DateTime, Integer, JSON, ForeignKey, Boolean, Enum
from sqlalchemy.orm import relationship
from database import Base
from datetime import datetime
import enum

class User(Base):
    __tablename__ = "users"
    
    id = Column(String, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    full_name = Column(String)
    hashed_password = Column(String)
    role = Column(String, default="viewer")  # admin, analyst, viewer
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
class LakeZone(Base):
    __tablename__ = "lake_zones"
    
    id = Column(String, primary_key=True, index=True)
    name = Column(String, index=True)
    latitude = Column(Float)
    longitude = Column(Float)
    area = Column(Float)
    radius = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    measurements = relationship("WaterQualityMeasurement", back_populates="zone")
    predictions = relationship("Prediction", back_populates="zone")
    alerts = relationship("Alert", back_populates="zone")

class WaterQualityMeasurement(Base):
    __tablename__ = "water_quality_measurements"
    
    id = Column(String, primary_key=True, index=True)
    zone_id = Column(String, ForeignKey("lake_zones.id"))
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    # Water Quality Metrics
    ph = Column(Float)
    dissolved_oxygen = Column(Float)
    turbidity = Column(Float)
    temperature = Column(Float)
    conductivity = Column(Float)
    salinity = Column(Float)
    total_suspended_solids = Column(Float)
    
    # Pollutants
    nitrogen = Column(Float, nullable=True)
    phosphorus = Column(Float, nullable=True)
    heavy_metals = Column(Float, nullable=True)
    
    # Environmental
    rainfall = Column(Float, nullable=True)
    runoff = Column(Float, nullable=True)
    sewage_overflow = Column(Float, nullable=True)
    
    zone = relationship("LakeZone", back_populates="measurements")

class EnvironmentalData(Base):
    __tablename__ = "environmental_data"
    
    id = Column(String, primary_key=True, index=True)
    zone_id = Column(String, ForeignKey("lake_zones.id"), nullable=True)
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    rainfall = Column(Float)
    drainage_flow = Column(Float)
    sewage_activity = Column(Float)
    industrial_discharge = Column(Float)
    population_density = Column(Float)
    land_use_index = Column(Float)
    vegetation_index = Column(Float)
    
    metadata = Column(JSON)

class Prediction(Base):
    __tablename__ = "predictions"
    
    id = Column(String, primary_key=True, index=True)
    zone_id = Column(String, ForeignKey("lake_zones.id"))
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    forecast_date = Column(DateTime, index=True)
    
    predicted_pollution = Column(Float)
    predicted_ph = Column(Float)
    predicted_dissolved_oxygen = Column(Float)
    confidence_score = Column(Float)
    risk_level = Column(String)  # low, medium, high, critical
    
    recommendations = Column(JSON)
    model_version = Column(String)
    
    zone = relationship("LakeZone", back_populates="predictions")

class Alert(Base):
    __tablename__ = "alerts"
    
    id = Column(String, primary_key=True, index=True)
    zone_id = Column(String, ForeignKey("lake_zones.id"))
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    alert_type = Column(String)  # critical, warning, info
    
    title = Column(String)
    message = Column(String)
    metric = Column(String)  # which metric triggered the alert
    threshold_value = Column(Float)
    actual_value = Column(Float)
    
    is_acknowledged = Column(Boolean, default=False)
    acknowledged_at = Column(DateTime, nullable=True)
    
    metadata = Column(JSON)
    
    zone = relationship("LakeZone", back_populates="alerts")

class HealthScore(Base):
    __tablename__ = "health_scores"
    
    id = Column(String, primary_key=True, index=True)
    zone_id = Column(String, ForeignKey("lake_zones.id"))
    timestamp = Column(DateTime, default=datetime.utcnow, index=True)
    
    overall_score = Column(Float)
    water_quality_score = Column(Float)
    pollution_score = Column(Float)
    biodiversity_score = Column(Float)
    trend = Column(String)  # improving, stable, degrading
    
    metadata = Column(JSON)

class UserPreference(Base):
    __tablename__ = "user_preferences"
    
    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    
    theme = Column(String, default="dark")
    notifications_enabled = Column(Boolean, default=True)
    unit_system = Column(String, default="metric")
    favorite_zones = Column(JSON)
    
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
