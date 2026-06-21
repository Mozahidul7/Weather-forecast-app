// WeatherAPI.com key provided by the user
const API_KEY = 'd62777793fbb4092a4613354262006'; 

// DOM Elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const errorMsg = document.getElementById('error-msg');
const loader = document.getElementById('loader');
const weatherCard = document.getElementById('weather-card');

// Weather Data Elements
const cityName = document.getElementById('city-name');
const dateElement = document.getElementById('date');
const weatherIcon = document.getElementById('weather-icon');
const temperature = document.getElementById('temperature');
const condition = document.getElementById('condition');
const humidity = document.getElementById('humidity');
const windSpeed = document.getElementById('wind-speed');

// Helper Function: Format Date
const formatDate = () => {
    const options = { weekday: 'long', day: 'numeric', month: 'long' };
    return new Date().toLocaleDateString('en-US', options);
};

// Main function to fetch weather data from WeatherAPI.com
const fetchWeather = async (city) => {
    // 1. Validate empty input
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    // 2. Hide previous data/errors and show loading animation
    errorMsg.style.display = 'none';
    weatherCard.classList.add('hidden');
    loader.classList.remove('hidden');

    try {
        // 3. Fetch data using Async/Await and fetch API
        const response = await fetch(
            `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`
        );

        // 4. Handle HTTP errors
        if (!response.ok) {
            if (response.status === 400) {
                throw new Error('City not found. Please check the spelling.');
            } else if (response.status === 401 || response.status === 403) {
                throw new Error('Invalid API Key or API error.');
            } else {
                throw new Error('An error occurred while fetching weather data.');
            }
        }

        // 5. Parse JSON data
        const data = await response.json();

        // 6. Update UI with fetched data
        updateUI(data);

    } catch (error) {
        // Handle caught errors
        showError(error.message);
        loader.classList.add('hidden');
    }
};

// Function to update the DOM with weather data
const updateUI = (data) => {
    // Set City and Country
    cityName.textContent = `${data.location.name}, ${data.location.country}`;
    
    // Set current date
    dateElement.textContent = formatDate();
    
    // Set temperature (rounded)
    temperature.innerHTML = `${Math.round(data.current.temp_c)}<span>°C</span>`;
    
    // Set condition description
    condition.textContent = data.current.condition.text;
    
    // Set humidity and wind speed
    humidity.textContent = `${data.current.humidity}%`;
    windSpeed.textContent = `${Math.round(data.current.wind_kph)} km/h`;
    
    // Set dynamic weather icon from WeatherAPI
    // Icon URLs from WeatherAPI usually start with "//cdn.weatherapi.com/...", so we add "https:"
    weatherIcon.src = `https:${data.current.condition.icon}`;

    // Hide loader and show weather card with smooth transition
    loader.classList.add('hidden');
    weatherCard.classList.remove('hidden');
};

// Function to display error messages
const showError = (message) => {
    errorMsg.textContent = message;
    errorMsg.style.display = 'block';
};

// Event Listeners
searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    fetchWeather(city);
});

cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const city = cityInput.value.trim();
        fetchWeather(city);
    }
});
