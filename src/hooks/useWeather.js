import { useState, useEffect } from "react";
import {
  fetchWeatherByCoords,
  fetchWeatherByCity,
  getWeatherForecast,
} from "../Services/WeatherAPI";

export function useWeather() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [needsSearch, setNeedsSearch] = useState(false);

  // Try getting user's location on load
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords;
          await fetchWeatherByLocation(latitude, longitude);
        },
        (err) => {
          console.log("User denied location:", err);
          setNeedsSearch(true);
        }
      );
    } else {
      setNeedsSearch(true);
    }
  }, []);

  // Fetch weather by city name
  const fetchWeather = async (city) => {
    try {
      setLoading(true);
      setError("");
      const weather = await fetchWeatherByCity(city, unit);
      setWeatherData(weather);

      const forecast = await getWeatherForecast(city, unit);
      setForecastData(forecast);

      setNeedsSearch(false);
    } catch (err) {
      setError(err?.message || String(err) || "Failed to fetch weather");
    } finally {
      setLoading(false);
    }
  };

  // Fetch weather by coordinates
  const fetchWeatherByLocation = async (lat, lon) => {
    try {
      setLoading(true);
      setError("");
      const weather = await fetchWeatherByCoords(lat, lon, unit);
      setWeatherData(weather);

      const forecast = await getWeatherForecast(weather.name, unit);
      setForecastData(forecast);

      setNeedsSearch(false);
    } catch (err) {
      setError(err?.message || String(err) || "Failed to fetch location weather");
      setNeedsSearch(true);
    } finally {
      setLoading(false);
    }
  };

  // Toggle units and refetch data
  const toggleUnit = async () => {
    const newUnit = unit === "metric" ? "imperial" : "metric";
    setUnit(newUnit);

    // Refetch current weather if available
    if (weatherData?.name) {
      await fetchWeather(weatherData.name);
    } else if (weatherData?.coord) {
      const { lat, lon } = weatherData.coord;
      await fetchWeatherByLocation(lat, lon);
    }
  };

  return {
    weatherData,
    forecastData,
    loading,
    error,
    unit,
    needsSearch,
    fetchWeather,
    fetchWeatherByLocation,
    toggleUnit,
  };
}
