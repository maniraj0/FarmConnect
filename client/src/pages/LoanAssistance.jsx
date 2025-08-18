import React, { useState } from 'react';
import axios from 'axios';

const LoanAssistance = () => {
  const [loanData, setLoanData] = useState({
    farmSize: '',
    cropType: '',
    loanAmount: '',
    purpose: '',
    income: '',
    location: ''
  });
  const [eligibility, setEligibility] = useState(null);
  const [loading, setLoading] = useState(false);

  const loanSchemes = [
    {
      name: 'PM-KISAN Credit Card',
      amount: '₹3 Lakh',
      interest: '7%',
      purpose: 'Crop cultivation, equipment',
      eligibility: 'All farmers with land records',
      documents: ['Land records', 'Aadhaar', 'Bank account']
    },
    {
      name: 'Crop Loan',
      amount: '₹1-5 Lakh',
      interest: '4-7%',
      purpose: 'Seeds, fertilizers, pesticides',
      eligibility: 'Small & marginal farmers',
      documents: ['Land documents', 'Income proof', 'Crop plan']
    },
    {
      name: 'Equipment Loan',
      amount: '₹2-10 Lakh',
      interest: '8-12%',
      purpose: 'Tractors, harvesters, irrigation',
      eligibility: 'Farmers with 2+ acres',
      documents: ['Land proof', 'Income certificate', 'Quotation']
    }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate loan eligibility check
    setTimeout(() => {
      const score = Math.floor(Math.random() * 40) + 60; // 60-100
      const eligible = score >= 70;
      
      setEligibility({
        score,
        eligible,
        recommendedSchemes: eligible ? loanSchemes.slice(0, 2) : [loanSchemes[1]],
        message: eligible ? 
          'Congratulations! You are eligible for multiple loan schemes.' :
          'You may be eligible for basic crop loans. Improve your credit score for better options.'
      });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="bg-gradient-light min-h-screen py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            💰 Farm Loan Assistance
          </h1>
          <p className="text-xl text-gray-600">
            Get instant loan eligibility check and find the best schemes for your farming needs
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Loan Application Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Check Loan Eligibility</h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Farm Size (acres)
                  </label>
                  <input
                    type="number"
                    value={loanData.farmSize}
                    onChange={(e) => setLoanData({...loanData, farmSize: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Primary Crop
                  </label>
                  <select
                    value={loanData.cropType}
                    onChange={(e) => setLoanData({...loanData, cropType: e.target.value})}
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                    required
                  >
                    <option value="">Select Crop</option>
                    <option value="rice">Rice</option>
                    <option value="wheat">Wheat</option>
                    <option value="cotton">Cotton</option>
                    <option value="sugarcane">Sugarcane</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Required Loan Amount
                </label>
                <input
                  type="number"
                  value={loanData.loanAmount}
                  onChange={(e) => setLoanData({...loanData, loanAmount: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  placeholder="Amount in ₹"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Loan Purpose
                </label>
                <select
                  value={loanData.purpose}
                  onChange={(e) => setLoanData({...loanData, purpose: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                >
                  <option value="">Select Purpose</option>
                  <option value="seeds">Seeds & Fertilizers</option>
                  <option value="equipment">Farm Equipment</option>
                  <option value="irrigation">Irrigation Setup</option>
                  <option value="livestock">Livestock Purchase</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Annual Income (₹)
                </label>
                <input
                  type="number"
                  value={loanData.income}
                  onChange={(e) => setLoanData({...loanData, income: e.target.value})}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 transition-colors"
              >
                {loading ? 'Checking Eligibility...' : 'Check Eligibility'}
              </button>
            </form>

            {eligibility && (
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <h3 className="font-bold text-blue-800 mb-2">Eligibility Result</h3>
                <div className="flex items-center space-x-2 mb-2">
                  <span className="text-2xl font-bold text-blue-600">{eligibility.score}/100</span>
                  <span className={`px-2 py-1 rounded text-sm font-medium ${
                    eligibility.eligible ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {eligibility.eligible ? 'Eligible' : 'Partially Eligible'}
                  </span>
                </div>
                <p className="text-blue-700">{eligibility.message}</p>
              </div>
            )}
          </div>

          {/* Available Schemes */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Available Loan Schemes</h2>
            
            {loanSchemes.map((scheme, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-3">{scheme.name}</h3>
                
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <span className="text-sm text-gray-600">Max Amount</span>
                    <div className="font-bold text-green-600">{scheme.amount}</div>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Interest Rate</span>
                    <div className="font-bold text-blue-600">{scheme.interest}</div>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-sm text-gray-600">Purpose:</span>
                  <p className="text-gray-800">{scheme.purpose}</p>
                </div>

                <div className="mb-4">
                  <span className="text-sm text-gray-600">Eligibility:</span>
                  <p className="text-gray-800">{scheme.eligibility}</p>
                </div>

                <div className="mb-4">
                  <span className="text-sm text-gray-600">Required Documents:</span>
                  <ul className="text-gray-800 text-sm">
                    {scheme.documents.map((doc, i) => (
                      <li key={i}>• {doc}</li>
                    ))}
                  </ul>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors">
                  Apply Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoanAssistance;