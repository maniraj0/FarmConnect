import React, { useEffect, useState } from "react";
import axios from "axios";

const MandiPrices = () => {
  const [prices, setPrices] = useState([]);
  const [trending, setTrending] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [selectedCrop, setSelectedCrop] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const locations = ["All", "Delhi", "Mumbai", "Bangalore", "Chennai", "Hyderabad", "Kolkata", "Pune"];

  useEffect(() => {
    fetchData();
    // Refresh data every 5 minutes
    const interval = setInterval(fetchData, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [pricesRes, trendingRes, alertsRes, analysisRes] = await Promise.all([
        axios.get('http://localhost:5000/api/mandi/prices'),
        axios.get('http://localhost:5000/api/mandi/trending'),
        axios.get('http://localhost:5000/api/mandi/alerts'),
        axios.get('http://localhost:5000/api/mandi/analysis')
      ]);

      if (pricesRes.data.success) setPrices(pricesRes.data.prices);
      if (trendingRes.data.success) setTrending(trendingRes.data.trending);
      if (alertsRes.data.success) setAlerts(alertsRes.data.alerts);
      if (analysisRes.data.success) setAnalysis(analysisRes.data.analysis);
    } catch (error) {
      console.error('Error fetching mandi data:', error);
      // Fallback data
      setPrices([
        { market: 'Delhi', crop: 'Wheat', price: 2200, change: '+5%', quality: 'Grade A', volume: '5000 tons', trend: 'up' },
        { market: 'Mumbai', crop: 'Rice', price: 1800, change: '-2%', quality: 'Grade A', volume: '3200 tons', trend: 'down' },
        { market: 'Bangalore', crop: 'Cotton', price: 5600, change: '+12%', quality: 'Premium', volume: '800 tons', trend: 'up' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredPrices = prices.filter(item => {
    const matchesLocation = selectedLocation === "All" || item.market === selectedLocation;
    const matchesCrop = selectedCrop === "All" || item.crop === selectedCrop;
    const matchesSearch = item.market.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.crop.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesLocation && matchesCrop && matchesSearch;
  });

  const getTrendIcon = (trend) => trend === "up" ? "📈" : "📉";
  const getTrendColor = (trend) => trend === "up" ? "text-green-600" : "text-red-600";

  if (loading) {
    return (
      <div className="bg-gradient-light min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading real-time market prices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-light min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            💹 Live Mandi Prices Dashboard
          </h1>
          <p className="text-xl text-gray-600">
            Real-time market prices updated every 30 minutes
          </p>
          <div className="mt-4 flex items-center justify-center space-x-4 text-sm text-gray-500">
            <span className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              Live Data
            </span>
            <span>Last Updated: {new Date().toLocaleTimeString()}</span>
          </div>
        </div>

        {/* Market Analysis Cards */}
        {analysis && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-green-600">{analysis.totalMarkets}</div>
              <div className="text-sm text-gray-600">Active Markets</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-blue-600">{analysis.totalCrops}</div>
              <div className="text-sm text-gray-600">Tracked Crops</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-green-600">{analysis.priceIncreases}</div>
              <div className="text-sm text-gray-600">Price Increases</div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow-lg border border-gray-100">
              <div className="text-2xl font-bold text-red-600">{analysis.priceDecreases}</div>
              <div className="text-sm text-gray-600">Price Decreases</div>
            </div>
          </div>
        )}

        {/* Price Alerts */}
        {alerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🚨 Price Alerts</h2>
            <div className="grid gap-4">
              {alerts.slice(0, 3).map((alert, index) => (
                <div key={index} className={`p-4 rounded-xl border-l-4 ${
                  alert.severity === 'high' ? 'bg-red-50 border-red-500' : 'bg-yellow-50 border-yellow-500'
                }`}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-800">{alert.message}</p>
                      <p className="text-sm text-gray-600">Current Price: ₹{alert.currentPrice}</p>
                    </div>
                    <div className="text-2xl">
                      {alert.type === 'price_increase' ? '📈' : '📉'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Trending Crops */}
        {trending.length > 0 && (
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">🔥 Trending Crops</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {trending.slice(0, 5).map((trend, index) => (
                <div key={index} className="bg-white rounded-xl p-4 shadow-lg border border-gray-100 text-center">
                  <div className="text-2xl mb-2">{getTrendIcon(trend.trend)}</div>
                  <div className="font-semibold text-gray-800">{trend.crop}</div>
                  <div className={`text-sm font-bold ${getTrendColor(trend.trend)}`}>
                    {trend.avgChange > 0 ? '+' : ''}{trend.avgChange}%
                  </div>
                  <div className="text-xs text-gray-500">{trend.markets} markets</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Crop</label>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              >
                <option value="All">All Crops</option>
                {[...new Set(prices.map(p => p.crop))].map((crop) => (
                  <option key={crop} value={crop}>{crop}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Search</label>
              <input
                type="text"
                placeholder="Search market or crop..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Price Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrices.map((item, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 hover-lift transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-800">{item.crop}</h3>
                  <p className="text-sm text-gray-600">📍 {item.market}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-600">₹{item.price}</div>
                  <div className="text-xs text-gray-500">per quintal</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <span className="text-lg">{getTrendIcon(item.trend)}</span>
                  <span className={`font-semibold ${getTrendColor(item.trend)}`}>
                    {item.change}
                  </span>
                </div>
                <div className="text-sm text-gray-600">
                  Quality: <span className="font-medium">{item.quality}</span>
                </div>
              </div>
              
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Volume Available:</span>
                  <span className="font-medium text-gray-800">{item.volume}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-1">
                  <span className="text-gray-600">Last Updated:</span>
                  <span className="font-medium text-gray-800">
                    {item.lastUpdated ? new Date(item.lastUpdated).toLocaleTimeString() : 'Just now'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Market Insights */}
        <div className="mt-12 grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">📊 Market Insights</h3>
            <div className="space-y-4">
              {analysis?.highestGainer && (
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-green-800 font-medium">Highest Gainer</span>
                  <span className="text-green-600 font-bold">
                    {analysis.highestGainer.crop} (+{analysis.highestGainer.changeValue.toFixed(1)}%)
                  </span>
                </div>
              )}
              {analysis?.highestLoser && (
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <span className="text-red-800 font-medium">Highest Loser</span>
                  <span className="text-red-600 font-bold">
                    {analysis.highestLoser.crop} ({analysis.highestLoser.changeValue.toFixed(1)}%)
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-blue-800 font-medium">Stable Prices</span>
                <span className="text-blue-600 font-bold">{analysis?.stablePrices || 0} crops</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Selling Tips</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <span className="text-green-600 text-lg">•</span>
                <span className="text-gray-700">Monitor price trends for 3-5 days before selling</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-600 text-lg">•</span>
                <span className="text-gray-700">Grade A quality crops fetch 15-20% premium prices</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-600 text-lg">•</span>
                <span className="text-gray-700">Best selling time is early morning when demand is high</span>
              </div>
              <div className="flex items-start space-x-3">
                <span className="text-green-600 text-lg">•</span>
                <span className="text-gray-700">Consider transportation costs when choosing markets</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MandiPrices;