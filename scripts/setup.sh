#!/bin/bash

# StrawHatCardano Setup Script
# IndiaCodex2025 Hackathon Project

echo "🏴‍☠️ Welcome to StrawHatCardano Setup!"
echo "⚓ Setting up your pirate adventure..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are available"

# Install root dependencies
echo "📦 Installing main project dependencies..."
npm install

# Setup frontend
echo "🎨 Setting up frontend..."
cd frontend
npm install
cd ..

# Setup backend  
echo "🔧 Setting up backend..."
cd backend
npm install
cd ..

# Setup contracts
echo "📜 Setting up smart contracts..."
cd contracts
npm install
cd ..

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo "📝 Creating environment configuration..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your actual configuration values"
fi

# Create directories if they don't exist
mkdir -p logs
mkdir -p temp

echo ""
echo "🎉 Setup complete! StrawHatCardano is ready to sail!"
echo ""
echo "🚀 Quick start commands:"
echo "  npm run dev         - Start both frontend and backend"
echo "  npm run frontend:dev - Start only frontend (port 3000)"
echo "  npm run backend:dev  - Start only backend (port 3001)"
echo ""
echo "🌊 Don't forget to:"
echo "  1. Edit .env file with your Cardano network configuration"
echo "  2. Install a Cardano wallet (Nami recommended)"
echo "  3. Get some test ADA for the Cardano testnet"
echo ""
echo "⚓ Ready to become the Pirate King? Run 'npm run dev' to start!"
echo ""