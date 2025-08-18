import React, { useState, useEffect } from "react";
import axios from "axios";

const FarmingTips = () => {
  const [tips, setTips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = ["All", "Disease Control", "Soil Management", "Water Management", "Pest Control"];

  useEffect(() => {
    fetchTips();
  }, []);

  const fetchTips = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/farming/tips');
      if (response.data.success) {
        setTips(response.data.tips);
      }
    } catch (error) {
      console.error('Error fetching tips:', error);
      // Fallback data
      setTips([
        {
          id: 1,
          title: "Prevent Leaf Blight in Rice",
          category: "Disease Control",
          description: "Use certified seeds and avoid water stagnation. Apply recommended fungicides at early stages of infection.",
          image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400",
          difficulty: "Beginner",
          season: "Monsoon",
          steps: [
            "Use certified disease-resistant rice varieties",
            "Maintain proper water drainage in fields",
            "Apply copper-based fungicides preventively",
            "Remove infected plant debris immediately"
          ],
          benefits: ["Reduces crop loss by 80%", "Improves grain quality", "Increases yield"]
        },
        {
          id: 2,
          title: "Organic Soil Management",
          category: "Soil Management",
          description: "Improve soil health naturally using organic methods and sustainable practices.",
          image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400",
          difficulty: "Intermediate",
          season: "All Seasons",
          steps: [
            "Test soil pH regularly every 6 months",
            "Add organic compost 2-3 times per year",
            "Practice 3-4 crop rotation cycle",
            "Use cover crops during off-season"
          ],
          benefits: ["Improves soil fertility", "Reduces chemical dependency", "Increases water retention"]
        },
        {
          id: 3,
          title: "Water-Efficient Drip Irrigation",
          category: "Water Management",
          description: "Install drip irrigation systems to save water and improve crop yield. Reduces water usage by 40-50%.",
          image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400",
          difficulty: "Advanced",
          season: "All Seasons",
          steps: [
            "Design irrigation layout based on crop spacing",
            "Install main and sub-main pipelines",
            "Set up drippers at optimal spacing",
            "Install timer and pressure regulators"
          ],
          benefits: ["Saves 40-50% water", "Reduces weed growth", "Improves fertilizer efficiency"]
        },
        {
          id: 4,
          title: "Integrated Pest Management",
          category: "Pest Control",
          description: "Combine biological, cultural, and chemical methods for effective pest control while minimizing environmental impact.",
          image: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400",
          difficulty: "Intermediate",
          season: "All Seasons",
          steps: [
            "Monitor pest populations regularly",
            "Use beneficial insects as natural predators",
            "Apply targeted pesticides only when needed",
            "Maintain field hygiene and crop rotation"
          ],
          benefits: ["Reduces pesticide resistance", "Protects beneficial insects", "Cost-effective solution"]
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const filteredTips = tips.filter(tip => {
    const matchesCategory = selectedCategory === "All" || tip.category === selectedCategory;
    const matchesSearch = tip.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tip.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner": return "bg-green-100 text-green-800";
      case "Intermediate": return "bg-yellow-100 text-yellow-800";
      case "Advanced": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  if (loading) {
    return (
      <div className="bg-gradient-light min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading farming tips...</p>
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
            📚 Expert Farming Tips & Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn from agricultural experts and improve your farming practices with proven techniques and solutions
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 border border-gray-100">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    selectedCategory === category
                      ? 'bg-green-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
            <div className="flex items-center space-x-4">
              <input
                type="text"
                placeholder="Search tips..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {filteredTips.map((tip) => (
            <div key={tip.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden hover-lift transition-all duration-300">
              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={tip.image}
                  alt={tip.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x200/16a34a/ffffff?text=${encodeURIComponent(tip.title)}`;
                  }}
                />
              </div>

              {/* Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-2">{tip.title}</h3>
                    <p className="text-sm text-gray-600">{tip.category}</p>
                  </div>
                  <div className="flex flex-col items-end space-y-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tip.difficulty)}`}>
                      {tip.difficulty}
                    </span>
                    <span className="text-xs text-gray-500">🌱 {tip.season}</span>
                  </div>
                </div>
                <p className="text-gray-700 leading-relaxed">{tip.description}</p>
              </div>

              {/* Steps */}
              <div className="p-6">
                <h4 className="font-semibold text-gray-800 mb-3">📋 Implementation Steps:</h4>
                <div className="space-y-2">
                  {tip.steps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mt-0.5">
                        {index + 1}
                      </div>
                      <span className="text-gray-700 text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div className="px-6 pb-6">
                <h4 className="font-semibold text-gray-800 mb-3">✅ Key Benefits:</h4>
                <div className="grid grid-cols-1 gap-2">
                  {tip.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <span className="text-green-600">•</span>
                      <span className="text-gray-700">{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Resources */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="text-4xl mb-4">📞</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Expert Consultation</h3>
            <p className="text-gray-600 text-sm mb-4">Get personalized advice from agricultural experts</p>
            <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
              Contact Expert
            </button>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Mobile App</h3>
            <p className="text-gray-600 text-sm mb-4">Download our app for offline access to tips</p>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
              Download App
            </button>
          </div>
          
          <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100 text-center">
            <div className="text-4xl mb-4">👥</div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">Community Forum</h3>
            <p className="text-gray-600 text-sm mb-4">Connect with other farmers and share experiences</p>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors">
              Join Community
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmingTips;