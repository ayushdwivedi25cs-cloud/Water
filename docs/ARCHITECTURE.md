# ARCHITECTURE_GUIDE.md - EcoPulse Technical Architecture

## System Design

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Frontend Layer                          │
│              (Next.js 15, React 19, TypeScript)             │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐      │
│  │   Landing    │  │  Dashboard   │  │  GIS Map     │      │
│  │   Page       │  │  Components  │  │  Viewer      │      │
│  └──────────────┘  └──────────────┘  └──────────────┘      │
│                                                               │
│  ┌──────────────────────────────────────────────────┐      │
│  │         Framer Motion + GSAP Animations         │      │
│  │    (50+ custom animations for smooth UX)       │      │
│  └──────────────────────────────────────────────────┘      │
│                                                               │
└────────────┬────────────────────────────────────────────────┘
             │ REST API (Axios)
             │
┌────────────▼────────────────────────────────────────────────┐
│                    API Gateway / Load Balancer              │
└────────────┬────────────────────────────────────────────────┘
             │
┌────────────▼────────────────────────────────────────────────┐
│                     Backend Layer                            │
│                (FastAPI, Python, Async)                     │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐  │
│  │  Dashboard    │  │  Analytics    │  │ Predictions   │  │
│  │  Endpoints    │  │  Endpoints    │  │ Endpoints     │  │
│  └───────────────┘  └───────────────┘  └───────────────┘  │
│                                                              │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐  │
│  │  Alerts       │  │  GIS Routes   │  │ Health Score  │  │
│  │  Endpoints    │  │  Endpoints    │  │ Endpoints     │  │
│  └───────────────┘  └───────────────┘  └───────────────┘  │
│                                                              │
│  ┌──────────────────────────────────────────────────────┐  │
│  │      Business Logic & Data Processing Layer        │  │
│  │  ┌────────────────────────────────────────────────┐ │  │
│  │  │  ML Models (Predictions, Anomaly Detection)  │ │  │
│  │  │  Analytics Engine (Correlations, Trends)    │ │  │
│  │  │  Alert Generator (Threshold Checking)       │ │  │
│  │  └────────────────────────────────────────────────┘ │  │
│  └──────────────────────────────────────────────────────┘  │
│                                                              │
└────────────┬──────────────┬──────────────┬─────────────────┘
             │              │              │
┌────────────▼──────┐  ┌─────▼─────┐  ┌──▼──────────┐
│   PostgreSQL DB   │  │   Redis   │  │  File Storage
│   (Primary Data)  │  │  (Cache)  │  │  (Models)
└───────────────────┘  └───────────┘  └──────────────┘
```

## Frontend Architecture

### Component Hierarchy

```
App (RootLayout)
├── Navigation (Global)
├── Landing Page
│   ├── HeroSection
│   │   ├── EcoPulse Logo Animation
│   │   ├── Animated Background
│   │   └── CTA Buttons
│   ├── FeaturesSection
│   │   └── Feature Cards (6)
│   ├── DemoSection
│   │   └── Interactive Demo
│   ├── CtaSection
│   └── Footer
├── Dashboard
│   ├── Header
│   ├── Metrics Grid (4 cards)
│   ├── Main Content (3-column layout)
│   │   ├── Charts & Analytics (2 columns)
│   │   └── Sidebar (1 column)
│   │       ├── Health Score
│   │       └── Alerts Panel
│   └── Zone Overview Grid
├── Map Page
│   ├── Header
│   ├── Layout (3 sections)
│   │   ├── Left Sidebar (Layer Controls)
│   │   ├── Center (Map Viewer)
│   │   └── Right Sidebar (Legend & Stats)
└── Footer (Global)
```

### State Management

```
Zustand Store (appStore)
├── UI State
│   ├── sidebarOpen
│   └── theme
├── Data State
│   ├── zones[]
│   ├── selectedZone
│   ├── metrics
│   ├── predictions[]
│   ├── alerts[]
│   └── mapLayers[]
├── Loading State
│   └── isLoading
└── Error State
    └── error
```

### Animation System

```
Animations (Framer Motion + GSAP)
├── EcoPulse Branding
│   ├── Logo Rotation (360°, 4s)
│   ├── Pulsing Glow (2s cycle)
│   └── Text Reveal (staggered)
├── Page Transitions
│   ├── Fade In/Out (0.6s)
│   └── Scale + Slide (spring)
├── Component Animations
│   ├── Float Animation (3s)
│   ├── Shimmer Effect (2s)
│   ├── Glow Effect (2s)
│   └── Hover Effects
├── Chart Animations
│   ├── Staggered Bars (0.8s each)
│   ├── Line Transitions (smooth)
│   └── Counter Increments (2s)
└── Scroll Animations
    ├── Reveal on Scroll (0.6s)
    └── Parallax Effects
```

## Backend Architecture

### API Route Organization

```
FastAPI App
├── /api/dashboard
│   ├── GET / → Dashboard Data
│   ├── GET /health-score/{zone_id}
│   └── POST /measurements
├── /api/analytics
│   ├── GET /pollution-trends/{zone_id}
│   ├── GET /correlations/{zone_id}
│   ├── GET /anomalies/{zone_id}
│   ├── GET /seasonal-analysis/{zone_id}
│   └── GET /historical-data/{zone_id}
├── /api/predictions
│   ├── GET / → List Predictions
│   ├── POST /predict → Generate Predictions
│   └── GET /risk/{zone_id}
├── /api/alerts
│   ├── GET / → List Alerts
│   ├── POST / → Create Alert
│   ├── POST /{id}/acknowledge
│   └── GET /statistics
├── /api/zones
│   ├── GET / → List Zones
│   ├── GET /{zone_id}
│   └── POST / → Create Zone
└── /api/gis
    ├── GET /heatmap
    ├── GET /drainage-network
    ├── GET /sewage-network
    ├── GET /land-use
    └── GET /rainfall
```

### Data Models

```
Database Schema
├── users (JWT Auth)
├── lake_zones (Primary Entity)
│   ├── id (UUID)
│   ├── name, location
│   └── relationships
│       ├── measurements (1:N)
│       ├── predictions (1:N)
│       └── alerts (1:N)
├── water_quality_measurements
│   ├── Zone metrics
│   ├── Timestamps
│   └── Environmental factors
├── predictions
│   ├── Forecast data
│   ├── ML model outputs
│   └── Confidence scores
├── alerts
│   ├── Threshold violations
│   ├── Alert metadata
│   └── Acknowledgment tracking
├── health_scores
│   ├── Composite metrics
│   ├── Component breakdown
│   └── Trend data
├── environmental_data
│   ├── External factors
│   └── System metadata
└── user_preferences
    ├── Theme, notifications
    └── Favorites
```

### ML Pipeline

```
Machine Learning System
├── Data Ingestion
│   ├── Real-time Measurements
│   ├── Weather Data
│   └── Historical Records
├── Data Processing
│   ├── Standardization (StandardScaler)
│   ├── Feature Engineering
│   └── Time Series Alignment
├── Model Layer
│   ├── Pollution Prediction
│   │   └── RandomForest (100 estimators)
│   ├── Anomaly Detection
│   │   └── Statistical Outliers (Z-score)
│   ├── Correlation Analysis
│   │   └── Pearson Correlation
│   └── Health Scoring
│       └── Weighted Multi-factor
├── Inference
│   ├── Real-time Predictions
│   ├── Confidence Scoring
│   └── Risk Classification
└── Output
    ├── Predictions[] (7-day forecast)
    ├── Alerts[] (Threshold violations)
    ├── Insights[] (Pattern recognition)
    └── Recommendations[] (Actions)
```

## Data Flow

### Real-Time Monitoring Flow

```
1. Sensor/API Data Collection
   ↓
2. Water Quality Measurement Creation
   ↓
3. Data Validation & Normalization
   ↓
4. ML Processing
   ├─→ Anomaly Detection
   ├─→ Trend Analysis
   └─→ Alert Generation
   ↓
5. Database Storage
   ├─→ Measurements Table
   ├─→ Alerts Table
   └─→ Health Scores Table
   ↓
6. Cache Update (Redis)
   ├─→ Recent Measurements
   ├─→ Active Alerts
   └─→ Zone Status
   ↓
7. WebSocket/API Push to Frontend
   ↓
8. UI Update with Animations
```

### Prediction Generation Flow

```
1. Request for Predictions
   ├─→ Get Latest Zone Measurements
   └─→ Prepare Feature Vector
   ↓
2. ML Model Inference
   ├─→ Load trained model
   ├─→ Normalize features
   ├─→ Generate predictions
   └─→ Calculate confidence
   ↓
3. Process Results
   ├─→ Classify risk level
   ├─→ Generate recommendations
   └─→ Create alert if needed
   ↓
4. Persist Results
   ├─→ Save Predictions
   ├─→ Save Alerts
   └─→ Update Health Score
   ↓
5. Cache & Serve
   ├─→ Redis Cache
   └─→ API Response
```

## Scalability Considerations

### Horizontal Scaling

```
Load Balancer (NGINX/ELB)
├── Backend Instance 1
├── Backend Instance 2
├── Backend Instance 3
└── Backend Instance N

Database
├── Primary (Write)
└── Replicas (Read)

Cache Layer
├── Redis Cluster
└── CDN (Static Assets)
```

### Performance Optimization

```
Frontend
├── Code Splitting (Next.js)
├── Image Optimization (WebP)
├── CSS Minification
└── JavaScript Bundling

Backend
├── Database Query Optimization
├── Connection Pooling
├── Async Processing
└── Result Caching

Infrastructure
├── CDN for Static Content
├── Database Replication
├── Message Queues (Celery)
└── Load Balancing
```

## Deployment Architecture

```
Development
└── Docker Compose (Local)

Staging
├── Container Orchestration (K8s)
├── PostgreSQL (Managed)
├── Redis (Managed)
└── Monitoring

Production
├── Kubernetes Cluster
├── Auto-scaling
├── Multi-region
├── High Availability
├── Disaster Recovery
└── Monitoring & Alerts
```

## Security Architecture

```
API Security
├── JWT Authentication
├── CORS Configuration
├── Rate Limiting
├── Input Validation (Pydantic)
└── SQL Injection Prevention (ORM)

Data Security
├── Encrypted Database (TLS)
├── Environment Variables
├── Secret Management
└── Audit Logging

Infrastructure
├── HTTPS/TLS
├── WAF (Web Application Firewall)
├── DDoS Protection
└── Network Segmentation
```

## Monitoring & Logging

```
Application Monitoring
├── Error Tracking (Sentry)
├── Performance Metrics
├── API Response Times
└── Database Query Performance

Infrastructure Monitoring
├── Server Health
├── Resource Utilization
├── Network Traffic
└── Disk Space

Logging
├── Application Logs
├── Access Logs
├── Error Logs
└── Audit Logs
```
