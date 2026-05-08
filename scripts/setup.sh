#!/bin/bash

# EcoPulse Development Setup Script

echo "🌿 Setting up EcoPulse..."

# Backend Setup
echo "\n📦 Setting up Backend..."
cd backend

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3.10+"
    exit 1
fi

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    python3 -m venv venv
fi

# Activate virtual environment
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    cp .env.example .env
    echo "⚠️  Please update backend/.env with your configuration"
fi

cd ..

# Frontend Setup
echo "\n📦 Setting up Frontend..."
cd frontend

# Check if Node is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
fi

# Install dependencies
npm install

# Create .env file if it doesn't exist
if [ ! -f ".env.local" ]; then
    cp .env.example .env.local
    echo "⚠️  Please update frontend/.env.local with your configuration"
fi

cd ..

echo "\n✅ Setup complete!"
echo "\n📋 Next steps:"
echo "1. Update backend/.env with database credentials"
echo "2. Update frontend/.env.local with API URL"
echo "3. Run: ./scripts/dev.sh"
