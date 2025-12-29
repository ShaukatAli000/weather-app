# Weather API Setup Guide

## Current Implementation

The app is currently configured to use **OpenWeatherMap API** (free tier available).

## Option 1: OpenWeatherMap (Current - Recommended)

### Pros:

- ✅ Free tier: 1,000 calls/day, 60 calls/minute
- ✅ Good documentation
- ✅ Reliable service
- ✅ Already integrated in the code

### Setup Steps:

1. **Sign up**: Go to https://openweathermap.org/api
2. **Get API Key**:
   - Sign up for free account
   - Go to API Keys section
   - Copy your API key
3. **Add to backend/.env**:
   ```env
   WEATHER_API_KEY=your_api_key_here
   ```

### Free Tier Limits:

- 1,000 API calls per day
- 60 calls per minute
- Perfect for development and small projects

---

## Option 2: WeatherAPI.com (Alternative)

### Pros:

- ✅ Free tier: 1 million calls/month
- ✅ More generous free limits
- ✅ Simple API

### Setup Steps:

1. **Sign up**: Go to https://www.weatherapi.com/
2. **Get API Key**: Free account → Dashboard → API Key
3. **Update backend/.env**:
   ```env
   WEATHER_API_KEY=your_weatherapi_key_here
   WEATHER_API_PROVIDER=weatherapi
   ```

### Code Changes Needed:

Would need to update `backend/routes/weather.js` to use WeatherAPI endpoint format.

---

## Option 3: Open-Meteo (No API Key Required!)

### Pros:

- ✅ **No API key needed**
- ✅ Completely free
- ✅ No registration required
- ✅ Good for testing

### Cons:

- ⚠️ No API key means no rate limiting protection
- ⚠️ Less features than paid APIs

### Setup:

No setup needed! Just update the code to use Open-Meteo endpoints.

---

## Quick Comparison

| API            | Free Tier | API Key Required | Best For            |
| -------------- | --------- | ---------------- | ------------------- |
| OpenWeatherMap | 1K/day    | Yes              | Production apps     |
| WeatherAPI.com | 1M/month  | Yes              | High volume         |
| Open-Meteo     | Unlimited | No               | Testing/Development |

---

## Recommendation

**For Phase 1 Testing**: Use **OpenWeatherMap** (already integrated)

- Quick setup (just get API key)
- Reliable
- Free tier is sufficient for testing

**For Production**: Consider WeatherAPI.com if you need more calls

---

## Need Help?

If you want me to:

1. **Switch to a different API** - I can update the code
2. **Set up OpenWeatherMap** - Follow steps above
3. **Use Open-Meteo (no key)** - I can modify the code to remove API key requirement

Let me know which option you prefer!
