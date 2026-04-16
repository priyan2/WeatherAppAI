

// js/api.js - Weather API module
const API_BASE = 'https://geocoding-api.open-meteo.com/v1';
const WEATHER_BASE = 'https://api.open-meteo.com/v1';

// Weather code to description mapping
const weatherDescriptions = {
  0: 'Clear sky',
  1: 'Mainly clear',
  2: 'Partly cloudy',
  3: 'Overcast',
  45: 'Fog',
  48: 'Depositing rime fog',
  51: 'Light drizzle',
  53: 'Moderate drizzle',
  55: 'Dense drizzle',
  56: 'Light freezing drizzle',
  57: 'Dense freezing drizzle',
  61: 'Slight rain',
  63: 'Moderate rain',
  65: 'Heavy rain',
  66: 'Light freezing rain',
  67: 'Heavy freezing rain',
  71: 'Slight snow fall',
  73: 'Moderate snow fall',
  75: 'Heavy snow fall',
  77: 'Snow grains',
  80: 'Slight rain showers',
  81: 'Moderate rain showers',
  82: 'Violent rain showers',
  85: 'Slight snow showers',
  86: 'Heavy snow showers',
  95: 'Slight or moderate thunderstorm',
  96: 'Thunderstorm with slight hail',
  99: 'Thunderstorm with heavy hail'
};

async function getCoordinates(cityName) {
  try {
    const response = await fetch(
      `${API_BASE}/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
    );
    if (!response.ok) {
      throw new Error('Network error: Unable to connect to geocoding service');
    }
    const data = await response.json();
    
    if (!data.results || data.results.length === 0) {
      throw new Error(`City "${cityName}" not found`);
    }
    
    const { latitude, longitude, name, country } = data.results[0];
    return { latitude, longitude, name, country };
  } catch (error) {
    console.error('Geocoding error:', error);
    throw error;
  }
}

async function getWeather(latitude, longitude) {
  try {
    const response = await fetch(
      `${WEATHER_BASE}/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&hourly=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m&timezone=auto`
    );
    if (!response.ok) {
      throw new Error('Network error: Unable to connect to weather service');
    }
    const data = await response.json();
    return {
      current: data.current,
      hourly: data.hourly
    };
  } catch (error) {
    console.error('Weather API error:', error);
    throw error;
  }
}

async function getWeatherByCity(cityName) {
  const { latitude, longitude, name, country } = await getCoordinates(cityName);
  const weather = await getWeather(latitude, longitude);
  
  return {
    city: name,
    country: country,
    temperature: weather.current.temperature_2m,
    weatherCode: weather.current.weather_code,
    windSpeed: weather.current.wind_speed_10m,
    humidity: weather.current.relative_humidity_2m,
    hourlyData: weather.hourly
  };
}

export { getWeatherByCity, getCoordinates, getWeather };