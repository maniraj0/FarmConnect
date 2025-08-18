require('dotenv').config();

const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  
  // Database
  database: {
    path: './database/farmconnect.db'
  },
  
  // JWT
  jwt: {
    secret: process.env.JWT_SECRET || 'farmconnect_secret_key',
    expiresIn: '7d'
  },
  
  // API Keys
  openWeatherApiKey: process.env.OPENWEATHER_API_KEY,
  openAiApiKey: process.env.OPENAI_API_KEY,
  
  // CORS
  cors: {
    origin: ['http://localhost:3001', 'http://127.0.0.1:3001'],
    credentials: true
  },
  
  // File Upload
  upload: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/jpg']
  }
};

module.exports = config;