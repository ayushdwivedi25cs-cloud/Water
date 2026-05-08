from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List
import models
import schemas
from database import get_db
from ml_models import PollutionPredictionModel
import uuid

router = APIRouter(prefix="/api/predictions", tags=["predictions"])

prediction_model = PollutionPredictionModel()

@router.get("/", response_model=List[schemas.PredictionResponse])
async def get_predictions(
    zone_id: str = None,
    db: Session = Depends(get_db)
):
    """Get predictions for zones"""
    try:
        query = db.query(models.Prediction)\
            .filter(models.Prediction.forecast_date >= datetime.utcnow())
        
        if zone_id:
            query = query.filter(models.Prediction.zone_id == zone_id)
        
        predictions = query.order_by(models.Prediction.forecast_date).limit(30).all()
        
        return [schemas.PredictionResponse.from_orm(p) for p in predictions]
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.post("/predict")
async def create_prediction(
    zone_id: str,
    horizon: int = 7,
    db: Session = Depends(get_db)
):
    """Generate pollution predictions for a zone"""
    try:
        zone = db.query(models.LakeZone).filter(models.LakeZone.id == zone_id).first()
        if not zone:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Zone not found"
            )
        
        # Get latest measurement
        latest_measurement = db.query(models.WaterQualityMeasurement)\
            .filter(models.WaterQualityMeasurement.zone_id == zone_id)\
            .order_by(models.WaterQualityMeasurement.timestamp.desc())\
            .first()
        
        if not latest_measurement:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="No measurement data available for prediction"
            )
        
        # Prepare features for prediction
        features = {
            'rainfall': latest_measurement.rainfall or 0,
            'temperature': latest_measurement.temperature,
            'ph': latest_measurement.ph,
            'dissolved_oxygen': latest_measurement.dissolved_oxygen,
            'sewage_activity': latest_measurement.sewage_overflow or 0,
            'industrial_discharge': 0,
            'population_density': 0
        }
        
        # Generate predictions for next N days
        predictions_data = prediction_model.predict_time_series([features], days=horizon)
        
        # Store predictions in database
        stored_predictions = []
        for pred_data in predictions_data:
            db_prediction = models.Prediction(
                id=str(uuid.uuid4()),
                zone_id=zone_id,
                forecast_date=pred_data['date'],
                predicted_pollution=pred_data['predicted_pollution'],
                predicted_ph=features['ph'],
                predicted_dissolved_oxygen=features['dissolved_oxygen'],
                confidence_score=pred_data['confidence'],
                risk_level=pred_data['risk_level'],
                recommendations=['Monitor closely', 'Check sewage systems', 'Test water quality'],
                model_version='1.0'
            )
            db.add(db_prediction)
            stored_predictions.append(db_prediction)
        
        db.commit()
        
        return {
            'zone_id': zone_id,
            'predictions': [
                {
                    'forecast_date': p.forecast_date,
                    'predicted_pollution': p.predicted_pollution,
                    'confidence': p.confidence_score,
                    'risk_level': p.risk_level
                }
                for p in stored_predictions
            ]
        }
    
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/risk/{zone_id}")
async def get_risk_assessment(
    zone_id: str,
    db: Session = Depends(get_db)
):
    """Get risk assessment for a zone"""
    try:
        # Get latest prediction
        latest_prediction = db.query(models.Prediction)\
            .filter(models.Prediction.zone_id == zone_id)\
            .order_by(models.Prediction.forecast_date.desc())\
            .first()
        
        # Get active alerts
        active_alerts = db.query(models.Alert)\
            .filter(
                models.Alert.zone_id == zone_id,
                models.Alert.is_acknowledged == False
            )\
            .count()
        
        # Get health score
        health_score = db.query(models.HealthScore)\
            .filter(models.HealthScore.zone_id == zone_id)\
            .order_by(models.HealthScore.timestamp.desc())\
            .first()
        
        risk_level = 'low'
        if latest_prediction:
            risk_level = latest_prediction.risk_level
        
        if active_alerts > 2:
            risk_level = 'high'
        
        if active_alerts > 5:
            risk_level = 'critical'
        
        return {
            'zone_id': zone_id,
            'risk_level': risk_level,
            'prediction': {
                'predicted_pollution': latest_prediction.predicted_pollution if latest_prediction else None,
                'confidence': latest_prediction.confidence_score if latest_prediction else None,
            } if latest_prediction else None,
            'active_alerts': active_alerts,
            'health_score': health_score.overall_score if health_score else None,
            'recommendations': [
                'Increase water quality monitoring',
                'Review sewage system maintenance',
                'Check rainfall and runoff patterns'
            ]
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
