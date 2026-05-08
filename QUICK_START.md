# QUICK_START.md - Get EcoPulse Running in 5 Minutes

## Prerequisites Check

```bash
# Check Node.js
node --version  # Should be 18+

# Check Python
python3 --version  # Should be 3.10+

# Check PostgreSQL
psql --version  # Should be 14+
```

## Option 1: Docker (Fastest - 2 minutes)

```bash
# Navigate to project
cd EcoPulse

# Start all services
docker-compose up -d

# Wait 30 seconds for services to start

# Access applications
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs

# View logs
docker-compose logs -f backend
docker-compose logs -f frontend
```

## Option 2: Manual Setup (5 minutes)

### Step 1: Backend Setup

```bash
# Navigate to backend
cd backend

# Create Python virtual environment
python3 -m venv venv

# Activate virtual environment
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Update .env with local settings (optional for development)
# Leave defaults as-is for local development

# Start backend server
python main.py
```

Backend will start on **http://localhost:8000**

### Step 2: Frontend Setup (New terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env.local

# Start development server
npm run dev
```

Frontend will start on **http://localhost:3000**

## Verification

### Check Backend

```bash
# In a new terminal
curl http://localhost:8000/health

# Expected response
# {"status":"healthy","service":"EcoPulse Backend"}
```

### Check Frontend

Open http://localhost:3000 in your browser

You should see:
- Animated EcoPulse logo
- Landing page with animations
- Navigation bar

### Access API Docs

Open http://localhost:8000/docs in your browser

You should see the interactive Swagger UI with all API endpoints

## Quick Test

### 1. View Dashboard

```
1. Go to http://localhost:3000
2. Click "Launch Dashboard" button
3. Observe animated metric cards and charts
```

### 2. View API Response

```bash
# Get dashboard data
curl http://localhost:8000/api/dashboard

# Get zones
curl http://localhost:8000/api/zones

# Get predictions
curl http://localhost:8000/api/predictions
```

### 3. Create a Measurement

```bash
curl -X POST http://localhost:8000/api/dashboard/measurements \
  -H "Content-Type: application/json" \
  -d '{
    "zone_id": "zone-001",
    "ph": 7.2,
    "dissolved_oxygen": 8.5,
    "turbidity": 12.3,
    "temperature": 22.5,
    "conductivity": 450,
    "salinity": 2.1,
    "total_suspended_solids": 45.2,
    "rainfall": 2.5,
    "runoff": 1.2,
    "sewage_overflow": 0.0
  }'
```

## Project Navigation

### Frontend URLs

- **Landing Page**: http://localhost:3000
- **Dashboard**: http://localhost:3000/dashboard
- **Map**: http://localhost:3000/map

### Backend URLs

- **Health Check**: http://localhost:8000/health
- **API Docs**: http://localhost:8000/docs
- **Dashboard API**: http://localhost:8000/api/dashboard
- **Predictions**: http://localhost:8000/api/predictions
- **Analytics**: http://localhost:8000/api/analytics
- **Alerts**: http://localhost:8000/api/alerts
- **Zones**: http://localhost:8000/api/zones
- **GIS**: http://localhost:8000/api/gis

## Troubleshooting

### Port Already in Use

```bash
# If port 3000 is in use (Frontend)
npx kill-port 3000

# If port 8000 is in use (Backend)
npx kill-port 8000

# If port 5432 is in use (PostgreSQL with Docker)
docker-compose down
```

### PostgreSQL Connection Error

```bash
# Make sure PostgreSQL is running
# With Docker Compose:
docker-compose ps

# Should show postgres container running

# Or check local PostgreSQL
psql -U postgres -c "SELECT NOW();"
```

### Module Not Found (Backend)

```bash
# Reinstall dependencies
cd backend
pip install --force-reinstall -r requirements.txt
```

### Dependencies Not Installed (Frontend)

```bash
# Clean and reinstall
cd frontend
rm -rf node_modules
npm install
```

### CORS Errors

Make sure backend is running on http://localhost:8000
Frontend is configured to use it in .env.local:

```
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## Next Steps

1. **Explore the Dashboard**
   - Check animated charts
   - View health scores
   - See alerts panel

2. **Interact with the Map**
   - Toggle different layers
   - View zone information
   - See interactive markers

3. **Review the Code**
   - Components: `frontend/src/components`
   - Services: `frontend/src/services/api.ts`
   - Backend routes: `backend/routes/`
   - ML models: `backend/ml_models.py`

4. **Understand the Architecture**
   - Read `docs/ARCHITECTURE.md`
   - Check `PROJECT_OVERVIEW.md`
   - Review animations: `docs/ANIMATIONS.md`

## Development Commands

### Frontend

```bash
# Development server
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Type checking
npm run type-check

# Linting
npm run lint
```

### Backend

```bash
# Development server (auto-reload)
python main.py

# Uvicorn with reload
uvicorn main:app --reload

# Production server
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4

# Run tests
pytest
```

## Configuration

### Frontend (.env.local)

```env
NEXT_PUBLIC_MAPBOX_TOKEN=your_mapbox_token
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### Backend (.env)

```env
DATABASE_URL=postgresql://ecopulse:ecopulse_password@localhost:5432/ecopulse
REDIS_URL=redis://localhost:6379
SECRET_KEY=dev-secret-key
DEBUG=true
```

## Documentation

- 📖 [Full Project Overview](PROJECT_OVERVIEW.md)
- 🏗️ [Architecture Guide](docs/ARCHITECTURE.md)
- 🎨 [Animation Guide](docs/ANIMATIONS.md)
- 📊 [Database Schema](docs/DATABASE.md)
- 🚀 [Deployment Guide](docs/DEPLOYMENT.md)
- 📖 [API Documentation](http://localhost:8000/docs)

## Support

- Check logs for errors
- Review documentation in `docs/` folder
- Check API responses at http://localhost:8000/docs
- Verify environment variables are set correctly

---

**You're all set! Start exploring EcoPulse! 🌿**
