from datetime import datetime
from typing import Optional

from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(prefix="/api/insights", tags=["insights"])


class AskRequest(BaseModel):
    question: str
    context: Optional[str] = None


INSIGHTS = [
    {
        "id": "I-01",
        "zone_id": "Z-03",
        "insight_type": "risk_explanation",
        "severity": "critical",
        "message": "Zone Z-03 is high risk because rainfall runoff and sewage overflow arrive in the same short window, creating a concentrated pollution plume.",
        "data_points": {
            "drivers": ["sewage_overflow", "rainfall_runoff", "low_dissolved_oxygen"],
            "recommended_action": "Inspect overflow gate S-17 and increase aeration around the south inlet.",
        },
    },
    {
        "id": "I-02",
        "zone_id": "Z-02",
        "insight_type": "runoff_pattern",
        "severity": "high",
        "message": "Market Runoff Edge spikes after rain because dense impervious land cover accelerates sediment and waste into stormwater drains.",
        "data_points": {
            "drivers": ["rainfall", "population_density", "solid_waste"],
            "recommended_action": "Clear stormwater grates and deploy temporary silt barriers.",
        },
    },
    {
        "id": "I-03",
        "zone_id": "Z-04",
        "insight_type": "recovery_zone",
        "severity": "low",
        "message": "Wetland Buffer is acting as a recovery zone due to vegetation cover, slower inflow velocity, and higher dissolved oxygen.",
        "data_points": {
            "drivers": ["wetland_coverage", "lower_runoff", "higher_oxygen"],
            "recommended_action": "Protect wetland vegetation and use this zone as a restoration benchmark.",
        },
    },
]


@router.get("/")
async def get_insights(zone_id: Optional[str] = None):
    insights = [item for item in INSIGHTS if item["zone_id"] == zone_id] if zone_id else INSIGHTS
    return {
        "success": True,
        "data": [
            {
                **item,
                "timestamp": datetime.utcnow(),
            }
            for item in insights
        ],
    }


@router.post("/ask")
async def ask_ai(payload: AskRequest):
    question = payload.question.lower()
    zone_id = payload.context or "Z-03"

    if "why" in question or "explain" in question:
        answer = (
            f"{zone_id} is behaving differently because rainfall runoff, sewage overflow, and local land-use pressure "
            "are reinforcing each other before the lake has time to dilute the plume."
        )
    elif "predict" in question or "forecast" in question or "risk" in question:
        answer = (
            f"{zone_id} has elevated 7-day contamination risk. Prioritize sewage inspection, storm-drain clearing, "
            "and higher-frequency water sampling."
        )
    else:
        answer = (
            f"For {zone_id}, the recommended next action is to compare rainfall, sewage overflow, turbidity, and oxygen "
            "signals, then dispatch maintenance to the strongest upstream driver."
        )

    return {
        "success": True,
        "data": {
            "answer": answer,
            "confidence": 0.88,
            "sources": ["water_quality_measurements", "prediction_model", "gis_layers"],
        },
    }
