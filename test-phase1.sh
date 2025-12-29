#!/bin/bash

echo "🧪 Phase 1 Testing Script"
echo "=========================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if Docker is running
echo "1. Checking Docker..."
if ! docker info > /dev/null 2>&1; then
    echo -e "${RED}❌ Docker is not running. Please start Docker first.${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Docker is running${NC}"
echo ""

# Check MongoDB container
echo "2. Checking MongoDB container..."
if docker ps | grep -q weather-app-mongodb; then
    echo -e "${GREEN}✅ MongoDB container is running${NC}"
elif docker ps -a | grep -q weather-app-mongodb; then
    echo -e "${YELLOW}⚠️  MongoDB container exists but is stopped. Starting it...${NC}"
    docker start weather-app-mongodb
    sleep 2
    echo -e "${GREEN}✅ MongoDB container started${NC}"
else
    echo -e "${YELLOW}⚠️  MongoDB container not found. Creating it...${NC}"
    docker-compose up -d
    sleep 3
    echo -e "${GREEN}✅ MongoDB container created and started${NC}"
fi
echo ""

# Check backend .env file
echo "3. Checking backend environment file..."
if [ ! -f "backend/.env" ]; then
    echo -e "${RED}❌ backend/.env file not found${NC}"
    echo -e "${YELLOW}Please create backend/.env with:${NC}"
    echo "PORT=5000"
    echo "MONGODB_URI=mongodb://localhost:27017/weather-app"
    echo "WEATHER_API_KEY=your_api_key_here"
    exit 1
fi

# Check if API key is set
if grep -q "your_api_key_here\|WEATHER_API_KEY=$" backend/.env; then
    echo -e "${RED}❌ WEATHER_API_KEY not configured in backend/.env${NC}"
    echo -e "${YELLOW}Please add your OpenWeatherMap API key${NC}"
    exit 1
fi
echo -e "${GREEN}✅ Backend .env file exists and configured${NC}"
echo ""

# Check frontend .env file
echo "4. Checking frontend environment file..."
if [ ! -f "frontend/.env" ]; then
    echo -e "${YELLOW}⚠️  frontend/.env not found. Creating it...${NC}"
    echo "VITE_API_BASE_URL=http://localhost:5000" > frontend/.env
    echo -e "${GREEN}✅ Frontend .env file created${NC}"
else
    echo -e "${GREEN}✅ Frontend .env file exists${NC}"
fi
echo ""

# Check if dependencies are installed
echo "5. Checking dependencies..."
if [ ! -d "backend/node_modules" ]; then
    echo -e "${YELLOW}⚠️  Backend dependencies not installed. Installing...${NC}"
    cd backend && npm install && cd ..
fi
if [ ! -d "frontend/node_modules" ]; then
    echo -e "${YELLOW}⚠️  Frontend dependencies not installed. Installing...${NC}"
    cd frontend && npm install && cd ..
fi
echo -e "${GREEN}✅ Dependencies installed${NC}"
echo ""

echo "=========================="
echo -e "${GREEN}✅ All checks passed!${NC}"
echo ""
echo "To start the application:"
echo "  Option 1: npm run dev (runs both backend and frontend)"
echo "  Option 2:"
echo "    Terminal 1: cd backend && npm run dev"
echo "    Terminal 2: cd frontend && npm run dev"
echo ""
echo "Then test:"
echo "  1. Open http://localhost:5173 (or the port shown)"
echo "  2. Search for a city (e.g., 'London', 'New York', 'Lahore')"
echo "  3. Check if weather data displays"
echo "  4. Check if search history appears in the sidebar"
echo ""

