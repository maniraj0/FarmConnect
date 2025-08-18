import React, { useState } from 'react';

const SoilTesting = () => {
  const [testResults, setTestResults] = useState(null);
  const [bookingData, setBookingData] = useState({
    farmerName: '',
    phone: '',
    address: '',
    farmSize: '',
    cropType: '',
    testType: 'basic'
  });

  const testPackages = [
    {
      name: 'Basic Soil Test',
      price: '₹200',
      parameters: ['pH Level', 'Organic Carbon', 'Nitrogen', 'Phosphorus', 'Potassium'],
      duration: '3-5 days',
      recommended: 'Annual testing'
    },
    {
      name: 'Advanced Soil Test',
      price: '₹500',
      parameters: ['pH', 'EC', 'OC', 'N-P-K', 'Micronutrients', 'Heavy Metals'],
      duration: '5-7 days',
      recommended: 'Problem diagnosis'
    },
    {
      name: 'Complete Analysis',
      price: '₹800',
      parameters: ['All nutrients', 'Soil texture', 'Water holding capacity', 'Salinity', 'Toxicity'],
      duration: '7-10 days',
      recommended: 'New land or major issues'
    }
  ];

  const sampleResults = {
    pH: { value: 6.8, status: 'Good', recommendation: 'Suitable for most crops' },
    nitrogen: { value: 280, status: 'Medium', recommendation: 'Apply 40kg urea per acre' },
    phosphorus: { value: 15, status: 'Low', recommendation: 'Apply 50kg DAP per acre' },
    potassium: { value: 180, status: 'Good', recommendation: 'Maintain current levels' },
    organicCarbon: { value: 0.65, status: 'Medium', recommendation: 'Add compost or FYM' }
  };

  const handleBookTest = (e) => {
    e.preventDefault();
    // Simulate booking confirmation
    alert('Soil test booked successfully! Our team will contact you within 24 hours.');
  };

  const showSampleResults = () => {
    setTestResults(sampleResults);
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Good': return 'text-green-600 bg-green-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="bg-gradient-light min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🧪 Soil Testing Services
          </h1>
          <p className="text-xl text-gray-600">
            Get accurate soil analysis and personalized fertilizer recommendations
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 mb-8">
          {/* Test Packages */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Available Test Packages</h2>
            
            {testPackages.map((pkg, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-800">{pkg.name}</h3>
                  <span className="text-2xl font-bold text-green-600">{pkg.price}</span>
                </div>
                
                <div className="mb-4">
                  <span className="text-sm text-gray-600">Parameters Tested:</span>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {pkg.parameters.map((param, i) => (
                      <span key={i} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {param}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Duration:</span>
                    <div className="font-semibold">{pkg.duration}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Best For:</span>
                    <div className="font-semibold">{pkg.recommended}</div>
                  </div>
                </div>
                
                <button 
                  onClick={() => setBookingData({...bookingData, testType: pkg.name.toLowerCase().replace(' ', '_')})}
                  className="w-full mt-4 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Select This Package
                </button>
              </div>
            ))}
          </div>

          {/* Booking Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Book Soil Test</h2>
            
            <form onSubmit={handleBookTest} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Farmer Name
                </label>
                <input
                  type="text"
                  value={bookingData.farmerName}
                  onChange={(e) => setBookingData({...bookingData, farmerName: e.target.value})}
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
                  value={bookingData.phone}
                  onChange={(e) => setBookingData({...bookingData, phone: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Farm Address
                </label>
                <textarea
                  value={bookingData.address}
                  onChange={(e) => setBookingData({...bookingData, address: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  rows="3"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Farm Size (acres)
                  </label>
                  <input
                    type="number"
                    value={bookingData.farmSize}
                    onChange={(e) => setBookingData({...bookingData, farmSize: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Current Crop
                  </label>
                  <select
                    value={bookingData.cropType}
                    onChange={(e) => setBookingData({...bookingData, cropType: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Crop</option>
                    <option value="rice">Rice</option>
                    <option value="wheat">Wheat</option>
                    <option value="cotton">Cotton</option>
                    <option value="vegetables">Vegetables</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
              >
                Book Soil Test
              </button>
            </form>

            <div className="mt-6 p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <h4 className="font-bold text-yellow-800 mb-2">📋 What to Expect:</h4>
              <ul className="text-yellow-700 text-sm space-y-1">
                <li>• Our team will visit your farm</li>
                <li>• Soil samples collected scientifically</li>
                <li>• Lab analysis with detailed report</li>
                <li>• Personalized fertilizer recommendations</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sample Results Demo */}
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Sample Test Results</h2>
            <button
              onClick={showSampleResults}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              View Sample Report
            </button>
          </div>

          {testResults && (
            <div className="space-y-4">
              {Object.entries(testResults).map(([parameter, data]) => (
                <div key={parameter} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="font-bold text-gray-800 capitalize">
                      {parameter.replace(/([A-Z])/g, ' $1').trim()}
                    </h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(data.status)}`}>
                      {data.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Value:</span>
                      <div className="font-semibold">{data.value}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Recommendation:</span>
                      <div className="font-semibold text-blue-600">{data.recommendation}</div>
                    </div>
                  </div>
                </div>
              ))}
              
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <h4 className="font-bold text-green-800 mb-2">💡 Overall Recommendations:</h4>
                <ul className="text-green-700 text-sm space-y-1">
                  <li>• Apply organic matter to improve soil structure</li>
                  <li>• Use balanced NPK fertilizer as per recommendations</li>
                  <li>• Consider lime application if pH drops below 6.0</li>
                  <li>• Retest soil after 6 months to monitor changes</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SoilTesting;