class Crop {
  constructor(data) {
    this.id = data.id;
    this.name = data.name;
    this.season = data.season;
    this.soilType = data.soil_type;
    this.waterRequirement = data.water_requirement;
    this.temperatureRange = data.temperature_range;
    this.duration = data.duration;
    this.imageUrl = data.image_url;
    this.description = data.description;
    this.createdAt = data.created_at;
  }

  static getSuitableCrops(conditions) {
    const { soilType, temperature, rainfall } = conditions;
    
    // Crop suitability logic
    const cropRules = {
      'Rice': {
        soilTypes: ['alluvial', 'clay'],
        tempRange: [20, 35],
        minRainfall: 1000
      },
      'Wheat': {
        soilTypes: ['alluvial', 'black'],
        tempRange: [15, 25],
        minRainfall: 400
      },
      'Cotton': {
        soilTypes: ['black', 'red'],
        tempRange: [25, 35],
        minRainfall: 500
      }
    };

    return Object.keys(cropRules).filter(crop => {
      const rule = cropRules[crop];
      return rule.soilTypes.includes(soilType.toLowerCase()) &&
             temperature >= rule.tempRange[0] &&
             temperature <= rule.tempRange[1] &&
             rainfall >= rule.minRainfall;
    });
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      season: this.season,
      soilType: this.soilType,
      waterRequirement: this.waterRequirement,
      temperatureRange: this.temperatureRange,
      duration: this.duration,
      image: this.imageUrl,
      description: this.description,
      createdAt: this.createdAt
    };
  }
}

module.exports = Crop;