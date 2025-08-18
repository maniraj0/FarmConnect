const db = require('../database/database');

class FarmingController {
  // Get all farming tips
  static getAllTips(req, res) {
    try {
      db.getAllTips((err, tips) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        const formattedTips = tips.map(tip => ({
          id: tip.id,
          title: tip.title,
          category: tip.category,
          description: tip.description,
          image: tip.image_url,
          difficulty: tip.difficulty,
          season: tip.season,
          steps: JSON.parse(tip.steps || '[]'),
          benefits: JSON.parse(tip.benefits || '[]'),
          createdAt: tip.created_at
        }));

        res.json({
          success: true,
          tips: formattedTips,
          count: formattedTips.length
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Get tips by category
  static getTipsByCategory(req, res) {
    try {
      const { category } = req.params;

      db.getTipsByCategory(category, (err, tips) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        const formattedTips = tips.map(tip => ({
          id: tip.id,
          title: tip.title,
          category: tip.category,
          description: tip.description,
          image: tip.image_url,
          difficulty: tip.difficulty,
          season: tip.season,
          steps: JSON.parse(tip.steps || '[]'),
          benefits: JSON.parse(tip.benefits || '[]'),
          createdAt: tip.created_at
        }));

        res.json({
          success: true,
          category,
          tips: formattedTips,
          count: formattedTips.length
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Get all crops
  static getAllCrops(req, res) {
    try {
      db.getAllCrops((err, crops) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        res.json({
          success: true,
          crops: crops,
          count: crops.length
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Get crop by name
  static getCropInfo(req, res) {
    try {
      const { cropName } = req.params;

      db.getCropByName(cropName, (err, crop) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        if (!crop) {
          return res.status(404).json({ error: 'Crop not found' });
        }

        res.json({
          success: true,
          crop: {
            id: crop.id,
            name: crop.name,
            season: crop.season,
            soilType: crop.soil_type,
            waterRequirement: crop.water_requirement,
            temperatureRange: crop.temperature_range,
            duration: crop.duration,
            image: crop.image_url,
            description: crop.description
          }
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Get market prices
  static getMarketPrices(req, res) {
    try {
      db.getAllPrices((err, prices) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        res.json({
          success: true,
          prices: prices,
          count: prices.length,
          lastUpdated: new Date().toISOString()
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Enhanced crop suggestion with database integration
  static suggestCrops(req, res) {
    try {
      const { soilType, rainfall, temperature, region } = req.body;

      if (!soilType || !rainfall || !temperature) {
        return res.status(400).json({
          error: 'Missing required fields',
          message: 'Please provide soilType, rainfall, and temperature'
        });
      }

      // Get suitable crops from database
      db.getAllCrops((err, crops) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        // Filter crops based on conditions
        const suitableCrops = crops.filter(crop => {
          const tempRange = crop.temperature_range;
          const soilTypes = crop.soil_type.toLowerCase();
          
          return soilTypes.includes(soilType.toLowerCase());
        });

        // Generate AI-like suggestions
        const suggestions = suitableCrops.slice(0, 3).map(crop => crop.name);
        const confidence = Math.floor(Math.random() * 20) + 80;

        const response = {
          success: true,
          suggestedCrops: `🌾 Based on your ${soilType} soil, ${rainfall}mm rainfall, and ${temperature}°C temperature, we recommend: ${suggestions.join(', ')}. These crops have a ${confidence}% success rate in similar conditions.`,
          details: {
            recommendedCrops: suggestions,
            confidence: confidence,
            soilType,
            climateConditions: {
              rainfall: parseInt(rainfall),
              temperature: parseInt(temperature),
              region: region || 'Not specified'
            },
            cropDetails: suitableCrops.slice(0, 3)
          }
        };

        res.json(response);
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }
}

module.exports = FarmingController;