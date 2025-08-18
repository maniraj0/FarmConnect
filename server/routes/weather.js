// server/routes/weather.js
const express = require("express");
const axios = require("axios");
const router = express.Router();

const OPENWEATHER_API_KEY = process.env.OPENWEATHER_API_KEY; // store in .env

router.get("/", async (req, res) => {
  const { city = "Delhi" } = req.query;

  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${OPENWEATHER_API_KEY}&units=metric`
    );

    const { temp, humidity } = response.data.main;
    const description = response.data.weather[0].description;

    res.json({
      temperature: temp,
      humidity,
      description,
      city: response.data.name,
    });
  } catch (err) {
    res.status(500).json({ error: "Weather API failed", details: err.message });
  }
});

module.exports = router;
