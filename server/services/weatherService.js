const axios = require('axios');

class WeatherService {
  constructor() {
    this.apiKey = process.env.OPENWEATHER_API_KEY;
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }

  async getCurrentWeather(city) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/weather?q=${city}&appid=${this.apiKey}&units=metric`
      );

      return {
        temperature: response.data.main.temp,
        humidity: response.data.main.humidity,
        description: response.data.weather[0].description,
        city: response.data.name,
        country: response.data.sys.country,
        windSpeed: response.data.wind.speed,
        pressure: response.data.main.pressure
      };
    } catch (error) {
      throw new Error(`Weather API error: ${error.message}`);
    }
  }

  async getForecast(city, days = 5) {
    try {
      const response = await axios.get(
        `${this.baseUrl}/forecast?q=${city}&appid=${this.apiKey}&units=metric&cnt=${days * 8}`
      );

      return response.data.list.map(item => ({
        date: new Date(item.dt * 1000),
        temperature: item.main.temp,
        description: item.weather[0].description,
        humidity: item.main.humidity
      }));
    } catch (error) {
      throw new Error(`Forecast API error: ${error.message}`);
    }
  }
}

module.exports = new WeatherService();