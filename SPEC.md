# Weather Web App Specification

## Project Overview
- **Project Name**: WeatherNow
- **Type**: Weather information web app
- **Core Functionality**: Search weather by city, display current conditions and forecast
- **Target Users**: Anyone wanting to check weather conditions

## UI/UX Specification

### Layout Structure
- **Search Area**: City search input with search button
- **Current Weather**: Large display of current temperature, conditions, humidity, wind
- **Forecast**: 5-day weather forecast cards
- **Background**: Dynamic gradient based on weather conditions

### Visual Design

#### Color Palette
- **Background Sunny**: Linear gradient from `#87CEEB` to `#E0F6FF`
- **Background Cloudy**: Linear gradient from `#667eea` to `#764ba2`
- **Background Rainy**: Linear gradient from `#373B44` to `#4286f4`
- **Background Night**: Linear gradient from `#0f2027` to `#203a43`
- **Card Background**: `rgba(255, 255, 255, 0.2)`
- **Text Primary**: `#ffffff`
- **Text Secondary**: `rgba(255, 255, 255, 0.8)`
- **Accent**: `#FFD700` (sun yellow)

#### Typography
- **Font Family**: "Poppins", sans-serif
- **Temperature**: 96px, 800 weight
- **Heading**: 24px, 600 weight
- **Body**: 16px, 400 weight

### Components

#### 1. Search Bar
- Rounded input with search icon
- Search button with icon
- Glassmorphism effect

#### 2. Current Weather Card
- Location name
- Large temperature display
- Weather condition with icon
- Additional info (humidity, wind, feels like)

#### 3. Forecast Cards
- 5 cards showing daily forecast
- Day name, icon, high/low temp

## Functionality Specification

### Core Features
1. **City Search**: Enter city name to get weather
2. **Current Weather**: Display temperature, conditions, humidity, wind speed
3. **5-Day Forecast**: Show next 5 days weather
4. **Dynamic Background**: Change background based on weather condition
5. **Weather Icons**: Visual representation of conditions

### API
- Use Open-Meteo API (free, no API key required)
- Geocoding for city search
- Weather data for current and forecast

### User Interactions
- Type city name and press Enter or click search
- Click on forecast card for details
- Error handling for invalid cities

## Acceptance Criteria
- [x] Search weather by city name
- [x] Display current temperature
- [x] Show weather condition
- [x] Display humidity and wind speed
- [x] Show 5-day forecast
- [x] Dynamic background based on weather
- [x] Error handling for invalid cities
- [x] Responsive design