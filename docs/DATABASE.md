# EcoPulse - Database Schema and Migration Guide

## Database Schema

### Users Table
- id (UUID, PK)
- email (VARCHAR, UNIQUE)
- full_name (VARCHAR)
- hashed_password (VARCHAR)
- role (VARCHAR: admin, analyst, viewer)
- is_active (BOOLEAN)
- created_at (TIMESTAMP)

### Lake Zones Table
- id (UUID, PK)
- name (VARCHAR)
- latitude (FLOAT)
- longitude (FLOAT)
- area (FLOAT)
- radius (FLOAT)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

### Water Quality Measurements Table
- id (UUID, PK)
- zone_id (FK -> lake_zones)
- timestamp (TIMESTAMP)
- ph (FLOAT)
- dissolved_oxygen (FLOAT)
- turbidity (FLOAT)
- temperature (FLOAT)
- conductivity (FLOAT)
- salinity (FLOAT)
- total_suspended_solids (FLOAT)
- nitrogen (FLOAT, nullable)
- phosphorus (FLOAT, nullable)
- heavy_metals (FLOAT, nullable)
- rainfall (FLOAT, nullable)
- runoff (FLOAT, nullable)
- sewage_overflow (FLOAT, nullable)

### Predictions Table
- id (UUID, PK)
- zone_id (FK -> lake_zones)
- timestamp (TIMESTAMP)
- forecast_date (TIMESTAMP)
- predicted_pollution (FLOAT)
- predicted_ph (FLOAT)
- predicted_dissolved_oxygen (FLOAT)
- confidence_score (FLOAT)
- risk_level (VARCHAR)
- recommendations (JSON)
- model_version (VARCHAR)

### Alerts Table
- id (UUID, PK)
- zone_id (FK -> lake_zones)
- timestamp (TIMESTAMP)
- alert_type (VARCHAR: critical, warning, info)
- title (VARCHAR)
- message (TEXT)
- metric (VARCHAR)
- threshold_value (FLOAT)
- actual_value (FLOAT)
- is_acknowledged (BOOLEAN)
- acknowledged_at (TIMESTAMP, nullable)
- metadata (JSON)

### Health Scores Table
- id (UUID, PK)
- zone_id (FK -> lake_zones)
- timestamp (TIMESTAMP)
- overall_score (FLOAT)
- water_quality_score (FLOAT)
- pollution_score (FLOAT)
- biodiversity_score (FLOAT)
- trend (VARCHAR)
- metadata (JSON)

### Environmental Data Table
- id (UUID, PK)
- zone_id (FK -> lake_zones, nullable)
- timestamp (TIMESTAMP)
- rainfall (FLOAT)
- drainage_flow (FLOAT)
- sewage_activity (FLOAT)
- industrial_discharge (FLOAT)
- population_density (FLOAT)
- land_use_index (FLOAT)
- vegetation_index (FLOAT)
- metadata (JSON)

### User Preferences Table
- id (UUID, PK)
- user_id (FK -> users)
- theme (VARCHAR)
- notifications_enabled (BOOLEAN)
- unit_system (VARCHAR)
- favorite_zones (JSON)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## Indexes

```sql
CREATE INDEX idx_measurements_zone_timestamp ON water_quality_measurements(zone_id, timestamp DESC);
CREATE INDEX idx_predictions_zone_forecast ON predictions(zone_id, forecast_date);
CREATE INDEX idx_alerts_zone_timestamp ON alerts(zone_id, timestamp DESC);
CREATE INDEX idx_health_scores_zone_timestamp ON health_scores(zone_id, timestamp DESC);
CREATE INDEX idx_environmental_data_timestamp ON environmental_data(timestamp DESC);
```

## Initial Setup

```sql
-- Create database
CREATE DATABASE ecopulse;

-- Connect to database
\c ecopulse

-- Run migrations or SQLAlchemy create_all()
```

## Sample Data

```sql
-- Insert sample zones
INSERT INTO lake_zones (id, name, latitude, longitude, area, radius)
VALUES 
  ('zone-001', 'Zone A - North', 40.7128, -74.0060, 5000, 100),
  ('zone-002', 'Zone B - Central', 40.7150, -74.0045, 4500, 95),
  ('zone-003', 'Zone C - South', 40.7100, -74.0075, 4800, 98);
```

## Backup & Recovery

### Backup
```bash
pg_dump ecopulse > backup.sql
```

### Restore
```bash
psql ecopulse < backup.sql
```

## Performance Tuning

- Increase shared_buffers to 25% of RAM
- Set effective_cache_size to 50% of RAM
- Adjust work_mem based on concurrent queries
- Enable parallel query execution for large datasets
