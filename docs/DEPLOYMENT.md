# EcoPulse Deployment Guide

## Prerequisites

- Docker & Docker Compose
- PostgreSQL 14+
- Node.js 18+
- Python 3.10+

## Quick Start with Docker

```bash
# Clone repository
git clone https://github.com/yourusername/ecopulse.git
cd ecopulse

# Start with Docker Compose
docker-compose up -d

# Access applications
# Frontend: http://localhost:3000
# Backend: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

## Manual Deployment

### Backend Deployment

```bash
# 1. Set up Python environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# 2. Install dependencies
pip install -r requirements.txt

# 3. Set environment variables
export DATABASE_URL="postgresql://user:password@host:5432/ecopulse"
export REDIS_URL="redis://host:6379"
export SECRET_KEY="your-secret-key"

# 4. Run migrations (if using Alembic)
alembic upgrade head

# 5. Start server
uvicorn main:app --host 0.0.0.0 --port 8000 --workers 4
```

### Frontend Deployment

```bash
# 1. Install dependencies
npm install

# 2. Set environment variables
export NEXT_PUBLIC_API_URL="http://your-backend-url"
export NEXT_PUBLIC_MAPBOX_TOKEN="your-token"

# 3. Build for production
npm run build

# 4. Start server
npm start
```

## Production Deployment

### AWS Deployment

#### Backend (Elastic Beanstalk)
```bash
# Install EB CLI
pip install awsebcli

# Initialize EB environment
eb init -p python-3.11 ecopulse-backend

# Deploy
eb create ecopulse-backend-env
eb deploy
```

#### Frontend (CloudFront + S3)
```bash
# Build
npm run build

# Deploy to S3
aws s3 sync .next/standalone s3://ecopulse-frontend/

# Invalidate CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### Heroku Deployment

#### Backend
```bash
# Login to Heroku
heroku login

# Create app
heroku create ecopulse-backend

# Set environment variables
heroku config:set DATABASE_URL="postgresql://..."
heroku config:set REDIS_URL="redis://..."

# Deploy
git push heroku main
```

#### Frontend (Vercel)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Set environment variables in Vercel dashboard
```

## Database Setup

### PostgreSQL

```bash
# Create database
createdb ecopulse

# Create user
createuser ecopulse -P

# Grant privileges
psql -d ecopulse -c "GRANT ALL PRIVILEGES ON DATABASE ecopulse TO ecopulse;"

# Run migrations
python main.py  # Creates tables on startup
```

## Monitoring & Logging

### Backend Monitoring
- Application Performance Monitoring (APM)
- Error tracking with Sentry
- Logging with CloudWatch or ELK

### Frontend Monitoring
- Real User Monitoring (RUM)
- Error tracking
- Performance metrics

## Security Checklist

- [ ] Update SECRET_KEY in production
- [ ] Enable HTTPS
- [ ] Configure CORS properly
- [ ] Use environment variables for secrets
- [ ] Enable database backups
- [ ] Set up rate limiting
- [ ] Configure Web Application Firewall (WAF)
- [ ] Enable security headers

## Scaling Considerations

### Horizontal Scaling
- Use load balancer (AWS ELB, NGINX)
- Multiple backend instances
- Database replication

### Vertical Scaling
- Increase server resources
- Optimize database queries
- Implement caching

### Caching Strategy
- Redis for session storage
- CDN for static assets
- Database query caching

## Backup Strategy

```bash
# PostgreSQL backup
pg_dump ecopulse > backup.sql

# Restore from backup
psql ecopulse < backup.sql

# Automated daily backups
0 2 * * * pg_dump ecopulse | gzip > /backups/ecopulse_$(date +\%Y\%m\%d).sql.gz
```

## Troubleshooting

### Connection Issues
```bash
# Check backend health
curl http://localhost:8000/health

# Check database connection
psql -U ecopulse -d ecopulse -c "SELECT NOW();"

# Check Redis connection
redis-cli ping
```

### Performance Issues
```bash
# Profile database queries
EXPLAIN ANALYZE SELECT ...;

# Check slow queries
SELECT * FROM pg_stat_statements WHERE mean_exec_time > 100;
```

## Rollback Procedure

```bash
# Backend rollback
git revert HEAD
git push

# Frontend rollback
vercel rollback

# Database rollback
alembic downgrade -1
```
