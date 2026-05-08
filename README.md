# EcoPulse - Urban Lake Health Intelligence Platform

An advanced AI-powered environmental intelligence system for monitoring urban lakes, predicting contamination risks, and protecting water ecosystems.

## Features

### Core Features
- **Real-Time Monitoring**: Live environmental metrics from 24+ lake zones
- **AI Predictions**: Machine learning models predict contamination risks 7 days ahead
- **GIS Mapping**: Interactive heatmaps and spatial analysis of pollution patterns
- **Advanced Analytics**: Correlation analysis between rainfall, sewage, and pollution
- **Smart Alerts**: Intelligent alert system with zone-based risk assessment
- **Health Scoring**: Comprehensive lake health metrics and trends
- **AI Insights**: Generate actionable recommendations based on environmental data

### Technical Features
- **Futuristic Dashboard**: NASA-grade mission control style UI
- **Real-time Data Processing**: Sub-second alert generation
- **Scalable Architecture**: Docker-ready with Kubernetes support
- **Advanced Visualizations**: Interactive GIS layers, heatmaps, and charts
- **RESTful API**: Comprehensive API for all operations
- **JWT Authentication**: Secure role-based access control

## Tech Stack

### Frontend
- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Framer Motion** - Advanced animations
- **GSAP** - Complex animations
- **Mapbox GL** & **Leaflet.js** - GIS mapping
- **Recharts** & **D3.js** - Data visualization

### Backend
- **FastAPI** - Python web framework
- **PostgreSQL** - Primary database
- **Redis** - Caching and real-time data
- **Pandas & NumPy** - Data processing
- **Scikit-learn & XGBoost** - Machine learning
- **Celery** - Async task processing

## Installation

### Prerequisites
- Node.js 18+
- Python 3.10+
- PostgreSQL 14+
- Docker & Docker Compose (optional)

### Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env.local
# Update environment variables
npm run dev
```

### Backend Setup

```bash
cd backend
pip install -r requirements.txt
cp .env.example .env
# Update environment variables
python main.py
```

## Environment Variables

### Frontend (.env.local)
```
NEXT_PUBLIC_MAPBOX_TOKEN=your_token
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)
```
DATABASE_URL=postgresql://user:pass@localhost/ecopulse
SECRET_KEY=your-secret-key
REDIS_URL=redis://localhost:6379
```

## API Endpoints

### Dashboard
- `GET /api/dashboard` - Get comprehensive dashboard data
- `GET /api/dashboard/health-score/{zone_id}` - Get zone health score

### Analytics
- `GET /api/analytics/pollution-trends/{zone_id}` - Get pollution trends
- `GET /api/analytics/correlations/{zone_id}` - Analyze correlations
- `GET /api/analytics/anomalies/{zone_id}` - Detect anomalies

### Predictions
- `GET /api/predictions` - Get predictions
- `POST /api/predictions/predict` - Generate new predictions
- `GET /api/predictions/risk/{zone_id}` - Get risk assessment

### Alerts
- `GET /api/alerts` - Get alerts
- `POST /api/alerts/{alert_id}/acknowledge` - Acknowledge alert
- `GET /api/alerts/statistics` - Get alert statistics

### Zones
- `GET /api/zones` - Get all zones
- `GET /api/zones/{zone_id}` - Get specific zone
- `POST /api/zones` - Create new zone

### GIS
- `GET /api/gis/heatmap` - Get pollution heatmap
- `GET /api/gis/drainage-network` - Get drainage network
- `GET /api/gis/sewage-network` - Get sewage network
- `GET /api/gis/land-use` - Get land use data
- `GET /api/gis/rainfall` - Get rainfall data

## Architecture

### Folder Structure

```
EcoPulse/
├── frontend/
│   ├── src/
│   │   ├── app/              # Next.js app directory
│   │   ├── components/       # React components
│   │   ├── services/         # API services
│   │   ├── store/            # Zustand state management
│   │   ├── animations/       # Framer Motion animations
│   │   ├── types/            # TypeScript types
│   │   └── styles/           # Global styles
│   ├── public/              # Static assets
│   └── package.json
│
├── backend/
│   ├── routes/              # API route handlers
│   ├── models.py            # SQLAlchemy models
│   ├── schemas.py           # Pydantic schemas
│   ├── ml_models.py         # Machine learning models
│   ├── config.py            # Configuration
│   ├── database.py          # Database setup
│   └── main.py              # FastAPI application
│
└── docs/                    # Documentation

```

## Deployment

### Docker
```bash
docker-compose up -d
```

### Manual Deployment
- Frontend: Deploy to Vercel, Netlify, or AWS
- Backend: Deploy to AWS Lambda, Heroku, or DigitalOcean

## Development

### Running Development Servers

Frontend:
```bash
cd frontend
npm run dev
```

Backend:
```bash
cd backend
python main.py
```

### Database Migrations
```bash
# Using Alembic (recommended)
alembic init alembic
alembic revision --autogenerate -m "Initial migration"
alembic upgrade head
```

## Performance Optimization

- Caching with Redis for frequent queries
- Database query optimization with indexes
- Frontend code splitting and lazy loading
- Image optimization with WebP
- Compression middleware

## Security

- JWT authentication
- HTTPS only in production
- CORS configuration
- Rate limiting
- Input validation with Pydantic
- SQL injection prevention with SQLAlchemy ORM

## Monitoring & Logging

- Application performance monitoring
- Real-time error tracking
- Detailed logging for debugging
- Health check endpoints

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License - See LICENSE file for details

## Support

For support, email support@ecopulse.io or open an issue on GitHub

---

**EcoPulse** - Protecting Urban Water Ecosystems with AI Intelligence
