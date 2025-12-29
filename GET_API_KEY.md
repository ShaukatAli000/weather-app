# How to Get OpenWeatherMap API Key (Free)

## Step-by-Step Guide

### Step 1: Sign Up for Free Account

1. Go to: **https://openweathermap.org/api**
2. Click **"Sign Up"** or **"Sign In"** (top right)
3. Fill in the registration form:
   - Username
   - Email
   - Password
   - Accept terms
4. Click **"Create Account"**

### Step 2: Verify Your Email

1. Check your email inbox
2. Click the verification link from OpenWeatherMap
3. Your account will be activated

### Step 3: Get Your API Key

1. After logging in, go to: **https://home.openweathermap.org/api_keys**
2. You'll see a section called **"API keys"**
3. If no key exists, click **"Generate"** or **"Create Key"**
4. Give it a name (e.g., "Weather App")
5. Click **"Generate"**
6. **Copy your API key** (it looks like: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`)

### Step 4: Wait for Activation (Important!)

⚠️ **New API keys take 10-60 minutes to activate!**

- The key will show as "Pending" initially
- Wait 10-60 minutes, then refresh the page
- When it shows "Active", you can use it

### Step 5: Add to Your Project

1. Create `backend/.env` file
2. Add your API key:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/weather-app
   WEATHER_API_KEY=your_actual_api_key_here
   ```

## Free Tier Limits

- ✅ **1,000 API calls per day**
- ✅ **60 calls per minute**
- ✅ Perfect for development and testing
- ✅ No credit card required

## Troubleshooting

### "Invalid API Key" Error

- Wait 10-60 minutes after creating the key
- Make sure you copied the entire key (no spaces)
- Check for typos in `backend/.env`

### "401 Unauthorized" Error

- API key might not be activated yet
- Verify the key on OpenWeatherMap dashboard
- Make sure `WEATHER_API_KEY` is set correctly in `.env`

### "429 Too Many Requests"

- You've exceeded the free tier limit (60 calls/minute)
- Wait a minute and try again

## Quick Links

- **Sign Up**: https://openweathermap.org/api
- **API Keys Dashboard**: https://home.openweathermap.org/api_keys
- **Documentation**: https://openweathermap.org/api
