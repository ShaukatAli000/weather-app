# Quick Setup Guide

## Step 1: Get OpenWeatherMap API Key

1. Go to https://openweathermap.org/api
2. Sign up for a free account
3. Navigate to API Keys section
4. Copy your API key

## Step 2: Create Environment Files

### Backend (`backend/.env`)

Create a file named `.env` in the `backend` folder with:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=your_api_key_here
```

### Frontend (`frontend/.env`)

Create a file named `.env` in the `frontend` folder with:

```env
VITE_API_BASE_URL=http://localhost:5000
```

## Step 3: Start MongoDB

```bash
docker-compose up -d
```

Verify it's running:

```bash
docker ps
```

## Step 4: Start the Application

### Option A: Run both together (recommended)

```bash
npm run dev
```

### Option B: Run separately

Terminal 1:

```bash
cd backend
npm run dev
```

Terminal 2:

```bash
cd frontend
npm run dev
```

## Step 5: Access the App

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## Troubleshooting

### MongoDB Connection Error

- Make sure Docker is running
- Check if MongoDB container is up: `docker ps`
- Verify MONGODB_URI in backend/.env

### API Key Error

- Make sure WEATHER_API_KEY is set in backend/.env
- Verify the API key is correct on OpenWeatherMap dashboard

### Port Already in Use

- Change PORT in backend/.env
- Update VITE_API_BASE_URL in frontend/.env accordingly
