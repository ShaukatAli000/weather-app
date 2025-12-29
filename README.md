# Weather App

A full-stack weather application built with React, Express, MongoDB, and Docker. Users can search for weather information by city name, view current weather details, and see their search history.

## Features

### Phase 1 (MVP) ✅

- **Weather Search**: Search for weather by city name
- **Weather Display**: Shows temperature, condition, humidity, wind speed
- **Search History**: Saves and displays last 10 searched cities
- **Error Handling**: Handles invalid cities, API failures, and network issues

### Phase 2 (Coming Soon)

- Weekly forecast (7 days)
- Today's highlights (UV Index, Wind Status, Sunrise/Sunset, etc.)
- Temperature unit toggle (°C/°F)
- Enhanced UI matching design mockup

## Tech Stack

### Frontend

- React 19
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB with Mongoose
- Docker (for MongoDB)

## Project Structure

```
weather-app/
├── backend/
│   ├── models/
│   │   └── Search.js
│   ├── routes/
│   │   ├── weather.js
│   │   └── history.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── SearchBar.jsx
│   │   │   ├── WeatherCard.jsx
│   │   │   ├── WeatherDetails.jsx
│   │   │   ├── SearchHistoryList.jsx
│   │   │   ├── Loader.jsx
│   │   │   └── ErrorMessage.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── .env.example
├── docker-compose.yml
└── README.md
```

## Setup Instructions

### Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- OpenWeatherMap API key ([Get one here](https://openweathermap.org/api))

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Set Up Environment Variables

**Backend** (`backend/.env`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=your_openweathermap_api_key_here
```

**Frontend** (`frontend/.env`):

```env
VITE_API_BASE_URL=http://localhost:5000
```

### 3. Start MongoDB with Docker

```bash
docker-compose up -d
```

This will start MongoDB in a Docker container on port 27017.

### 4. Start the Application

**Option 1: Run both servers together (from root)**

```bash
npm run dev
```

**Option 2: Run separately**

Terminal 1 (Backend):

```bash
cd backend
npm run dev
```

Terminal 2 (Frontend):

```bash
cd frontend
npm run dev
```

### 5. Access the Application

- Frontend: http://localhost:5173 (or the port Vite assigns)
- Backend API: http://localhost:5000
- Health Check: http://localhost:5000/health

## API Endpoints

### GET /api/weather?city={cityName}

Fetches weather data for a city.

**Query Parameters:**

- `city` (required): City name

**Response:**

```json
{
  "city": "Lahore",
  "temperature": 32,
  "condition": "Clear",
  "description": "clear sky",
  "humidity": 60,
  "windSpeed": 10,
  "country": "PK",
  "icon": "01d",
  "feelsLike": 34,
  "pressure": 1013
}
```

### GET /api/history

Returns the last 10 searched cities.

**Response:**

```json
{
  "history": [
    {
      "city": "Lahore",
      "searchedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

## Development

### Backend Scripts

- `npm start`: Start production server
- `npm run dev`: Start development server with nodemon

### Frontend Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run preview`: Preview production build

## Docker Commands

```bash
# Start MongoDB
docker-compose up -d

# Stop MongoDB
docker-compose down

# View logs
docker-compose logs -f mongodb

# Remove volumes (clean database)
docker-compose down -v
```

## Error Handling

The app handles various error scenarios:

- Invalid city names (404)
- API failures (503)
- Network issues
- Missing API keys
- Database connection errors

## Future Enhancements

- [ ] 7-day weather forecast
- [ ] User authentication with JWT
- [ ] Favorite cities
- [ ] Map-based weather view
- [ ] Temperature unit toggle (°C/°F)
- [ ] Today's highlights section
- [ ] Responsive design improvements

## License

ISC
