from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from datetime import datetime
from typing import List
import models
import schemas
from database import get_db
import uuid

router = APIRouter(prefix="/api/alerts", tags=["alerts"])

@router.get("/", response_model=List[schemas.AlertResponse])
async def get_alerts(
    zone_id: str = None,
    alert_type: str = None,
    include_acknowledged: bool = False,
    db: Session = Depends(get_db)
):
    """Get alerts with optional filtering"""
    try:
        query = db.query(models.Alert)
        
        if zone_id:
            query = query.filter(models.Alert.zone_id == zone_id)
        
        if alert_type:
            query = query.filter(models.Alert.alert_type == alert_type)
        
        if not include_acknowledged:
            query = query.filter(models.Alert.is_acknowledged == False)
        
        alerts = query.order_by(models.Alert.timestamp.desc()).limit(50).all()
        
        return [schemas.AlertResponse.from_orm(a) for a in alerts]
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.post("/", response_model=schemas.AlertResponse)
async def create_alert(
    alert: schemas.AlertCreate,
    db: Session = Depends(get_db)
):
    """Create a new alert"""
    try:
        db_alert = models.Alert(
            id=str(uuid.uuid4()),
            **alert.dict()
        )
        db.add(db_alert)
        db.commit()
        db.refresh(db_alert)
        
        return schemas.AlertResponse.from_orm(db_alert)
    
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.post("/{alert_id}/acknowledge")
async def acknowledge_alert(
    alert_id: str,
    db: Session = Depends(get_db)
):
    """Acknowledge an alert"""
    try:
        alert = db.query(models.Alert).filter(models.Alert.id == alert_id).first()
        
        if not alert:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Alert not found"
            )
        
        alert.is_acknowledged = True
        alert.acknowledged_at = datetime.utcnow()
        db.commit()
        
        return {"message": "Alert acknowledged"}
    
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/statistics")
async def get_alert_statistics(db: Session = Depends(get_db)):
    """Get alert statistics"""
    try:
        total_alerts = db.query(models.Alert).count()
        critical_alerts = db.query(models.Alert)\
            .filter(models.Alert.alert_type == 'critical')\
            .count()
        warning_alerts = db.query(models.Alert)\
            .filter(models.Alert.alert_type == 'warning')\
            .count()
        acknowledged = db.query(models.Alert)\
            .filter(models.Alert.is_acknowledged == True)\
            .count()
        
        return {
            'total_alerts': total_alerts,
            'critical': critical_alerts,
            'warning': warning_alerts,
            'info': total_alerts - critical_alerts - warning_alerts,
            'acknowledged': acknowledged,
            'unacknowledged': total_alerts - acknowledged
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
