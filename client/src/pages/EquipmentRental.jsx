import React, { useState } from 'react';

const EquipmentRental = () => {
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [rentalData, setRentalData] = useState({
    equipment: '',
    duration: '',
    date: '',
    location: '',
    farmerName: '',
    phone: ''
  });

  const equipment = [
    {
      id: 1,
      name: 'Tractor',
      image: 'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400',
      dailyRate: 1500,
      hourlyRate: 200,
      description: 'Heavy-duty tractor for plowing, cultivation, and harvesting',
      specifications: ['50 HP', 'Diesel Engine', 'Power Steering', 'PTO Available'],
      availability: 'Available',
      location: 'Within 10km radius'
    },
    {
      id: 2,
      name: 'Harvester',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
      dailyRate: 2500,
      hourlyRate: 350,
      description: 'Combine harvester for wheat, rice, and other grain crops',
      specifications: ['Self-propelled', 'Grain tank 4000L', 'Cutting width 3.5m'],
      availability: 'Available',
      location: 'Within 15km radius'
    },
    {
      id: 3,
      name: 'Rotavator',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
      dailyRate: 800,
      hourlyRate: 120,
      description: 'Soil preparation and seedbed preparation equipment',
      specifications: ['Working width 1.8m', 'Tractor mounted', 'Adjustable depth'],
      availability: 'Booked until 25th',
      location: 'Within 5km radius'
    },
    {
      id: 4,
      name: 'Seed Drill',
      image: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=400',
      dailyRate: 600,
      hourlyRate: 100,
      description: 'Precision seeding equipment for uniform crop establishment',
      specifications: ['9 rows', 'Fertilizer box', 'Depth control'],
      availability: 'Available',
      location: 'Within 8km radius'
    },
    {
      id: 5,
      name: 'Sprayer',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
      dailyRate: 400,
      hourlyRate: 80,
      description: 'Boom sprayer for pesticide and fertilizer application',
      specifications: ['Tank 400L', 'Boom width 12m', 'Pressure pump'],
      availability: 'Available',
      location: 'Within 12km radius'
    },
    {
      id: 6,
      name: 'Thresher',
      image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400',
      dailyRate: 1200,
      hourlyRate: 180,
      description: 'Multi-crop thresher for grain separation',
      specifications: ['Capacity 1000kg/hr', 'Electric motor', 'Easy cleaning'],
      availability: 'Available',
      location: 'Within 6km radius'
    }
  ];

  const handleRentEquipment = (equipmentItem) => {
    setSelectedEquipment(equipmentItem);
    setRentalData({...rentalData, equipment: equipmentItem.name});
  };

  const submitRental = (e) => {
    e.preventDefault();
    alert(`Rental request submitted for ${selectedEquipment.name}. You will be contacted within 2 hours.`);
    setSelectedEquipment(null);
    setRentalData({
      equipment: '',
      duration: '',
      date: '',
      location: '',
      farmerName: '',
      phone: ''
    });
  };

  return (
    <div className="bg-gradient-light min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🚜 Equipment Rental Service
          </h1>
          <p className="text-xl text-gray-600">
            Rent modern farming equipment at affordable rates with doorstep delivery
          </p>
        </div>

        {/* Equipment Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {equipment.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover-lift transition-all duration-300">
              <div className="h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.target.src = `https://via.placeholder.com/400x200/16a34a/ffffff?text=${encodeURIComponent(item.name)}`;
                  }}
                />
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    item.availability === 'Available' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {item.availability}
                  </span>
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{item.description}</p>
                
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-800 mb-2">Specifications:</h4>
                  <ul className="text-sm text-gray-600">
                    {item.specifications.map((spec, index) => (
                      <li key={index}>• {spec}</li>
                    ))}
                  </ul>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="text-center p-2 bg-blue-50 rounded-lg">
                    <div className="text-lg font-bold text-blue-600">₹{item.hourlyRate}</div>
                    <div className="text-xs text-blue-800">per hour</div>
                  </div>
                  <div className="text-center p-2 bg-green-50 rounded-lg">
                    <div className="text-lg font-bold text-green-600">₹{item.dailyRate}</div>
                    <div className="text-xs text-green-800">per day</div>
                  </div>
                </div>
                
                <div className="text-sm text-gray-600 mb-4">
                  📍 {item.location}
                </div>
                
                <button
                  onClick={() => handleRentEquipment(item)}
                  disabled={item.availability !== 'Available'}
                  className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                  {item.availability === 'Available' ? 'Rent Now' : 'Not Available'}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Rental Form Modal */}
        {selectedEquipment && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-gray-800">Rent {selectedEquipment.name}</h2>
                  <button
                    onClick={() => setSelectedEquipment(null)}
                    className="text-gray-500 hover:text-gray-700 text-2xl"
                  >
                    ×
                  </button>
                </div>
                
                <form onSubmit={submitRental} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Farmer Name
                    </label>
                    <input
                      type="text"
                      value={rentalData.farmerName}
                      onChange={(e) => setRentalData({...rentalData, farmerName: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={rentalData.phone}
                      onChange={(e) => setRentalData({...rentalData, phone: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Farm Location
                    </label>
                    <input
                      type="text"
                      value={rentalData.location}
                      onChange={(e) => setRentalData({...rentalData, location: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="Village, District"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Rental Duration
                    </label>
                    <select
                      value={rentalData.duration}
                      onChange={(e) => setRentalData({...rentalData, duration: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      required
                    >
                      <option value="">Select Duration</option>
                      <option value="4_hours">4 Hours - ₹{selectedEquipment.hourlyRate * 4}</option>
                      <option value="8_hours">8 Hours - ₹{selectedEquipment.hourlyRate * 8}</option>
                      <option value="1_day">1 Day - ₹{selectedEquipment.dailyRate}</option>
                      <option value="2_days">2 Days - ₹{selectedEquipment.dailyRate * 2}</option>
                      <option value="3_days">3 Days - ₹{selectedEquipment.dailyRate * 3}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Required Date
                    </label>
                    <input
                      type="date"
                      value={rentalData.date}
                      onChange={(e) => setRentalData({...rentalData, date: e.target.value})}
                      className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                      min={new Date().toISOString().split('T')[0]}
                      required
                    />
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-bold text-yellow-800 mb-2">📋 Rental Terms:</h4>
                    <ul className="text-yellow-700 text-sm space-y-1">
                      <li>• Free delivery within service area</li>
                      <li>• Operator included in rental cost</li>
                      <li>• Fuel charges separate</li>
                      <li>• 50% advance payment required</li>
                    </ul>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
                  >
                    Submit Rental Request
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Service Features */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Why Choose Our Equipment Rental?</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Free Delivery</h3>
              <p className="text-sm text-gray-600">Equipment delivered to your farm at no extra cost</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👨‍🔧</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Trained Operator</h3>
              <p className="text-sm text-gray-600">Skilled operator included with every rental</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">⚡</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Quick Service</h3>
              <p className="text-sm text-gray-600">Equipment available within 24 hours of booking</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">Affordable Rates</h3>
              <p className="text-sm text-gray-600">Competitive pricing with flexible payment options</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EquipmentRental;