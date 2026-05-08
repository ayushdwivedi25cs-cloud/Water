from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import models
from database import engine, get_db, SessionLocal
from config import settings
from seed_data import seed_demo_data

# Import routes
from routes import dashboard, analytics, predictions, alerts, zones, gis, insights

# Create tables
models.Base.metadata.create_all(bind=engine)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("Starting EcoPulse Backend...")
    db = SessionLocal()
    try:
        seed_demo_data(db)
    finally:
        db.close()
    yield
    # Shutdown
    print("Shutting down EcoPulse Backend...")

app = FastAPI(
    title="EcoPulse API",
    description="Urban Lake Health Intelligence Platform",
    version="1.0.0",
    lifespan=lifespan
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.BACKEND_CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(dashboard.router)
app.include_router(analytics.router)
app.include_router(predictions.router)
app.include_router(alerts.router)
app.include_router(zones.router)
app.include_router(gis.router)
app.include_router(insights.router)

@app.get("/")
async def root():
    """API Health Check"""
    return {
        "name": "EcoPulse API",
        "version": "1.0.0",
        "status": "operational",
        "docs": "/docs"
    }

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "EcoPulse Backend"
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=settings.DEBUG
    )
