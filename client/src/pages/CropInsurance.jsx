import React, { useState } from 'react';

const CropInsurance = () => {
  const [insuranceData, setInsuranceData] = useState({
    cropType: '',
    area: '',
    season: '',
    location: '',
    sowingDate: ''
  });
  const [premium, setPremium] = useState(null);

  const insuranceSchemes = [
    {
      name: 'PM Fasal Bima Yojana',
      coverage: 'Up to ₹2 Lakh per hectare',
      premium: '2% for Kharif, 1.5% for Rabi',
      risks: ['Natural disasters', 'Pest attacks', 'Disease outbreaks'],
      subsidy: '85-90% government subsidy'
    },
    {
      name: 'Weather Based Crop Insurance',
      coverage: 'Based on weather parameters',
      premium: '3-5% of sum insured',
      risks: ['Rainfall deficit', 'Temperature variations', 'Humidity'],
      subsidy: '75% government subsidy'
    }
  ];

  const calculatePremium = () => {
    const baseRates = {
      rice: 2000,
      wheat: 1800,
      cotton: 3000,
      sugarcane: 2500
    };
    
    const rate = baseRates[insuranceData.cropType] || 2000;
    const area = parseFloat(insuranceData.area) || 1;
    const totalCoverage = rate * area;
    const premiumAmount = totalCoverage * 0.02; // 2% premium
    const subsidy = premiumAmount * 0.85; // 85% subsidy
    const farmerPays = premiumAmount - subsidy;

    setPremium({
      totalCoverage,
      premiumAmount,
      subsidy,
      farmerPays
    });
  };

  return (
    <div className="bg-gradient-light min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            🛡️ Crop Insurance
          </h1>
          <p className="text-xl text-gray-600">
            Protect your crops from natural disasters and unexpected losses
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Premium Calculator */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Calculate Insurance Premium</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Crop Type
                </label>
                <select
                  value={insuranceData.cropType}
                  onChange={(e) => setInsuranceData({...insuranceData, cropType: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Crop</option>
                  <option value="rice">Rice</option>
                  <option value="wheat">Wheat</option>
                  <option value="cotton">Cotton</option>
                  <option value="sugarcane">Sugarcane</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Area (hectares)
                </label>
                <input
                  type="number"
                  value={insuranceData.area}
                  onChange={(e) => setInsuranceData({...insuranceData, area: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Enter area in hectares"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Season
                </label>
                <select
                  value={insuranceData.season}
                  onChange={(e) => setInsuranceData({...insuranceData, season: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                >
                  <option value="">Select Season</option>
                  <option value="kharif">Kharif (Monsoon)</option>
                  <option value="rabi">Rabi (Winter)</option>
                  <option value="zaid">Zaid (Summer)</option>
                </select>
              </div>

              <button
                onClick={calculatePremium}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 transition-colors"
              >
                Calculate Premium
              </button>

              {premium && (
                <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                  <h3 className="font-bold text-green-800 mb-3">Premium Calculation</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Total Coverage:</span>
                      <span className="font-semibold">₹{premium.totalCoverage.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Premium Amount:</span>
                      <span className="font-semibold">₹{premium.premiumAmount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-blue-600">
                      <span>Government Subsidy:</span>
                      <span className="font-semibold">₹{premium.subsidy.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-green-600 text-lg border-t pt-2">
                      <span className="font-bold">You Pay:</span>
                      <span className="font-bold">₹{premium.farmerPays.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Insurance Schemes */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Available Insurance Schemes</h2>
            
            {insuranceSchemes.map((scheme, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{scheme.name}</h3>
                
                <div className="space-y-3">
                  <div>
                    <span className="text-sm text-gray-600">Coverage:</span>
                    <div className="font-semibold text-green-600">{scheme.coverage}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-600">Premium Rate:</span>
                    <div className="font-semibold text-blue-600">{scheme.premium}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-600">Government Subsidy:</span>
                    <div className="font-semibold text-orange-600">{scheme.subsidy}</div>
                  </div>
                  
                  <div>
                    <span className="text-sm text-gray-600">Covered Risks:</span>
                    <ul className="text-gray-800 text-sm mt-1">
                      {scheme.risks.map((risk, i) => (
                        <li key={i}>• {risk}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button className="w-full mt-4 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Apply for Insurance
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Claim Process */}
        <div className="mt-12 bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">How to Claim Insurance</h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">1. Report Loss</h3>
              <p className="text-sm text-gray-600">Call helpline within 72 hours of crop loss</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📋</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">2. Submit Documents</h3>
              <p className="text-sm text-gray-600">Provide required documents and photos</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🔍</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">3. Assessment</h3>
              <p className="text-sm text-gray-600">Official assessment of crop damage</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💰</span>
              </div>
              <h3 className="font-bold text-gray-800 mb-2">4. Receive Payment</h3>
              <p className="text-sm text-gray-600">Get compensation in your bank account</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CropInsurance;