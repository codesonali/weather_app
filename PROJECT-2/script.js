document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const temperatureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "13bc1df691085da3aa7e181d7f6424c1";
  const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

  // Click handler
  getWeatherBtn.addEventListener("click", async () => {
    const city = cityInput.value.trim();
    if (!city) {
      errorMessage.textContent = "Please enter a city name.";
      showError();
      return;
    }

    try {
      const weatherData = await fetchWeatherData(city);
      displayWeatherData(weatherData);
    } catch (err) {
      console.error(err);
      errorMessage.textContent = "City not found. Please try again!";
      showError();
    }
  });

  // Allow Enter key to trigger search
  cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") getWeatherBtn.click();
  });

  async function fetchWeatherData(city) {
    const url = `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
    console.log("Request URL:", url);
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data;
  }

  function displayWeatherData(data) {
    if (!data || !data.main || !data.weather) {
      errorMessage.textContent = "Unexpected response from weather service.";
      showError();
      return;
    }

    const { name, main, weather } = data;
    cityNameDisplay.textContent = name || "—";
    temperatureDisplay.textContent = `Temperature: ${Math.round(main.temp)}°C`;
    descriptionDisplay.textContent = weather[0].description || "—";

    weatherInfo.classList.remove("hidden");
    errorMessage.classList.add("hidden");
  }

  function showError() {
    weatherInfo.classList.add("hidden");
    errorMessage.classList.remove("hidden");
  }
});

