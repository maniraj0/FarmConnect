const express = require("express");
const cors = require("cors");
const path = require("path");
require('dotenv').config();

// Import database
const db = require('./database/database');

// Import routes
const cropSuggestionRoutes = require("./routes/cropSuggestion");
const weatherRoute = require("./routes/weather");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:3001', 'http://127.0.0.1:3001'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (for uploaded images)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'FarmConnect API v2.0 is running',
    timestamp: new Date().toISOString(),
    database: 'Connected',
    features: [
      'AI Multilingual Chatbot',
      'Real-time Mandi Prices',
      'Weather Forecasting',
      'Crop Recommendations',
      'Farming Tips Database',
      'User Management'
    ],
    version: '2.0.0'
  });
});

// API Routes
app.use("/api/weather", weatherRoute);
app.use("/api", cropSuggestionRoutes);

// API Documentation endpoint
app.get('/api/docs', (req, res) => {
  res.json({
    title: 'FarmConnect API Documentation v2.0',
    description: 'Comprehensive farming platform with AI assistance',
    version: '2.0.0',
    features: {
      'AI Chatbot': 'Multilingual farming assistant (English, Hindi, Telugu)',
      'Real-time Prices': 'Live mandi prices with alerts and trends',
      'Weather Intelligence': 'Advanced weather forecasting with farming advice',
      'Crop Recommendations': 'AI-powered crop suggestions based on conditions',
      'Expert Tips': 'Database of farming tips with images and guides',
      'User Management': 'Farmer profiles and personalized recommendations'
    },
    endpoints: {
      health: 'GET /api/health',
      weather: {
        current: 'GET /api/weather?city=CityName',
        forecast: 'GET /api/weather/forecast?city=CityName'
      },
      users: {
        register: 'POST /api/users/register',
        login: 'POST /api/users/login',
        profile: 'GET /api/users/profile (requires auth)'
      },
      farming: {
        tips: 'GET /api/farming/tips',
        tipsByCategory: 'GET /api/farming/tips/:category',
        crops: 'GET /api/farming/crops',
        cropInfo: 'GET /api/farming/crops/:cropName',
        suggestCrops: 'POST /api/farming/suggest-crops'
      },
      chatbot: {
        ask: 'POST /api/chatbot/ask',
        languages: 'GET /api/chatbot/languages',
        help: 'GET /api/chatbot/help'
      },
      mandi: {
        prices: 'GET /api/mandi/prices',
        pricesByLocation: 'GET /api/mandi/prices/:location',
        trending: 'GET /api/mandi/trending',
        alerts: 'GET /api/mandi/alerts',
        analysis: 'GET /api/mandi/analysis'
      }
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ 
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ 
    error: 'Not Found',
    message: `Route ${req.originalUrl} not found`,
    availableEndpoints: '/api/docs'
  });
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n🛑 Shutting down server...');
  db.close();
  process.exit(0);
});

module.exports = app;