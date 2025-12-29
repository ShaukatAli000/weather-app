# Quick Phase 1 Testing Guide

## Setup Steps

### 1. Install Docker Compose (if needed)

```bash
# Option 1: Install docker-compose plugin
sudo apt install docker-compose-plugin

# Option 2: Or use standalone docker-compose
sudo apt install docker-compose
```

### 2. Start MongoDB

**Option A: Using docker-compose**

```bash
docker-compose up -d
```

**Option B: Using docker run directly**

```bash
chmod +x start-mongodb.sh
./start-mongodb.sh
```

**Option C: Manual docker command**

```bash
docker run -d \
  --name weather-app-mongodb \
  -p 27017:27017 \
  -e MONGO_INITDB_DATABASE=weather-app \
  --restart unless-stopped \
  mongo:7.0
```

Verify MongoDB is running:

```bash
docker ps | grep mongodb
```

### 3. Create Environment Files

**Create `backend/.env`:**

```bash
cat > backend/.env << EOF
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=your_openweathermap_api_key_here
EOF
```

**Create `frontend/.env`:**

```bash
cat > frontend/.env << EOF
VITE_API_BASE_URL=http://localhost:5000
EOF
```

⚠️ **IMPORTANT**: Replace `your_openweathermap_api_key_here` with your actual API key from https://openweathermap.org/api

### 4. Start Backend Server

```bash
cd backend
npm run dev
```

You should see:

```
Connected to MongoDB
Server is running on port 5000
```

### 5. Test Backend API (in another terminal)

```bash
# Health check
curl http://localhost:5000/health

# Test weather endpoint (replace YOUR_API_KEY if needed)
curl "http://localhost:5000/api/weather?city=London"

# Test history endpoint
curl http://localhost:5000/api/history
```

### 6. Start Frontend (in another terminal)

```bash
cd frontend
npm run dev
```

You should see:

```
VITE v7.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 7. Test in Browser

1. Open http://localhost:5173
2. Search for a city (e.g., "London", "New York", "Lahore")
3. Verify weather data displays
4. Check search history in sidebar

## Test Checklist

- [ ] MongoDB container is running
- [ ] Backend server starts without errors
- [ ] Frontend server starts without errors
- [ ] Health check endpoint works
- [ ] Weather API returns data for valid cities
- [ ] Weather API returns error for invalid cities
- [ ] History API returns search history
- [ ] Frontend displays weather correctly
- [ ] Search history appears after searching
- [ ] Clicking history item searches that city
- [ ] Error messages display correctly

## Troubleshooting

### MongoDB not starting

```bash
# Check if port 27017 is already in use
sudo lsof -i :27017

# Remove old container if exists
docker rm -f weather-app-mongodb

# Start fresh
docker run -d --name weather-app-mongodb -p 27017:27017 mongo:7.0
```

### Backend connection error

- Verify MongoDB is running: `docker ps`
- Check MONGODB_URI in `backend/.env`
- Try: `docker restart weather-app-mongodb`

### API Key error

- Get free API key: https://openweathermap.org/api
- Add to `backend/.env` as `WEATHER_API_KEY=your_key`

### Port already in use

- Change PORT in `backend/.env` to another port (e.g., 5001)
- Update `frontend/.env` VITE_API_BASE_URL accordingly
