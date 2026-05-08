#!/bin/bash

# EcoPulse Development Server Script

echo "🚀 Starting EcoPulse Development Environment..."

# Start Backend
echo "\n🔧 Starting Backend Server..."
cd backend
source venv/bin/activate
python main.py &
BACKEND_PID=$!

# Start Frontend
echo "\n⚛️  Starting Frontend Server..."
cd ../frontend
npm run dev &
FRONTEND_PID=$!

# Handle shutdown
trap "kill $BACKEND_PID $FRONTEND_PID" EXIT

echo "\n✅ EcoPulse is running!"
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:8000"
echo "API Docs: http://localhost:8000/docs"
echo "\nPress Ctrl+C to stop"

wait
