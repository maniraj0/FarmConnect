import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-green-800 to-green-900 text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-3xl">🌾</span>
              <h3 className="text-2xl font-bold">FarmConnect</h3>
            </div>
            <p className="text-green-100 mb-4 leading-relaxed">
              Empowering farmers with AI-driven insights and real-time data for sustainable agriculture.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-green-200 hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/dashboard" className="text-green-200 hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link to="/crop-suggestion" className="text-green-200 hover:text-white transition-colors">AI Crops</Link></li>
              <li><Link to="/weather" className="text-green-200 hover:text-white transition-colors">Weather</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/farming-tips" className="text-green-200 hover:text-white transition-colors">Farming Tips</Link></li>
              <li><Link to="/mandi-prices" className="text-green-200 hover:text-white transition-colors">Market Prices</Link></li>
              <li><Link to="/loan-assistance" className="text-green-200 hover:text-white transition-colors">Loan Assistance</Link></li>
              <li><Link to="/crop-insurance" className="text-green-200 hover:text-white transition-colors">Crop Insurance</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Tools</h4>
            <ul className="space-y-2">
              <li><Link to="/soil-testing" className="text-green-200 hover:text-white transition-colors">Soil Testing</Link></li>
              <li><Link to="/equipment-rental" className="text-green-200 hover:text-white transition-colors">Equipment Rental</Link></li>
              <li><Link to="/login" className="text-green-200 hover:text-white transition-colors">Login</Link></li>
              <li><Link to="/profile" className="text-green-200 hover:text-white transition-colors">Profile</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-100">Contact</h4>
            <div className="space-y-2 text-green-200">
              <p>📧 kundan95705@gmail.com</p>
              <p>📱 +91 8603350873</p>
              <p>🌐 www.farmconnect.com</p>
            </div>
          </div>
        </div>

        <div className="border-t border-green-700 mt-8 pt-8 text-center">
          <p className="text-green-200 text-sm">
            © {currentYear} FarmConnect. All rights reserved. Made with ❤️ for farmers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;