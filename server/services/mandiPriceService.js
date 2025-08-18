const cron = require('node-cron');
const db = require('../database/database');

class MandiPriceService {
  constructor() {
    this.realTimeData = new Map();
    this.initializeRealTimeUpdates();
  }

  // Simulate real-time price updates
  initializeRealTimeUpdates() {
    // Update prices every 30 minutes
    cron.schedule('*/30 * * * *', () => {
      this.updatePrices();
    });

    // Initialize with current data
    this.updatePrices();
  }

  updatePrices() {
    const markets = [
      'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad',
      'Jaipur', 'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Bhopal', 'Visakhapatnam', 'Coimbatore'
    ];

    const crops = [
      { name: 'Wheat', basePrice: 2200, volatility: 0.1 },
      { name: 'Rice', basePrice: 1800, volatility: 0.08 },
      { name: 'Cotton', basePrice: 5600, volatility: 0.15 },
      { name: 'Sugarcane', basePrice: 280, volatility: 0.05 },
      { name: 'Soybean', basePrice: 3800, volatility: 0.12 },
      { name: 'Maize', basePrice: 1450, volatility: 0.09 },
      { name: 'Tomato', basePrice: 1200, volatility: 0.25 },
      { name: 'Onion', basePrice: 900, volatility: 0.20 },
      { name: 'Potato', basePrice: 800, volatility: 0.18 },
      { name: 'Groundnut', basePrice: 4200, volatility: 0.11 }
    ];

    const qualities = ['Grade A', 'Grade B', 'Premium', 'Standard'];

    // Generate realistic price updates
    markets.forEach(market => {
      crops.forEach(crop => {
        const priceChange = (Math.random() - 0.5) * 2 * crop.volatility;
        const newPrice = Math.round(crop.basePrice * (1 + priceChange));
        const changePercent = priceChange > 0 ? `+${(priceChange * 100).toFixed(1)}%` : `${(priceChange * 100).toFixed(1)}%`;
        const quality = qualities[Math.floor(Math.random() * qualities.length)];
        const volume = `${Math.floor(Math.random() * 5000) + 500} tons`;

        // Update database
        db.updatePrice(market, crop.name, newPrice, changePercent, (err) => {
          if (err) console.error('Price update error:', err);
        });

        // Store in real-time cache
        const key = `${market}-${crop.name}`;
        this.realTimeData.set(key, {
          market,
          crop: crop.name,
          price: newPrice,
          change: changePercent,
          quality,
          volume,
          lastUpdated: new Date().toISOString(),
          trend: priceChange > 0 ? 'up' : 'down'
        });
      });
    });

    console.log(`📈 Updated prices for ${markets.length} markets and ${crops.length} crops`);
  }

  // Get prices by location (nearby markets)
  getPricesByLocation(userLocation) {
    const locationMarkets = {
      'Delhi': ['Delhi', 'Gurgaon', 'Faridabad', 'Ghaziabad'],
      'Mumbai': ['Mumbai', 'Pune', 'Nashik', 'Aurangabad'],
      'Bangalore': ['Bangalore', 'Mysore', 'Hubli', 'Mangalore'],
      'Chennai': ['Chennai', 'Coimbatore', 'Madurai', 'Salem'],
      'Hyderabad': ['Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar'],
      'Kolkata': ['Kolkata', 'Durgapur', 'Asansol', 'Siliguri']
    };

    const nearbyMarkets = locationMarkets[userLocation] || ['Delhi', 'Mumbai', 'Bangalore'];
    const prices = [];

    nearbyMarkets.forEach(market => {
      for (const [key, data] of this.realTimeData.entries()) {
        if (data.market === market) {
          prices.push(data);
        }
      }
    });

    return prices.sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
  }

  // Get trending crops (highest price changes)
  getTrendingCrops() {
    const trends = [];
    const cropTrends = new Map();

    for (const [key, data] of this.realTimeData.entries()) {
      const changeValue = parseFloat(data.change.replace('%', ''));
      if (!cropTrends.has(data.crop)) {
        cropTrends.set(data.crop, []);
      }
      cropTrends.get(data.crop).push(changeValue);
    }

    for (const [crop, changes] of cropTrends.entries()) {
      const avgChange = changes.reduce((a, b) => a + b, 0) / changes.length;
      trends.push({
        crop,
        avgChange: avgChange.toFixed(1),
        trend: avgChange > 0 ? 'up' : 'down',
        markets: changes.length
      });
    }

    return trends.sort((a, b) => Math.abs(b.avgChange) - Math.abs(a.avgChange)).slice(0, 10);
  }

  // Get price alerts for farmers
  getPriceAlerts(userCrops = []) {
    const alerts = [];
    const threshold = 5; // 5% change threshold

    for (const [key, data] of this.realTimeData.entries()) {
      const changeValue = Math.abs(parseFloat(data.change.replace('%', '')));
      
      if (changeValue >= threshold && (userCrops.length === 0 || userCrops.includes(data.crop))) {
        alerts.push({
          type: data.trend === 'up' ? 'price_increase' : 'price_decrease',
          crop: data.crop,
          market: data.market,
          change: data.change,
          currentPrice: data.price,
          message: `${data.crop} prices ${data.trend === 'up' ? 'increased' : 'decreased'} by ${data.change} in ${data.market}`,
          timestamp: data.lastUpdated,
          severity: changeValue >= 10 ? 'high' : 'medium'
        });
      }
    }

    return alerts.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }

  // Get market analysis
  getMarketAnalysis() {
    const analysis = {
      totalMarkets: new Set([...this.realTimeData.values()].map(d => d.market)).size,
      totalCrops: new Set([...this.realTimeData.values()].map(d => d.crop)).size,
      priceIncreases: 0,
      priceDecreases: 0,
      stablePrices: 0,
      highestGainer: null,
      highestLoser: null,
      lastUpdated: new Date().toISOString()
    };

    let maxGain = -Infinity;
    let maxLoss = Infinity;

    for (const [key, data] of this.realTimeData.entries()) {
      const changeValue = parseFloat(data.change.replace('%', ''));
      
      if (changeValue > 0.5) analysis.priceIncreases++;
      else if (changeValue < -0.5) analysis.priceDecreases++;
      else analysis.stablePrices++;

      if (changeValue > maxGain) {
        maxGain = changeValue;
        analysis.highestGainer = { ...data, changeValue };
      }

      if (changeValue < maxLoss) {
        maxLoss = changeValue;
        analysis.highestLoser = { ...data, changeValue };
      }
    }

    return analysis;
  }

  // Get all current prices
  getAllPrices() {
    return Array.from(this.realTimeData.values())
      .sort((a, b) => new Date(b.lastUpdated) - new Date(a.lastUpdated));
  }
}

module.exports = new MandiPriceService();