const express = require("express");
const router = express.Router();

// POST /api/suggest-crops
router.post("/suggest-crops", (req, res) => {
  const { soilType, rainfall, temperature, region } = req.body;

  // Simple mock logic (can expand later)
  let suggestedCrops = "🌾 Try growing Rice, Maize, or Cotton based on your input.";

  if (soilType === "Black" && temperature > 30) {
    suggestedCrops = "🌿 Suitable crops: Cotton, Soybean, and Millets.";
  } else if (soilType === "Alluvial" && rainfall > 100) {
    suggestedCrops = "🌾 Go with Rice, Sugarcane, and Jute.";
  } else if (region?.toLowerCase().includes("rajasthan")) {
    suggestedCrops = "🌵 Best crops: Bajra, Moong, and Guar.";
  }

  res.status(200).json({ suggestedCrops });
});

module.exports = router;
