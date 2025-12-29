#!/bin/bash

echo "🔧 Weather App API Configuration Setup"
echo "========================================"
echo ""

# Check if .env already exists
if [ -f "backend/.env" ]; then
    echo "⚠️  backend/.env already exists!"
    read -p "Do you want to overwrite it? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "Cancelled. Exiting..."
        exit 0
    fi
fi

# Get API key from user
echo ""
echo "📝 Please enter your OpenWeatherMap API Key:"
echo "   (Get one free at: https://openweathermap.org/api)"
echo ""
read -p "API Key: " api_key

if [ -z "$api_key" ]; then
    echo "❌ API key cannot be empty!"
    exit 1
fi

# Create .env file
cat > backend/.env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=$api_key
EOF

echo ""
echo "✅ Configuration file created: backend/.env"
echo ""
echo "📋 Configuration:"
echo "   PORT=5000"
echo "   MONGODB_URI=mongodb://localhost:27017/weather-app"
echo "   WEATHER_API_KEY=***${api_key: -4}"
echo ""
echo "🚀 Next steps:"
echo "   1. Make sure MongoDB is running: docker-compose up -d"
echo "   2. Restart your backend server"
echo "   3. Try searching for a city!"
echo ""

