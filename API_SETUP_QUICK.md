# Quick API Configuration Guide

## 🚀 Fast Setup (3 Steps)

### Step 1: Get Your Free API Key

1. **Visit**: https://openweathermap.org/api
2. **Click**: "Sign Up" (top right)
3. **Fill form**: Username, Email, Password
4. **Verify**: Check email and click verification link
5. **Get Key**: Go to https://home.openweathermap.org/api_keys
6. **Generate**: Click "Generate" → Name it "Weather App" → Copy the key

⚠️ **Wait 10-60 minutes** for the key to activate (shows "Pending" initially)

---

### Step 2: Create Configuration File

**Option A: Using the Setup Script (Easiest)**

```bash
./setup-api.sh
```

Then enter your API key when prompted.

**Option B: Manual Setup**

```bash
# Create the .env file
cd backend
nano .env  # or use your favorite editor
```

**Paste this content** (replace `YOUR_API_KEY_HERE` with your actual key):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=YOUR_API_KEY_HERE
```

**Save and exit** (Ctrl+X, then Y, then Enter if using nano)

---

### Step 3: Restart Backend Server

If your backend is running, **stop it** (Ctrl+C) and **restart**:

```bash
cd backend
npm run dev
```

You should see:

```
Connected to MongoDB
Server is running on port 5000
```

---

## ✅ Verify It Works

1. **Open frontend**: http://localhost:5173
2. **Search for a city**: Try "London" or "New York"
3. **Check**: Weather data should appear (no more error message!)

---

## 🔍 Troubleshooting

### Error: "Weather API key is not configured"

- ✅ Make sure `backend/.env` file exists
- ✅ Check `WEATHER_API_KEY` is set correctly
- ✅ Restart backend server after creating `.env`

### Error: "Invalid API key" or "401 Unauthorized"

- ⏰ Wait 10-60 minutes after creating the key
- ✅ Verify key is "Active" on OpenWeatherMap dashboard
- ✅ Check for typos or extra spaces in the API key

### Error: "City not found"

- ✅ This is normal - try a different city name
- ✅ Use common city names (e.g., "London", "New York", "Tokyo")

---

## 📝 Quick Reference

**File Location**: `backend/.env`

**Required Variables**:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/weather-app
WEATHER_API_KEY=your_key_here
```

**Get API Key**: https://openweathermap.org/api
**Check API Key Status**: https://home.openweathermap.org/api_keys

---

## 💡 Tips

- **Free Tier**: 1,000 calls/day, 60 calls/minute (perfect for testing!)
- **No Credit Card**: Free tier doesn't require payment
- **Key Activation**: New keys take 10-60 minutes to activate
- **Keep It Secret**: Never commit `.env` file to git (already in `.gitignore`)
