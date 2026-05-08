from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import List, Optional
import models
import schemas
from database import get_db
from ml_models import PollutionPredictionModel, CorrelationAnalyzer, AnomalyDetector
import uuid

router = APIRouter(prefix="/api/analytics", tags=["analytics"])

prediction_model = PollutionPredictionModel()
correlation_analyzer = CorrelationAnalyzer()
anomaly_detector = AnomalyDetector()

@router.get("/pollution-trends/{zone_id}")
async def get_pollution_trends(
    zone_id: str,
    days: int = 30,
    db: Session = Depends(get_db)
):
    """Get pollution trends for a zone over time"""
    try:
        start_date = datetime.utcnow() - timedelta(days=days)
        
        measurements = db.query(models.WaterQualityMeasurement)\
            .filter(
                models.WaterQualityMeasurement.zone_id == zone_id,
                models.WaterQualityMeasurement.timestamp >= start_date
            )\
            .order_by(models.WaterQualityMeasurement.timestamp)\
            .all()
        
        if not measurements:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No measurements found"
            )
        
        trend_data = [
            {
                'timestamp': m.timestamp,
                'pollution_level': m.total_suspended_solids,
                'ph': m.ph,
                'dissolved_oxygen': m.dissolved_oxygen,
                'temperature': m.temperature
            }
            for m in measurements
        ]
        
        return {
            'zone_id': zone_id,
            'period_days': days,
            'data_points': len(trend_data),
            'trends': trend_data,
            'statistics': {
                'avg_pollution': sum(t['pollution_level'] for t in trend_data) / len(trend_data),
                'max_pollution': max(t['pollution_level'] for t in trend_data),
                'min_pollution': min(t['pollution_level'] for t in trend_data)
            }
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/correlations/{zone_id}")
async def get_correlations(
    zone_id: str,
    db: Session = Depends(get_db)
):
    """Analyze correlations between environmental factors"""
    try:
        measurements = db.query(models.WaterQualityMeasurement)\
            .filter(models.WaterQualityMeasurement.zone_id == zone_id)\
            .order_by(models.WaterQualityMeasurement.timestamp.desc())\
            .limit(100)\
            .all()
        
        if not measurements:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="No measurements found"
            )
        
        measurement_dicts = [
            {
                'pollution_level': m.total_suspended_solids,
                'rainfall': m.rainfall or 0,
                'temperature': m.temperature,
                'sewage_activity': m.sewage_overflow or 0,
                'industrial_discharge': 0,  # Placeholder
                'ph': m.ph,
                'dissolved_oxygen': m.dissolved_oxygen
            }
            for m in measurements
        ]
        
        correlations = correlation_analyzer.analyze(measurement_dicts)
        
        return {
            'zone_id': zone_id,
            'correlations': correlations,
            'timestamp': datetime.utcnow()
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/anomalies/{zone_id}")
async def get_anomalies(
    zone_id: str,
    db: Session = Depends(get_db)
):
    """Detect anomalies in environmental data"""
    try:
        measurements = db.query(models.WaterQualityMeasurement)\
            .filter(models.WaterQualityMeasurement.zone_id == zone_id)\
            .order_by(models.WaterQualityMeasurement.timestamp.desc())\
            .limit(30)\
            .all()
        
        measurement_dicts = [
            {
                'pollution_level': m.total_suspended_solids,
                'ph': m.ph,
                'dissolved_oxygen': m.dissolved_oxygen,
                'temperature': m.temperature
            }
            for m in measurements
        ]
        
        anomalies = anomaly_detector.detect_anomalies(measurement_dicts)
        
        return {
            'zone_id': zone_id,
            'anomalies_detected': len(anomalies),
            'anomalies': anomalies,
            'timestamp': datetime.utcnow()
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/seasonal-analysis/{zone_id}")
async def get_seasonal_analysis(
    zone_id: str,
    db: Session = Depends(get_db)
):
    """Analyze seasonal patterns in environmental data"""
    try:
        # Get last 12 months of data
        measurements = db.query(models.WaterQualityMeasurement)\
            .filter(
                models.WaterQualityMeasurement.zone_id == zone_id,
                models.WaterQualityMeasurement.timestamp >= datetime.utcnow() - timedelta(days=365)
            )\
            .all()
        
        # Group by month
        monthly_data = {}
        for m in measurements:
            month_key = m.timestamp.strftime('%Y-%m')
            if month_key not in monthly_data:
                monthly_data[month_key] = []
            monthly_data[month_key].append(m.total_suspended_solids)
        
        seasonal_stats = {
            month: {
                'avg': sum(vals) / len(vals),
                'max': max(vals),
                'min': min(vals),
                'data_points': len(vals)
            }
            for month, vals in monthly_data.items()
        }
        
        return {
            'zone_id': zone_id,
            'seasonal_statistics': seasonal_stats,
            'timestamp': datetime.utcnow()
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/historical-data/{zone_id}")
async def get_historical_data(
    zone_id: str,
    start_date: Optional[str] = None,
    end_date: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get historical environmental data for a zone"""
    try:
        query = db.query(models.WaterQualityMeasurement)\
            .filter(models.WaterQualityMeasurement.zone_id == zone_id)
        
        if start_date:
            query = query.filter(models.WaterQualityMeasurement.timestamp >= datetime.fromisoformat(start_date))
        if end_date:
            query = query.filter(models.WaterQualityMeasurement.timestamp <= datetime.fromisoformat(end_date))
        
        measurements = query.order_by(models.WaterQualityMeasurement.timestamp).all()
        
        return {
            'zone_id': zone_id,
            'data_points': len(measurements),
            'data': [schemas.WaterQualityResponse.from_orm(m) for m in measurements]
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
