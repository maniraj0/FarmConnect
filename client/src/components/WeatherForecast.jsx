// src/components/WeatherForecast.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";

const WeatherForecast = () => {
  const [weather, setWeather] = useState(null);
  const city = "Hyderabad"; // You can later make this dynamic

  useEffect(() => {
    axios.get(`http://localhost:5000/api/weather?city=${city}`)
      .then(res => setWeather(res.data))
      .catch(err => console.error("Weather API Error:", err));
  }, []);

  return (
    <div className="p-6 bg-white rounded-xl shadow mt-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold text-green-800 mb-4">
        🌤 Weather Forecast - {city}
      </h2>
      {weather ? (
        <div className="text-gray-700">
          <p><strong>Temperature:</strong> {weather.temperature}°C</p>
          <p><strong>Humidity:</strong> {weather.humidity}%</p>
          <p><strong>Condition:</strong> {weather.description}</p>
        </div>
      ) : (
        <p>Loading weather data...</p>
      )}
    </div>
  );
};

export default WeatherForecast;
