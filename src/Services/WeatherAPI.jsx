const API_KEY = "254496820db57d941af72462ff851f1d";
const BASE_URL = "https://api.openweathermap.org/data/2.5";
const GEO_URL = "https://api.openweathermap.org/geo/1.0";

// Fetch weather by city name
export const fetchWeatherByCity = async (city, unit = "metric") => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=${unit}`
    );

    if (!response.ok) {
      if (response.status === 404) throw new Error(`City ${city} not found.`);
      if (response.status === 401) throw new Error("Invalid API key.");
      throw new Error("Failed to fetch weather data.");
    }

    const data = await response.json();
    if (!data.dt) data.dt = Math.floor(Date.now() / 1000);
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch"))
      throw new Error("Network error. Please check your connection.");
    throw error;
  }
};

// Fetch weather by coordinates
export const fetchWeatherByCoords = async (lat, lon, unit = "metric") => {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=${unit}`
    );

    if (!response.ok) {
      if (response.status === 404) throw new Error("Location not found.");
      if (response.status === 401) throw new Error("Invalid API key.");
      throw new Error("Failed to fetch weather data.");
    }

    const data = await response.json();
    if (!data.dt) data.dt = Math.floor(Date.now() / 1000);
    return data;
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch"))
      throw new Error("Network error. Please check your connection.");
    throw error;
  }
};

// Get 5-day forecast
export const getWeatherForecast = async (city, unit = "metric") => {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${city}&appid=${API_KEY}&units=${unit}`
    );

    if (!response.ok) {
      if (response.status === 404) throw new Error(`City ${city} not found.`);
      if (response.status === 401) throw new Error("Invalid API key.");
      throw new Error("Failed to fetch forecast data.");
    }

    return await response.json();
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch"))
      throw new Error("Network error. Please check your connection.");
    throw error;
  }
};

// Search cities (Geo API)
export const searchCities = async (query) => {
  try {
    const response = await fetch(
      `${GEO_URL}/direct?q=${query}&limit=5&appid=${API_KEY}`
    );

    if (!response.ok) {
      if (response.status === 404) throw new Error(`City ${query} not found.`);
      if (response.status === 401) throw new Error("Invalid API key.");
      throw new Error("Failed to fetch city data.");
    }

    const data = await response.json();

    return data.map((city) => ({
      name: city.name,
      state: city.state || "",
      country: city.country,
      lat: city.lat,
      lon: city.lon,
    }));
  } catch (error) {
    if (error instanceof TypeError && error.message.includes("fetch"))
      throw new Error("Network error. Please check your connection.");
    throw error;
  }
};
