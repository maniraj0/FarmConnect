// src/components/DashboardWidgets.jsx
import React from "react";
import { Link } from "react-router-dom";


const DashboardWidgets = ({ weather, mandiPrices, tip }) => {
  return (
    <div className="grid gap-6 md:grid-cols-3 mt-8">
  {/* Weather Widget */}
  <div className="bg-white rounded-xl shadow p-4 border border-green-100">
    <Link to="/weather">
      <h3 className="text-lg font-semibold text-green-800 mb-2 hover:underline">🌤 Weather</h3>
    </Link>
    <p>{weather}</p>
  </div>

  {/* Mandi Prices Widget */}
  <div className="bg-white rounded-xl shadow p-4 border border-green-100">
    <Link to="/mandi-prices">
      <h3 className="text-lg font-semibold text-green-800 mb-2 hover:underline">💹 Mandi Prices</h3>
    </Link>
    <ul className="text-sm">
      {mandiPrices.map((item, i) => (
        <li key={i}>
          {item.crop}: ₹{item.price}/quintal
        </li>
      ))}
    </ul>
  </div>

  {/* Crop Tip Widget */}
  <div className="bg-white rounded-xl shadow p-4 border border-green-100">
    <Link to="/crop-tips">
      <h3 className="text-lg font-semibold text-green-800 mb-2 hover:underline">🌱 Crop Tip</h3>
    </Link>
    <p>{tip}</p>
  </div>
</div>

  );
};

export default DashboardWidgets;
