from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import Optional
import models
from database import get_db

router = APIRouter(prefix="/api/gis", tags=["gis"])

@router.get("/heatmap")
async def get_heatmap(
    zone_id: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get pollution heatmap GeoJSON data"""
    try:
        zones = db.query(models.LakeZone).all()
        if zone_id:
            zones = [z for z in zones if z.id == zone_id]
        
        features = []
        for zone in zones:
            latest_measurement = db.query(models.WaterQualityMeasurement)\
                .filter(models.WaterQualityMeasurement.zone_id == zone.id)\
                .order_by(models.WaterQualityMeasurement.timestamp.desc())\
                .first()
            
            pollution_level = latest_measurement.total_suspended_solids if latest_measurement else 0
            
            feature = {
                "type": "Feature",
                "geometry": {
                    "type": "Point",
                    "coordinates": [zone.longitude, zone.latitude]
                },
                "properties": {
                    "id": zone.id,
                    "name": zone.name,
                    "pollution_level": pollution_level,
                    "intensity": min(pollution_level / 100, 1.0),
                    "color": get_heatmap_color(pollution_level)
                }
            }
            features.append(feature)
        
        return {
            "type": "FeatureCollection",
            "features": features
        }
    
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=str(e)
        )

@router.get("/drainage-network")
async def get_drainage_network():
    """Get drainage network GeoJSON"""
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "LineString",
                    "coordinates": [[0, 0], [1, 1], [2, 0]]
                },
                "properties": {
                    "type": "drainage",
                    "capacity": "high"
                }
            }
        ]
    }

@router.get("/sewage-network")
async def get_sewage_network():
    """Get sewage network GeoJSON"""
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "LineString",
                    "coordinates": [[0.5, 0.5], [1.5, 1.5], [2.5, 0.5]]
                },
                "properties": {
                    "type": "sewage",
                    "activity": "high"
                }
            }
        ]
    }

@router.get("/land-use")
async def get_land_use():
    """Get land use data"""
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "Polygon",
                    "coordinates": [[[0, 0], [2, 0], [2, 2], [0, 2], [0, 0]]]
                },
                "properties": {
                    "type": "urban",
                    "density": "high"
                }
            }
        ]
    }

@router.get("/rainfall")
async def get_rainfall(date: Optional[str] = None):
    """Get rainfall overlay data"""
    return {
        "type": "FeatureCollection",
        "features": [
            {
                "type": "Feature",
                "geometry": {
                    "type": "Point",
                    "coordinates": [1, 1]
                },
                "properties": {
                    "rainfall_mm": 15.5,
                    "intensity": 0.6
                }
            }
        ]
    }

def get_heatmap_color(pollution_level: float) -> str:
    """Determine color based on pollution level"""
    if pollution_level >= 80:
        return "#ef4444"  # Red - Critical
    elif pollution_level >= 60:
        return "#f97316"  # Orange - High
    elif pollution_level >= 40:
        return "#eab308"  # Yellow - Medium
    elif pollution_level >= 20:
        return "#84cc16"  # Lime - Low
    else:
        return "#10b981"  # Green - Optimal
