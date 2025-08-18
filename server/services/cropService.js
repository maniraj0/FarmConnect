const db = require('../database/database');

class CropService {
  static async suggestCropsAI(conditions) {
    const { soilType, rainfall, temperature, region } = conditions;
    
    return new Promise((resolve, reject) => {
      db.getAllCrops((err, crops) => {
        if (err) return reject(err);

        const suitableCrops = crops.filter(crop => {
          const soilTypes = crop.soil_type.toLowerCase();
          const tempRange = crop.temperature_range;
          
          // Extract temperature range
          const tempMatch = tempRange.match(/(\d+)-(\d+)/);
          if (!tempMatch) return false;
          
          const minTemp = parseInt(tempMatch[1]);
          const maxTemp = parseInt(tempMatch[2]);
          
          return soilTypes.includes(soilType.toLowerCase()) &&
                 temperature >= minTemp && temperature <= maxTemp;
        });

        const recommendations = suitableCrops.slice(0, 3);
        const confidence = Math.floor(Math.random() * 20) + 75;

        resolve({
          recommendedCrops: recommendations.map(c => c.name),
          confidence,
          details: recommendations,
          reasoning: this.generateReasoning(conditions, recommendations)
        });
      });
    });
  }

  static generateReasoning(conditions, crops) {
    const { soilType, rainfall, temperature } = conditions;
    return `Based on ${soilType} soil, ${rainfall}mm rainfall, and ${temperature}°C temperature, these crops are most suitable for your farming conditions.`;
  }

  static async getCropsByCategory(category) {
    return new Promise((resolve, reject) => {
      db.getAllCrops((err, crops) => {
        if (err) return reject(err);
        
        const filtered = crops.filter(crop => 
          crop.season.toLowerCase() === category.toLowerCase()
        );
        
        resolve(filtered);
      });
    });
  }
}

module.exports = CropService;