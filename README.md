# 🌤️ Weather App - Hourly Forecast

A simple yet elegant weather application that provides real-time weather information and hourly forecasts for any city worldwide. Built with vanilla JavaScript, HTML5, and CSS3, this app uses the free Open-Meteo API to fetch accurate weather data without requiring an API key.

## ✨ Features

- **City Search**: Search for weather information by entering any city name
- **Current Weather Display**: View current temperature, conditions, and weather descriptions
- **Hourly Forecast**: Get an hourly weather forecast for the selected location
- **Error Handling**: User-friendly error messages for invalid cities or network issues
- **Loading States**: Visual feedback while fetching data from the API
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Clean UI**: Modern, intuitive interface with weather icons and clear typography

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript (ES6+ Modules)
- **Weather API**: [Open-Meteo API](https://open-meteo.com/) (Free & No API Key Required)
- **Geocoding API**: Open-Meteo Geocoding API for city coordinate lookup

## 📁 Project Structure

```
weather app/
├── index.html           # Main HTML file
├── CSS/
│   └── style.css        # Styling and layout
├── js/
│   ├── main.js          # Main application logic and event listeners
│   ├── api.js           # API calls and data fetching
│   ├── ui.js            # UI rendering and display functions
├── assets/
│   ├── weather-icons/   # Weather condition icons
│   ├── fonts/           # Custom fonts
│   └── images/          # Additional images
└── README.md            # This file
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (required for API calls)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd weather\ app
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - Or use a local development server for better performance:
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Node.js (with http-server)
     npx http-server
     ```

3. **Access the app**
   - Open `http://localhost:8000` in your browser (adjust port if different)

## 📖 How to Use

1. **Enter a City Name**: Type the name of any city in the search box
   - Example: London, New York, Tokyo, Paris, Sydney, etc.

2. **Search**: Click the "Get Weather" button or press Enter

3. **View Results**: 
   - Current weather conditions and temperature
   - Hourly forecast for the selected location
   - Weather descriptions for each hour

4. **Search Again**: Enter another city name to get its weather

## 🌡️ Weather Descriptions

The app displays detailed weather conditions including:
- Clear sky, partly cloudy, overcast
- Drizzle and rain (light, moderate, heavy)
- Snow and snow showers
- Fog and thunderstorms
- Freezing rain and hail

## 🔧 Key Modules

### `main.js`
- Handles form submission and user interactions
- Manages the flow between API calls and UI updates
- Error handling and user input validation

### `api.js`
- Communicates with Open-Meteo Geocoding API to get city coordinates
- Fetches weather data using geographic coordinates
- Maps weather codes to descriptions

### `ui.js`
- Renders current weather information
- Displays hourly forecast
- Shows error messages and loading states
- Formats time and data for display

## 📡 API Information

This app uses the **Open-Meteo API**, which is:
- **Free** - No API key required
- **Accurate** - Reliable weather data
- **Rate Limited** - Reasonable limits for free usage
- **Documentation**: Visit [open-meteo.com](https://open-meteo.com/)

### API Endpoints Used:
- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Weather: `https://api.open-meteo.com/v1/forecast`

## 💡 Features in Detail

### Weather Display
- **Location**: City name and country
- **Current Temperature**: In Celsius (can be modified to Fahrenheit)
- **Weather Condition**: Visual description of current weather
- **Hourly Breakdown**: Time-based weather forecast

### Error Handling
- Invalid city names → "City not found" message
- Network errors → User-friendly error notifications
- Input validation → Prompts for city entry

### User Experience
- Loading indicator while fetching data
- Auto-clearing of search input after successful search
- Clear visual hierarchy and styling
- Responsive layout

## 🎨 Customization

### Change Temperature Unit
Edit the API call in `api.js` to use Fahrenheit:
```javascript
temperature_unit: 'F' // Default is 'C'
```

### Modify Styling
Edit `CSS/style.css` to customize:
- Colors and themes
- Font sizes and families
- Layout and spacing
- Responsive breakpoints

### Add More Weather Details
Extend the forecast display in `ui.js` by adding more data fields from the API response:
- Precipitation probability
- Wind speed
- Humidity levels
- UV index

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| "City not found" | Ensure the city name is spelled correctly and is a real city |
| No data displays | Check your internet connection |
| Blank page | Clear browser cache and reload, or check console for errors |
| API errors | Open-Meteo services may be temporarily unavailable; try again later |

## 📚 Learning Resources

- [MDN Web Docs - Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [JavaScript Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [Open-Meteo Documentation](https://open-meteo.com/en/docs)
- [CSS Grid & Flexbox](https://developer.mozilla.org/en-US/docs/Learn/CSS/CSS_layout)

## 🎓 Project Purpose

This project was created as part of the **AI Software Generation Course** to demonstrate:
- Modern JavaScript (ES6+ modules)
- Asynchronous programming (Fetch API, async/await)
- DOM manipulation and event handling
- API integration
- Error handling and validation
- Responsive web design

## 📝 License

This project is open-source and available for educational purposes. Feel free to modify and use it as needed.

## 🙙 Author

Created for the AI Software Generation Course

## 🤝 Contributing

Suggestions and improvements are welcome! Feel free to:
- Report bugs
- Suggest new features
- Improve documentation
- Optimize code

---

**Enjoy checking the weather! 🌈**
