const db = require('../database/database');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'farmconnect_secret_key';

class UserController {
  // Register new user
  static async register(req, res) {
    try {
      const { name, email, phone, location, farmSize, cropInterest, experience } = req.body;

      // Check if user already exists
      db.getUserByEmail(email, (err, existingUser) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        if (existingUser) {
          return res.status(400).json({ error: 'User already exists with this email' });
        }

        // Create new user
        const userData = {
          name,
          email,
          phone,
          location,
          farm_size: parseFloat(farmSize) || 0,
          primary_crop: cropInterest,
          experience
        };

        db.createUser(userData, function(err) {
          if (err) {
            return res.status(500).json({ error: 'Failed to create user', details: err.message });
          }

          // Generate JWT token
          const token = jwt.sign(
            { userId: this.lastID, email },
            JWT_SECRET,
            { expiresIn: '7d' }
          );

          res.status(201).json({
            message: 'User registered successfully',
            user: {
              id: this.lastID,
              name,
              email,
              location,
              farmSize,
              cropInterest,
              experience
            },
            token
          });
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Login user
  static async login(req, res) {
    try {
      const { email } = req.body;

      db.getUserByEmail(email, (err, user) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        // Generate JWT token
        const token = jwt.sign(
          { userId: user.id, email: user.email },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        res.json({
          message: 'Login successful',
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            location: user.location,
            farmSize: user.farm_size,
            cropInterest: user.primary_crop,
            experience: user.experience
          },
          token
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }

  // Get user profile
  static async getProfile(req, res) {
    try {
      const { email } = req.user;

      db.getUserByEmail(email, (err, user) => {
        if (err) {
          return res.status(500).json({ error: 'Database error', details: err.message });
        }

        if (!user) {
          return res.status(404).json({ error: 'User not found' });
        }

        res.json({
          user: {
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            location: user.location,
            farmSize: user.farm_size,
            cropInterest: user.primary_crop,
            experience: user.experience,
            joinDate: user.created_at
          }
        });
      });
    } catch (error) {
      res.status(500).json({ error: 'Server error', details: error.message });
    }
  }
}

module.exports = UserController;