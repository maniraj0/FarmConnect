import React, { useState } from "react";
import axios from "axios";

const CropSuggestion = () => {
  const [formData, setFormData] = useState({
    soilType: "",
    rainfall: "",
    temperature: "",
    region: "",
  });

  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuggestion("");

    try {
      const res = await axios.post("http://localhost:5000/api/suggest-crops", formData);
      setSuggestion(res.data.suggestedCrops);
    } catch (err) {
      setSuggestion("❌ Failed to fetch crop suggestion.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-green-800">🌿 AI Crop Suggestion</h2>

      <form onSubmit={handleSubmit} className="grid gap-4">
        <input
          type="text"
          name="soilType"
          placeholder="Soil Type (e.g., Black)"
          value={formData.soilType}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="rainfall"
          placeholder="Rainfall (mm)"
          value={formData.rainfall}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="number"
          name="temperature"
          placeholder="Temperature (°C)"
          value={formData.temperature}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />
        <input
          type="text"
          name="region"
          placeholder="Region (e.g., Punjab)"
          value={formData.region}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded"
        >
          {loading ? "Loading..." : "Get Crop Suggestion"}
        </button>
      </form>

      {suggestion && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded shadow">
          <h3 className="text-green-700 font-semibold mb-2">Suggested Crops:</h3>
          <p>{suggestion}</p>
        </div>
      )}
    </div>
  );
};

export default CropSuggestion;
