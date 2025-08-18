const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'farmconnect.db');

class Database {
  constructor() {
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Error opening database:', err.message);
      } else {
        console.log('📊 Connected to SQLite database');
        this.initializeTables();
      }
    });
  }

  initializeTables() {
    // Users table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        email TEXT UNIQUE NOT NULL,
        phone TEXT,
        location TEXT,
        farm_size REAL,
        primary_crop TEXT,
        experience TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Crops table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS crops (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        season TEXT,
        soil_type TEXT,
        water_requirement TEXT,
        temperature_range TEXT,
        duration TEXT,
        image_url TEXT,
        description TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Farming tips table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS farming_tips (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        category TEXT,
        description TEXT,
        image_url TEXT,
        difficulty TEXT,
        season TEXT,
        steps TEXT,
        benefits TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Market prices table
    this.db.run(`
      CREATE TABLE IF NOT EXISTS market_prices (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        market TEXT NOT NULL,
        crop TEXT NOT NULL,
        price REAL NOT NULL,
        change_percent TEXT,
        quality TEXT,
        volume TEXT,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      )
    `);

    this.seedData();
  }

  seedData() {
    // Seed crops data
    const crops = [
      {
        name: 'Rice',
        season: 'Kharif',
        soil_type: 'Alluvial, Clay',
        water_requirement: 'High (1500-2000mm)',
        temperature_range: '20-35°C',
        duration: '120-150 days',
        image_url: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        description: 'Rice is a staple food crop grown in flooded fields'
      },
      {
        name: 'Wheat',
        season: 'Rabi',
        soil_type: 'Alluvial, Black',
        water_requirement: 'Medium (450-650mm)',
        temperature_range: '15-25°C',
        duration: '120-140 days',
        image_url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
        description: 'Wheat is a major cereal grain and staple food'
      },
      {
        name: 'Cotton',
        season: 'Kharif',
        soil_type: 'Black, Red',
        water_requirement: 'Medium (500-800mm)',
        temperature_range: '25-35°C',
        duration: '180-200 days',
        image_url: 'https://images.unsplash.com/photo-1615671524827-c1fe3973b648?w=400',
        description: 'Cotton is a major cash crop used for textile production'
      }
    ];

    crops.forEach(crop => {
      this.db.run(`
        INSERT OR IGNORE INTO crops (name, season, soil_type, water_requirement, temperature_range, duration, image_url, description)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [crop.name, crop.season, crop.soil_type, crop.water_requirement, crop.temperature_range, crop.duration, crop.image_url, crop.description]);
    });

    // Seed farming tips
    const tips = [
      {
        title: 'Prevent Leaf Blight in Rice',
        category: 'Disease Control',
        description: 'Use certified seeds and avoid water stagnation. Apply recommended fungicides at early stages.',
        image_url: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
        difficulty: 'Beginner',
        season: 'Monsoon',
        steps: JSON.stringify(['Use certified disease-resistant varieties', 'Maintain proper drainage', 'Apply copper-based fungicides', 'Remove infected debris']),
        benefits: JSON.stringify(['Reduces crop loss by 80%', 'Improves grain quality', 'Increases yield'])
      },
      {
        title: 'Organic Soil Management',
        category: 'Soil Management',
        description: 'Improve soil health naturally using organic methods and sustainable practices.',
        image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
        difficulty: 'Intermediate',
        season: 'All Seasons',
        steps: JSON.stringify(['Test soil pH regularly', 'Add organic compost', 'Practice crop rotation', 'Use cover crops']),
        benefits: JSON.stringify(['Improves soil fertility', 'Reduces chemical dependency', 'Increases water retention'])
      }
    ];

    tips.forEach(tip => {
      this.db.run(`
        INSERT OR IGNORE INTO farming_tips (title, category, description, image_url, difficulty, season, steps, benefits)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [tip.title, tip.category, tip.description, tip.image_url, tip.difficulty, tip.season, tip.steps, tip.benefits]);
    });

    // Seed market prices
    const prices = [
      { market: 'Delhi', crop: 'Wheat', price: 2200, change_percent: '+5%', quality: 'Grade A', volume: '5000 tons' },
      { market: 'Mumbai', crop: 'Rice', price: 1800, change_percent: '-2%', quality: 'Grade A', volume: '3200 tons' },
      { market: 'Bangalore', crop: 'Cotton', price: 5600, change_percent: '+12%', quality: 'Premium', volume: '800 tons' }
    ];

    prices.forEach(price => {
      this.db.run(`
        INSERT OR REPLACE INTO market_prices (market, crop, price, change_percent, quality, volume)
        VALUES (?, ?, ?, ?, ?, ?)
      `, [price.market, price.crop, price.price, price.change_percent, price.quality, price.volume]);
    });
  }

  // User operations
  createUser(userData, callback) {
    const { name, email, phone, location, farm_size, primary_crop, experience } = userData;
    this.db.run(`
      INSERT INTO users (name, email, phone, location, farm_size, primary_crop, experience)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [name, email, phone, location, farm_size, primary_crop, experience], callback);
  }

  getUserByEmail(email, callback) {
    this.db.get('SELECT * FROM users WHERE email = ?', [email], callback);
  }

  // Crop operations
  getAllCrops(callback) {
    this.db.all('SELECT * FROM crops ORDER BY name', callback);
  }

  getCropByName(name, callback) {
    this.db.get('SELECT * FROM crops WHERE name = ?', [name], callback);
  }

  // Farming tips operations
  getAllTips(callback) {
    this.db.all('SELECT * FROM farming_tips ORDER BY created_at DESC', callback);
  }

  getTipsByCategory(category, callback) {
    this.db.all('SELECT * FROM farming_tips WHERE category = ? ORDER BY created_at DESC', [category], callback);
  }

  // Market prices operations
  getAllPrices(callback) {
    this.db.all('SELECT * FROM market_prices ORDER BY updated_at DESC', callback);
  }

  updatePrice(market, crop, price, change_percent, callback) {
    this.db.run(`
      UPDATE market_prices 
      SET price = ?, change_percent = ?, updated_at = CURRENT_TIMESTAMP
      WHERE market = ? AND crop = ?
    `, [price, change_percent, market, crop], callback);
  }

  close() {
    this.db.close((err) => {
      if (err) {
        console.error('Error closing database:', err.message);
      } else {
        console.log('Database connection closed');
      }
    });
  }
}

module.exports = new Database();