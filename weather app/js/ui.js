// js/ui.js - UI rendering functions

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

function getWeatherDescription(code) {
  return weatherDescriptions[code] || 'Unknown';
}

function formatTime(timeString) {
  const date = new Date(timeString);
  return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
}

function renderCurrentWeather(weatherData, container) {
  const description = getWeatherDescription(weatherData.weatherCode);
  
  const currentWeatherHTML = `
    <div class="current-weather">
      <div class="location-header">
        <h2>${weatherData.city}, ${weatherData.country}</h2>
      </div>
      <div class="current-weather-main">
        <div class="weather-item">
          <strong>Temperature</strong>
          <div class="value">${weatherData.temperature}°C</div>
        </div>
        <div class="weather-item">
          <strong>Condition</strong>
          <div class="condition">${description}</div>
        </div>
        <div class="weather-item">
          <strong>Wind Speed</strong>
          <div class="value">${weatherData.windSpeed} m/s</div>
        </div>
        <div class="weather-item">
          <strong>Humidity</strong>
          <div class="value">${weatherData.humidity}%</div>
        </div>
      </div>
    </div>
  `;
  
  container.innerHTML = currentWeatherHTML;
}

function renderHourlyForecast(hourlyData, container) {
  // Get the next 24 hours
  const times = hourlyData.time.slice(0, 24);
  const temperatures = hourlyData.temperature_2m.slice(0, 24);
  const weatherCodes = hourlyData.weather_code.slice(0, 24);
  const windSpeeds = hourlyData.wind_speed_10m.slice(0, 24);
  const humidities = hourlyData.relative_humidity_2m.slice(0, 24);

  let hourlyHTML = '<div class="hourly-section"><h3>Hourly Forecast (Next 24 Hours)</h3><div class="hourly-container">';

  for (let i = 0; i < times.length; i++) {
    const time = times[i];
    const temp = temperatures[i];
    const weatherCode = weatherCodes[i];
    const windSpeed = windSpeeds[i];
    const humidity = humidities[i];
    const description = getWeatherDescription(weatherCode);
    
    const hourlyTime = formatTime(time);

    hourlyHTML += `
      <div class="hourly-item">
        <div class="hourly-time">${hourlyTime}</div>
        <div class="hourly-temp">${temp.toFixed(1)}°C</div>
        <div class="hourly-condition">${description}</div>
        <div class="hourly-humidity">💧 ${humidity}%</div>
        <div class="hourly-wind">💨 ${windSpeed.toFixed(1)} m/s</div>
      </div>
    `;
  }

  hourlyHTML += '</div></div>';
  container.innerHTML += hourlyHTML;
}

function displayWeather(weatherData, container) {
  container.innerHTML = ''; // Clear previous content
  renderCurrentWeather(weatherData, container);
  
  if (weatherData.hourlyData) {
    renderHourlyForecast(weatherData.hourlyData, container);
  }
}

function displayError(error, container) {
  container.innerHTML = `<div class="error">❌ Error: ${error}</div>`;
}

function displayLoading(container) {
  container.innerHTML = '<div class="loading">⏳ Loading weather data...</div>';
}

export { displayWeather, displayError, displayLoading };
