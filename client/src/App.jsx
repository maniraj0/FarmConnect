import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Analytics from "./utils/analytics";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AIChatbot from "./components/AIChatbot";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import CropSuggestion from "./pages/CropSuggestion";
import WeatherForecast from "./components/WeatherForecast";
import MandiPrices from "./pages/MandiPrices"; 
import CropTips from "./pages/CropTips"; 
import FarmingTips from "./pages/FarmingTips";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import LoanAssistance from "./pages/LoanAssistance";
import CropInsurance from "./pages/CropInsurance";
import SoilTesting from "./pages/SoilTesting";
import EquipmentRental from "./pages/EquipmentRental";

function AnalyticsTracker() {
  const location = useLocation();
  
  useEffect(() => {
    Analytics.trackPageView(location.pathname);
  }, [location]);
  
  return null;
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <AnalyticsTracker />
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/crop-suggestion" element={<CropSuggestion />} />
            <Route path="/weather" element={<WeatherForecast />} />
            <Route path="/mandi-prices" element={<MandiPrices />} />
            <Route path="/crop-tips" element={<CropTips />} />
            <Route path="/farming-tips" element={<FarmingTips />} />
            <Route path="/loan-assistance" element={<LoanAssistance />} />
            <Route path="/crop-insurance" element={<CropInsurance />} />
            <Route path="/soil-testing" element={<SoilTesting />} />
            <Route path="/equipment-rental" element={<EquipmentRental />} />
            <Route path="/login" element={<Login />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
        <Footer />
        <AIChatbot />
      </div>
    </Router>
  );
}

export default App;