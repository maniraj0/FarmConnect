const express = require("express");
const cors = require("cors");
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'FarmConnect API is running',
    version: '1.0.0'
  });
});

// Weather API
app.get('/api/weather', (req, res) => {
  const { city = "Delhi" } = req.query;
  res.json({
    temperature: 25 + Math.floor(Math.random() * 10),
    humidity: 60 + Math.floor(Math.random() * 20),
    description: "Clear sky",
    city: city
  });
});

// Crop suggestion API
app.post('/api/suggest-crops', (req, res) => {
  const { soilType, rainfall, temperature } = req.body;
  let suggestedCrops = "🌾 Try growing Rice, Maize, or Cotton based on your input.";
  
  if (soilType === "Black" && temperature > 30) {
    suggestedCrops = "🌿 Suitable crops: Cotton, Soybean, and Millets.";
  } else if (soilType === "Alluvial" && rainfall > 100) {
    suggestedCrops = "🌾 Go with Rice, Sugarcane, and Jute.";
  }
  
  res.json({ suggestedCrops });
});

// Mandi prices API
app.get('/api/mandi/prices', (req, res) => {
  const prices = [
    { crop: 'Wheat', price: 2200, market: 'Delhi', change: '+2.5%' },
    { crop: 'Rice', price: 1800, market: 'Mumbai', change: '-1.2%' },
    { crop: 'Cotton', price: 5600, market: 'Bangalore', change: '+5.8%' }
  ];
  res.json({ success: true, prices });
});

app.listen(PORT, () => {
  console.log(`🚀 FarmConnect Server running on port ${PORT}`);
  console.log(`📡 Health Check: http://localhost:${PORT}/api/health`);
});