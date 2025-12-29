# Phase 1 Testing Guide

## Prerequisites Check

Before testing, ensure you have:

1. ✅ Docker installed and running
2. ✅ OpenWeatherMap API key ([Get one here](https://openweathermap.org/api))
3. ✅ Node.js installed (v18+)

## Quick Setup

### Step 1: Create Environment Files

**Backend** (`backend/.env`):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=your_actual_api_key_here
```

**Frontend** (`frontend/.env`):

```env
VITE_API_BASE_URL=http://localhost:5000
```

### Step 2: Start MongoDB

```bash
docker-compose up -d
```

Verify MongoDB is running:

```bash
docker ps | grep mongodb
```

### Step 3: Run Test Script (Optional)

```bash
./test-phase1.sh
```

## Manual Testing Steps

### Test 1: Backend Health Check

```bash
curl http://localhost:5000/health
```

Expected: `{"status":"OK","message":"Server is running"}`

### Test 2: Weather API Endpoint

```bash
curl "http://localhost:5000/api/weather?city=London"
```

Expected: JSON with weather data for London

### Test 3: History API Endpoint

```bash
curl http://localhost:5000/api/history
```

Expected: JSON with search history array

### Test 4: Error Handling - Invalid City

```bash
curl "http://localhost:5000/api/weather?city=InvalidCity12345"
```

Expected: 404 error with message

### Test 5: Error Handling - Missing City Parameter

```bash
curl "http://localhost:5000/api/weather"
```

Expected: 400 error with message

## Frontend Testing

### Start the Application

**Option 1: Run both together**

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

### Frontend Test Cases

1. **Search Functionality**

   - ✅ Enter a valid city name (e.g., "London", "New York", "Lahore")
   - ✅ Click search or press Enter
   - ✅ Verify weather data displays

2. **Weather Display**

   - ✅ Temperature shows correctly
   - ✅ Weather condition displays
   - ✅ Weather icon appears
   - ✅ City name and country show
   - ✅ Date/time displays correctly

3. **Weather Details**

   - ✅ Humidity percentage shows
   - ✅ Wind speed shows in km/h
   - ✅ Feels like temperature shows
   - ✅ Pressure shows

4. **Search History**

   - ✅ After searching, city appears in history
   - ✅ History shows last 10 searches
   - ✅ Clicking history item searches that city
   - ✅ Time ago format displays correctly

5. **Error Handling**

   - ✅ Invalid city shows error message
   - ✅ Network error shows appropriate message
   - ✅ Empty search doesn't trigger API call
   - ✅ Loading state shows during search

6. **UI/UX**
   - ✅ Responsive design works on mobile/tablet/desktop
   - ✅ Loading spinner appears during fetch
   - ✅ Error messages are clear and actionable

## Test Cities to Try

- **Valid Cities**: London, New York, Lahore, Tokyo, Paris, Sydney
- **Invalid Cities**: InvalidCity12345, xyzabc123
- **Edge Cases**: Empty string, special characters, very long city names

## Common Issues & Solutions

### Issue: MongoDB Connection Error

**Solution**:

```bash
docker-compose down
docker-compose up -d
```

### Issue: API Key Error

**Solution**: Check `backend/.env` has valid `WEATHER_API_KEY`

### Issue: CORS Error

**Solution**: Ensure backend has `cors` middleware enabled (already configured)

### Issue: Port Already in Use

**Solution**: Change PORT in `backend/.env` or kill process using port 5000

## Success Criteria

✅ All API endpoints respond correctly
✅ Weather data displays accurately
✅ Search history saves and retrieves
✅ Error handling works for all scenarios
✅ UI is responsive and user-friendly
✅ No console errors in browser

## Next Steps After Testing

Once Phase 1 is tested and working:

- ✅ Document any bugs found
- ✅ Fix any issues
- ✅ Proceed to Phase 2 enhancements
