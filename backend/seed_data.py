from datetime import datetime, timedelta
import uuid

import models


ZONES = [
    {
        "id": "Z-01",
        "name": "North Inlet",
        "latitude": 12.9761,
        "longitude": 77.6023,
        "area": 12.4,
        "radius": 180,
        "measurement": {
            "ph": 7.3,
            "dissolved_oxygen": 8.1,
            "turbidity": 18,
            "temperature": 27.4,
            "conductivity": 520,
            "salinity": 0.2,
            "total_suspended_solids": 47,
            "rainfall": 18,
            "runoff": 42,
            "sewage_overflow": 12,
        },
    },
    {
        "id": "Z-02",
        "name": "Market Runoff Edge",
        "latitude": 12.9728,
        "longitude": 77.6081,
        "area": 9.8,
        "radius": 155,
        "measurement": {
            "ph": 7.8,
            "dissolved_oxygen": 5.7,
            "turbidity": 37,
            "temperature": 28.2,
            "conductivity": 650,
            "salinity": 0.3,
            "total_suspended_solids": 68,
            "rainfall": 24,
            "runoff": 67,
            "sewage_overflow": 28,
        },
    },
    {
        "id": "Z-03",
        "name": "Sewage Intercept Zone",
        "latitude": 12.9691,
        "longitude": 77.6042,
        "area": 8.1,
        "radius": 145,
        "measurement": {
            "ph": 8.4,
            "dissolved_oxygen": 4.8,
            "turbidity": 52,
            "temperature": 29.1,
            "conductivity": 780,
            "salinity": 0.4,
            "total_suspended_solids": 83,
            "rainfall": 28,
            "runoff": 79,
            "sewage_overflow": 64,
        },
    },
    {
        "id": "Z-04",
        "name": "Wetland Buffer",
        "latitude": 12.9663,
        "longitude": 77.5994,
        "area": 15.7,
        "radius": 210,
        "measurement": {
            "ph": 7.1,
            "dissolved_oxygen": 9.3,
            "turbidity": 12,
            "temperature": 26.8,
            "conductivity": 430,
            "salinity": 0.1,
            "total_suspended_solids": 31,
            "rainfall": 16,
            "runoff": 25,
            "sewage_overflow": 6,
        },
    },
    {
        "id": "Z-05",
        "name": "Industrial Canal Mouth",
        "latitude": 12.9708,
        "longitude": 77.5964,
        "area": 6.6,
        "radius": 130,
        "measurement": {
            "ph": 8.1,
            "dissolved_oxygen": 5.2,
            "turbidity": 44,
            "temperature": 29.6,
            "conductivity": 720,
            "salinity": 0.4,
            "total_suspended_solids": 74,
            "rainfall": 20,
            "runoff": 58,
            "sewage_overflow": 34,
        },
    },
    {
        "id": "Z-06",
        "name": "Residential Promenade",
        "latitude": 12.9742,
        "longitude": 77.5982,
        "area": 10.3,
        "radius": 165,
        "measurement": {
            "ph": 7.4,
            "dissolved_oxygen": 8.6,
            "turbidity": 16,
            "temperature": 27.7,
            "conductivity": 490,
            "salinity": 0.2,
            "total_suspended_solids": 42,
            "rainfall": 17,
            "runoff": 36,
            "sewage_overflow": 10,
        },
    },
]


def seed_demo_data(db):
    existing = db.query(models.LakeZone).count()
    if existing:
        return

    now = datetime.utcnow()

    for zone in ZONES:
        measurement = zone["measurement"]
        db.add(
            models.LakeZone(
                id=zone["id"],
                name=zone["name"],
                latitude=zone["latitude"],
                longitude=zone["longitude"],
                area=zone["area"],
                radius=zone["radius"],
            )
        )
        db.add(
            models.WaterQualityMeasurement(
                id=str(uuid.uuid4()),
                zone_id=zone["id"],
                timestamp=now,
                **measurement,
            )
        )
        water_quality_score = max(0, 100 - measurement["total_suspended_solids"])
        db.add(
            models.HealthScore(
                id=str(uuid.uuid4()),
                zone_id=zone["id"],
                timestamp=now,
                overall_score=(water_quality_score + measurement["dissolved_oxygen"] * 10) / 2,
                water_quality_score=water_quality_score,
                pollution_score=100 - measurement["total_suspended_solids"],
                biodiversity_score=72,
                trend="degrading" if measurement["total_suspended_solids"] > 65 else "stable",
                metadata={"source": "demo_seed"},
            )
        )

        for day in range(1, 8):
            predicted = min(98, measurement["total_suspended_solids"] + day * 2)
            risk_level = "critical" if predicted >= 82 else "high" if predicted >= 65 else "medium" if predicted >= 45 else "low"
            db.add(
                models.Prediction(
                    id=str(uuid.uuid4()),
                    zone_id=zone["id"],
                    forecast_date=now + timedelta(days=day),
                    predicted_pollution=predicted,
                    predicted_ph=measurement["ph"],
                    predicted_dissolved_oxygen=measurement["dissolved_oxygen"],
                    confidence_score=max(0.62, 0.92 - day * 0.04),
                    risk_level=risk_level,
                    recommendations=[
                        "Increase sampling frequency",
                        "Inspect drainage and sewage inflows",
                        "Publish advisory if risk remains elevated",
                    ],
                    model_version="demo-1.0",
                )
            )

    alerts = [
        {
            "zone_id": "Z-03",
            "alert_type": "critical",
            "title": "Low Dissolved Oxygen",
            "message": "Dissolved oxygen dropped below ecological safety threshold in Sewage Intercept Zone.",
            "metric": "dissolved_oxygen",
            "threshold_value": 5.0,
            "actual_value": 4.8,
        },
        {
            "zone_id": "Z-05",
            "alert_type": "warning",
            "title": "Industrial Turbidity Spike",
            "message": "Industrial Canal Mouth shows rising turbidity after overnight discharge signal.",
            "metric": "turbidity",
            "threshold_value": 40,
            "actual_value": 44,
        },
        {
            "zone_id": "Z-02",
            "alert_type": "warning",
            "title": "Rainfall Runoff Amplification",
            "message": "Rainfall runoff is amplifying suspended solids near Market Runoff Edge.",
            "metric": "runoff",
            "threshold_value": 55,
            "actual_value": 67,
        },
    ]

    for alert in alerts:
        db.add(models.Alert(id=str(uuid.uuid4()), timestamp=now, metadata={"source": "demo_seed"}, **alert))

    db.commit()
