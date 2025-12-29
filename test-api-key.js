require('dotenv').config({ path: './backend/.env' });

const apiKey = process.env.WEATHER_API_KEY;

console.log('🔍 Testing API Key...');
console.log('Key length:', apiKey ? apiKey.length : 'NOT FOUND');
console.log(
  'Key (first 8 chars):',
  apiKey ? apiKey.substring(0, 8) + '...' : 'NOT FOUND'
);

if (!apiKey) {
  console.log('❌ API key not found in .env file');
  process.exit(1);
}

// Test the API key
const https = require('https');
const url = `https://api.openweathermap.org/data/2.5/weather?q=London&appid=${apiKey}&units=metric`;

https
  .get(url, (res) => {
    let data = '';

    res.on('data', (chunk) => {
      data += chunk;
    });

    res.on('end', () => {
      const response = JSON.parse(data);

      if (response.cod === 200) {
        console.log('✅ API Key is VALID and WORKING!');
        console.log('City:', response.name);
        console.log('Temperature:', response.main.temp + '°C');
      } else if (response.cod === 401) {
        console.log('❌ API Key is INVALID or NOT ACTIVATED');
        console.log('Message:', response.message);
        console.log('');
        console.log('📋 Next steps:');
        console.log('1. Go to: https://home.openweathermap.org/api_keys');
        console.log('2. Check if your key shows "Active" (not "Pending")');
        console.log('3. New keys take 10-60 minutes to activate');
        console.log('4. If still pending, wait and try again later');
      } else {
        console.log('⚠️  Unexpected response:', response);
      }
    });
  })
  .on('error', (err) => {
    console.log('❌ Network error:', err.message);
  });
