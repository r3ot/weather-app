// WeatherNow - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const cityInput = document.getElementById('cityInput');
    const searchBtn = document.getElementById('searchBtn');
    const weatherContainer = document.getElementById('weatherContainer');
    const errorMessage = document.getElementById('errorMessage');
    const loading = document.getElementById('loading');

    // Current weather elements
    const cityName = document.getElementById('cityName');
    const country = document.getElementById('country');
    const temp = document.getElementById('temp');
    const weatherIcon = document.getElementById('weatherIcon');
    const condition = document.getElementById('condition');
    const humidity = document.getElementById('humidity');
    const wind = document.getElementById('wind');
    const feelsLike = document.getElementById('feelsLike');

    // Forecast elements
    const forecastGrid = document.getElementById('forecastGrid');

    // Weather condition codes mapping to OpenWeatherMap icons
    const weatherIcons = {
        '01d': 'https://openweathermap.org/img/wn/01d@2x.png',
        '01n': 'https://openweathermap.org/img/wn/01n@2x.png',
        '02d': 'https://openweathermap.org/img/wn/02d@2x.png',
        '02n': 'https://openweathermap.org/img/wn/02n@2x.png',
        '03d': 'https://openweathermap.org/img/wn/03d@2x.png',
        '03n': 'https://openweathermap.org/img/wn/03n@2x.png',
        '04d': 'https://openweathermap.org/img/wn/04d@2x.png',
        '04n': 'https://openweathermap.org/img/wn/04n@2x.png',
        '09d': 'https://openweathermap.org/img/wn/09d@2x.png',
        '09n': 'https://openweathermap.org/img/wn/09n@2x.png',
        '10d': 'https://openweathermap.org/img/wn/10d@2x.png',
        '10n': 'https://openweathermap.org/img/wn/10n@2x.png',
        '11d': 'https://openweathermap.org/img/wn/11d@2x.png',
        '11n': 'https://openweathermap.org/img/wn/11n@2x.png',
        '13d': 'https://openweathermap.org/img/wn/13d@2x.png',
        '13n': 'https://openweathermap.org/img/wn/13n@2x.png',
        '50d': 'https://openweathermap.org/img/wn/50d@2x.png',
        '50n': 'https://openweathermap.org/img/wn/50n@2x.png'
    };

    const weatherConditions = {
        '01d': 'Sunny',
        '01n': 'Clear',
        '02d': 'Partly Cloudy',
        '02n': 'Partly Cloudy',
        '03d': 'Cloudy',
        '03n': 'Cloudy',
        '04d': 'Overcast',
        '04n': 'Overcast',
        '09d': 'Rain',
        '09n': 'Rain',
        '10d': 'Rain',
        '10n': 'Rain',
        '11d': 'Thunderstorm',
        '11n': 'Thunderstorm',
        '13d': 'Snow',
        '13n': 'Snow',
        '50d': 'Fog',
        '50n': 'Fog'
    };

    // Get weather icon based on WMO code
    function getWeatherIcon(code, isNight) {
        const iconMap = {
            0: isNight ? '01n' : '01d',
            1: isNight ? '01n' : '01d',
            2: isNight ? '02n' : '02d',
            3: isNight ? '03n' : '03d',
            45: isNight ? '50n' : '50d',
            48: isNight ? '50n' : '50d',
            51: isNight ? '09n' : '09d',
            53: isNight ? '09n' : '09d',
            55: isNight ? '09n' : '09d',
            61: isNight ? '10n' : '10d',
            63: isNight ? '10n' : '10d',
            65: isNight ? '10n' : '10d',
            71: isNight ? '13n' : '13d',
            73: isNight ? '13n' : '13d',
            75: isNight ? '13n' : '13d',
            77: isNight ? '13n' : '13d',
            80: isNight ? '10n' : '10d',
            81: isNight ? '10n' : '10d',
            82: isNight ? '10n' : '10d',
            85: isNight ? '13n' : '13d',
            86: isNight ? '13n' : '13d',
            95: isNight ? '11n' : '11d',
            96: isNight ? '11n' : '11d',
            99: isNight ? '11n' : '11d'
        };
        return iconMap[code] || (isNight ? '01n' : '01d');
    }

    // Set background based on weather
    function setBackground(weatherCode, hour) {
        const body = document.body;
        body.classList.remove('sunny', 'cloudy', 'rainy', 'night');

        if (hour >= 6 && hour < 20) {
            if (weatherCode <= 3) {
                body.classList.add('sunny');
            } else if (weatherCode >= 61 && weatherCode <= 82) {
                body.classList.add('rainy');
            } else {
                body.classList.add('cloudy');
            }
        } else {
            body.classList.add('night');
        }
    }

    // Get weather data
    async function getWeather(city) {
        try {
            showLoading();

            // First, get coordinates from city name
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
            const geoResponse = await fetch(geoUrl);

            if (!geoResponse.ok) {
                throw new Error('City not found');
            }

            const geoData = await geoResponse.json();

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error('City not found');
            }

            const location = geoData.results[0];
            const lat = location.latitude;
            const lon = location.longitude;

            // Get weather data
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

            const weatherResponse = await fetch(weatherUrl);
            const weatherData = await weatherResponse.json();

            hideLoading();
            displayWeather(location, weatherData);
            displayForecast(weatherData);

        } catch (error) {
            hideLoading();
            showError();
        }
    }

    // Display current weather with animation
    function displayWeather(location, data) {
        const current = data.current;
        const hour = new Date().getHours();
        const weatherCode = current.weather_code;

        // Update location
        cityName.textContent = location.name;
        country.textContent = location.country_code || '';

        // Animate temperature
        animateValue(temp, 0, Math.round(current.temperature_2m), 1000);

        // Update condition and icon
        const iconCode = getWeatherIcon(weatherCode, hour < 6 || hour >= 20);
        weatherIcon.src = weatherIcons[iconCode] || weatherIcons['01d'];
        condition.textContent = weatherConditions[iconCode] || 'Unknown';

        // Update details with animation
        animateValue(humidity, 0, Math.round(current.relative_humidity_2m), 800);
        animateValue(wind, 0, Math.round(current.wind_speed_10m), 900);
        animateValue(feelsLike, 0, Math.round(current.apparent_temperature), 1000);

        // Set suffix after animation
        setTimeout(() => {
            humidity.textContent = Math.round(current.relative_humidity_2m) + '%';
            wind.textContent = Math.round(current.wind_speed_10m) + ' mph';
            feelsLike.textContent = Math.round(current.apparent_temperature) + '°';
        }, 1000);

        // Set background
        setBackground(weatherCode, hour);

        // Show weather container with animation
        weatherContainer.classList.add('visible');
        errorMessage.classList.remove('visible');
    }

    // Animate number value
    function animateValue(element, start, end, duration) {
        const range = end - start;
        const startTime = performance.now();

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const value = start + range * progress;
            element.textContent = Math.round(value);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    }

    // Display forecast
    function displayForecast(data) {
        const daily = data.daily;
        const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const today = new Date();

        forecastGrid.innerHTML = '';

        for (let i = 0; i < 5; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i + 1);

            const dayName = i === 0 ? 'Tomorrow' : days[date.getDay()];
            const weatherCode = daily.weather_code[i];
            const iconCode = getWeatherIcon(weatherCode, false);
            const high = Math.round(daily.temperature_2m_max[i]);
            const low = Math.round(daily.temperature_2m_min[i]);

            const card = document.createElement('div');
            card.className = 'forecast-card';
            card.innerHTML = `
                <div class="day">${dayName}</div>
                <img src="${weatherIcons[iconCode] || weatherIcons['01d']}" alt="Weather">
                <div class="temps">
                    <span class="high">${high}°</span>
                    <span class="low">${low}°</span>
                </div>
            `;

            forecastGrid.appendChild(card);
        }
    }

    // Show loading
    function showLoading() {
        loading.classList.add('visible');
        weatherContainer.classList.remove('visible');
        errorMessage.classList.remove('visible');
    }

    // Hide loading
    function hideLoading() {
        loading.classList.remove('visible');
    }

    // Show error
    function showError() {
        weatherContainer.classList.remove('visible');
        errorMessage.classList.add('visible');
    }

    // Handle search
    function handleSearch() {
        const city = cityInput.value.trim();
        if (city) {
            getWeather(city);
        }
    }

    // Event listeners
    searchBtn.addEventListener('click', handleSearch);

    cityInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            handleSearch();
        }
    });

    // Load default city
    getWeather('New York');
});