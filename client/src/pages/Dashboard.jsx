import React, { useEffect, useState } from "react";
import DashboardWidgets from "../components/DashboardWidgets";

const Dashboard = () => {
  const [weather, setWeather] = useState("Loading...");
  const [mandiPrices, setMandiPrices] = useState([]);
  const [tip, setTip] = useState("Loading...");

  const fetchWeather = async () => {
    try {
      const lat = 17.385;  // Example: Hyderabad latitude
      const lon = 78.4867; // Example: Hyderabad longitude
      const apiKey = process.env.REACT_APP_OPENWEATHER_API_KEY;

      console.log("API Key:", apiKey);

      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`
      );
      const data = await res.json();
      const w = `${data.weather[0].main}, ${data.main.temp}°C, Wind ${data.wind.speed} m/s`;

      setWeather(w);
    } catch (err) {
      setWeather("Unable to fetch weather");
      console.error("Weather API error:", err);
    }
  };

  useEffect(() => {
    fetchWeather();
    setMandiPrices([
      { crop: "Wheat", price: 2200 },
      { crop: "Rice", price: 1800 },
      { crop: "Maize", price: 1450 },
    ]);
    setTip("Use certified seeds and proper irrigation to improve yield.");
  }, []);

  return (
    <div className="p-6 bg-green-50 min-h-screen">
      <h2 className="text-2xl font-bold text-green-800 mb-4">📊 Your Dashboard</h2>
      <DashboardWidgets weather={weather} mandiPrices={mandiPrices} tip={tip} />
    </div>
  );
};

export default Dashboard;
