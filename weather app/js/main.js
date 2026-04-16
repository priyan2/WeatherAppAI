// js/main.js - Main application logic

import { getWeatherByCity } from './api.js';
import { displayWeather, displayError, displayLoading } from './ui.js';

const weatherForm = document.getElementById('weatherForm');
const weatherDiv = document.getElementById('weather');

weatherForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  
  const cityName = document.getElementById('city').value.trim();
  
  if (!cityName) {
    displayError('Please enter a city name', weatherDiv);
    return;
  }

  displayLoading(weatherDiv);

  try {
    const result = await getWeatherByCity(cityName);
    displayWeather(result, weatherDiv);
    
    // Clear input field after successful search
    document.getElementById('city').value = '';
  } catch (error) {
    displayError(error.message, weatherDiv);
  }
});
