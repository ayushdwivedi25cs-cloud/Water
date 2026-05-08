from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List
import models
import schemas
from database import get_db
import uuid

router = APIRouter(prefix="/api/zones", tags=["zones"])

@router.get("/", response_model=List[schemas.LakeZoneResponse])
async def get_zones(db: Session = Depends(get_db)):
    """Get all lake zones"""
    try:
        zones = db.query(models.LakeZone).all()
        return [schemas.LakeZoneResponse.from_orm(z) for z in zones]
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/{zone_id}", response_model=schemas.LakeZoneResponse)
async def get_zone(zone_id: str, db: Session = Depends(get_db)):
    """Get a specific zone"""
    try:
        zone = db.query(models.LakeZone).filter(models.LakeZone.id == zone_id).first()
        
        if not zone:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Zone not found"
            )
        
        return schemas.LakeZoneResponse.from_orm(zone)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.post("/", response_model=schemas.LakeZoneResponse)
async def create_zone(
    zone: schemas.LakeZoneCreate,
    db: Session = Depends(get_db)
):
    """Create a new lake zone"""
    try:
        db_zone = models.LakeZone(
            id=str(uuid.uuid4()),
            **zone.dict()
        )
        db.add(db_zone)
        db.commit()
        db.refresh(db_zone)
        
        return schemas.LakeZoneResponse.from_orm(db_zone)
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )
