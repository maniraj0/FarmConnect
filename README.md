# 🌾 FarmConnect - Smart Farming Platform

## 🚀 Quick Start

### Server Setup
```bash
cd server
npm install
cp .env.example .env
# Add your API keys to .env
npm start
```

### Client Setup
```bash
cd client
npm install
npm start
```

## 🌐 Live Demo
- **Landing Page**: Open `loading.html` in browser
- **Full App**: http://localhost:3000
- **API**: http://localhost:5000/api/health

## 📱 Features
- 🤖 AI Crop Recommendations
- 📈 Real-time Market Prices
- 🌐 Hindi & Telugu Support
- 💰 Loan Assistance
- 🛡️ Crop Insurance
- 🚜 Equipment Rental

## 🔧 Environment Variables
Create `server/.env` with:
```
OPENAI_API_KEY=your_key_here
OPENWEATHER_API_KEY=your_key_here
```

## 📊 API Endpoints
- `GET /api/health` - Server status
- `GET /api/weather` - Weather data
- `POST /api/suggest-crops` - Crop recommendations
- `GET /api/mandi/prices` - Market prices

Made with ❤️ for farmers 🌾
