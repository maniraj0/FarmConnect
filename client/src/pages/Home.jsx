import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [stats, setStats] = useState({ farmers: 0, crops: 0, success: 0 });

  const heroSlides = [
    {
      title: "AI-Powered Crop Intelligence",
      subtitle: "Get personalized crop recommendations based on soil, weather, and market data",
      image: "🌱",
      color: "from-green-600 to-emerald-600"
    },
    {
      title: "Real-Time Market Insights", 
      subtitle: "Stay updated with live mandi prices and market trends",
      image: "📈",
      color: "from-blue-600 to-cyan-600"
    },
    {
      title: "Weather-Smart Farming",
      subtitle: "Make informed decisions with accurate weather forecasts", 
      image: "🌤️",
      color: "from-orange-500 to-yellow-500"
    }
  ];

  const features = [
    { icon: "🤖", title: "AI Crop Suggestions", desc: "Smart recommendations based on your farm conditions", link: "/crop-suggestion" },
    { icon: "💹", title: "Live Mandi Prices", desc: "Real-time market prices for better selling decisions", link: "/mandi-prices" },
    { icon: "🌦️", title: "Weather Forecast", desc: "7-day weather predictions for your location", link: "/weather" },
    { icon: "📚", title: "Expert Tips", desc: "Professional farming advice and best practices", link: "/farming-tips" },
    { icon: "📊", title: "Smart Dashboard", desc: "All your farming data in one place", link: "/dashboard" },
    { icon: "👨🌾", title: "Farmer Community", desc: "Connect with fellow farmers and experts", link: "/login" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({ farmers: 10000, crops: 150, success: 95 });
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="bg-gradient-to-br from-green-50 to-blue-50 min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className={`bg-gradient-to-r ${heroSlides[currentSlide].color} text-white py-20 px-4 transition-all duration-1000`}>
          <div className="max-w-6xl mx-auto text-center">
            <div className="text-8xl mb-6 animate-bounce">{heroSlides[currentSlide].image}</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              {heroSlides[currentSlide].title}
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              {heroSlides[currentSlide].subtitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/dashboard"
                className="bg-white text-gray-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
              >
                🚀 Get Started
              </Link>
              <Link
                to="/crop-suggestion"
                className="border-2 border-white text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-white hover:text-gray-800 transition-all duration-300"
              >
                🤖 Try AI Suggestions
              </Link>
            </div>
          </div>
        </div>
        
        {/* Slide Indicators */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'bg-white' : 'bg-white/50'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-green-600 mb-2">{stats.farmers.toLocaleString()}+</div>
              <div className="text-gray-600 text-lg">Happy Farmers</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-blue-600 mb-2">{stats.crops}+</div>
              <div className="text-gray-600 text-lg">Crop Varieties</div>
            </div>
            <div className="transform hover:scale-105 transition-transform">
              <div className="text-4xl font-bold text-orange-600 mb-2">{stats.success}%</div>
              <div className="text-gray-600 text-lg">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Everything You Need for Smart Farming</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive tools and insights to maximize your agricultural success
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl border border-gray-100 hover:border-green-200 transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3 group-hover:text-green-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
                <div className="mt-4 text-green-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                  Learn More →
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Farming?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of farmers who are already using FarmConnect to increase their yields and profits.
          </p>
          <Link
            to="/login"
            className="bg-white text-green-800 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg inline-block"
          >
            🌾 Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;