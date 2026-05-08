from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import JSONResponse
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List
import models
import schemas
from database import get_db
from ml_models import PollutionPredictionModel, CorrelationAnalyzer, HealthScoreCalculator
import uuid

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])

# Initialize ML models
prediction_model = PollutionPredictionModel()
health_calculator = HealthScoreCalculator()

@router.get("/", response_model=schemas.DashboardResponse)
async def get_dashboard_data(db: Session = Depends(get_db)):
    """Get comprehensive dashboard data"""
    try:
        # Get all zones
        zones = db.query(models.LakeZone).all()
        zones_response = [schemas.LakeZoneResponse.from_orm(zone) for zone in zones]
        
        # Get latest metrics
        latest_measurements = []
        for zone in zones:
            measurement = db.query(models.WaterQualityMeasurement)\
                .filter(models.WaterQualityMeasurement.zone_id == zone.id)\
                .order_by(models.WaterQualityMeasurement.timestamp.desc())\
                .first()
            if measurement:
                latest_measurements.append(measurement)
        
        # Calculate aggregated metrics
        if latest_measurements:
            avg_pollution = sum(m.total_suspended_solids for m in latest_measurements) / len(latest_measurements)
            avg_water_quality = sum(100 - m.total_suspended_solids for m in latest_measurements) / len(latest_measurements)
            avg_rainfall = sum(m.rainfall or 0 for m in latest_measurements) / len(latest_measurements)
        else:
            avg_pollution = 0
            avg_water_quality = 100
            avg_rainfall = 0
        
        metrics = schemas.DashboardMetrics(
            water_quality=avg_water_quality,
            pollution_level=avg_pollution,
            rainfall=avg_rainfall,
            runoff=0,
            sewage_overflow=0,
            industrial_activity=0,
            population_density=0,
            land_use_changes=0
        )
        
        # Get predictions
        predictions = db.query(models.Prediction)\
            .filter(models.Prediction.forecast_date >= datetime.utcnow())\
            .limit(10)\
            .all()
        predictions_response = [schemas.PredictionResponse.from_orm(p) for p in predictions]
        
        # Get alerts
        alerts = db.query(models.Alert)\
            .filter(models.Alert.is_acknowledged == False)\
            .order_by(models.Alert.timestamp.desc())\
            .limit(10)\
            .all()
        alerts_response = [schemas.AlertResponse.from_orm(a) for a in alerts]
        
        # Calculate overall health score
        health_scores = db.query(models.HealthScore)\
            .filter(models.HealthScore.timestamp >= datetime.utcnow() - timedelta(hours=1))\
            .all()
        
        overall_health = sum(h.overall_score for h in health_scores) / len(health_scores) if health_scores else 75
        
        return schemas.DashboardResponse(
            zones=zones_response,
            metrics=metrics,
            predictions=predictions_response,
            alerts=alerts_response,
            health_score=overall_health
        )
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/health-score/{zone_id}")
async def get_zone_health_score(zone_id: str, db: Session = Depends(get_db)):
    """Get health score for a specific zone"""
    try:
        latest_measurement = db.query(models.WaterQualityMeasurement)\
            .filter(models.WaterQualityMeasurement.zone_id == zone_id)\
            .order_by(models.WaterQualityMeasurement.timestamp.desc())\
            .first()
        
        if not latest_measurement:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No measurements found for zone"
            )
        
        measurement_dict = {
            'pollution_level': latest_measurement.total_suspended_solids,
            'ph': latest_measurement.ph,
            'dissolved_oxygen': latest_measurement.dissolved_oxygen
        }
        
        score, components = health_calculator.calculate_score(measurement_dict)
        
        return {
            'zone_id': zone_id,
            'overall_score': score,
            'components': components,
            'timestamp': latest_measurement.timestamp
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.post("/measurements")
async def create_measurement(
    measurement: schemas.WaterQualityCreate,
    db: Session = Depends(get_db)
):
    """Create a new water quality measurement"""
    try:
        db_measurement = models.WaterQualityMeasurement(
            id=str(uuid.uuid4()),
            **measurement.dict()
        )
        db.add(db_measurement)
        db.commit()
        db.refresh(db_measurement)
        
        # Check if alerts should be triggered
        await check_and_create_alerts(measurement.zone_id, measurement, db)
        
        return schemas.WaterQualityResponse.from_orm(db_measurement)
    
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

async def check_and_create_alerts(zone_id: str, measurement: schemas.WaterQualityCreate, db: Session):
    """Check measurement thresholds and create alerts if needed"""
    alerts_to_create = []
    
    # Define thresholds
    if measurement.ph < 6.5 or measurement.ph > 8.5:
        alerts_to_create.append({
            'alert_type': 'warning',
            'title': 'pH Level Out of Range',
            'message': f'pH level is {measurement.ph}, recommended range is 6.5-8.5',
            'metric': 'ph',
            'threshold_value': 7.0,
            'actual_value': measurement.ph
        })
    
    if measurement.dissolved_oxygen < 5:
        alerts_to_create.append({
            'alert_type': 'critical',
            'title': 'Low Dissolved Oxygen',
            'message': f'Dissolved oxygen level is {measurement.dissolved_oxygen}, below safe threshold',
            'metric': 'dissolved_oxygen',
            'threshold_value': 5.0,
            'actual_value': measurement.dissolved_oxygen
        })
    
    if measurement.total_suspended_solids > 50:
        alerts_to_create.append({
            'alert_type': 'warning',
            'title': 'High Turbidity',
            'message': f'Turbidity is {measurement.total_suspended_solids}, indicating pollution',
            'metric': 'turbidity',
            'threshold_value': 50.0,
            'actual_value': measurement.total_suspended_solids
        })
    
    # Create alerts in database
    for alert_data in alerts_to_create:
        db_alert = models.Alert(
            id=str(uuid.uuid4()),
            zone_id=zone_id,
            **alert_data
        )
        db.add(db_alert)
    
    db.commit()
