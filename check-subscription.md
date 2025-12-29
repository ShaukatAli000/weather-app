# API Key Shows Active But Still Invalid

## Possible Issues:

1. **Free Tier Subscription Not Activated**

   - Even if the key shows "Active", you might need to activate your free subscription
   - Go to: https://openweathermap.org/api
   - Make sure you've completed the free signup process

2. **Key Just Activated (Propagation Delay)**

   - Sometimes there's a 5-10 minute delay after activation
   - Wait a few minutes and try again

3. **Subscription Plan Issue**
   - Check your subscription at: https://home.openweathermap.org/subscriptions
   - Make sure you have an active subscription (even free tier)

## Solutions to Try:

### Option 1: Regenerate the API Key

1. Go to: https://home.openweathermap.org/api_keys
2. Delete the current key (or create a new one)
3. Generate a new key
4. Wait 10-60 minutes for activation
5. Update `backend/.env` with the new key
6. Restart backend

### Option 2: Check Subscription Status

1. Go to: https://home.openweathermap.org/subscriptions
2. Verify you have an active subscription
3. If not, subscribe to the free tier

### Option 3: Verify Account Email

1. Make sure your email is verified
2. Check spam folder for activation emails

### Option 4: Contact Support

If none of the above works:

- OpenWeatherMap Support: https://openweathermap.org/faq
- They can check your account status
