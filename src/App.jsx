import React from "react";
import "./App.css";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useWeather } from "./hooks/useWeather";
import SearchBar from "./components/SearchBar";
import WeatherForecast from "./components/WeatherForecast";
import WeatherCard from "./components/WeatherCard";
import ForecastPage from "./components/ForecastPage";
// import WeatherAPI from "./api/WeatherAPI";


function HomePage() {
  const {
    weatherData,
    forecastData,
    loading,
    error,
    unit,
    fetchWeather,
    fetchWeatherByLocation,
    toggleUnit,
    needsSearch,
  } = useWeather();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://plus.unsplash.com/premium_photo-1673603988651-99f79e4ae7d3?fm=jpg&q=60&w=3000')`,
        }}
      ></div>

      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 via-purple-900/30 to-indigo-900/30"></div>

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/20"></div>

      <div className="relative max-w-7xl mx-auto">
        {/* Header section */}
        <div className="text-center mb-12">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 drop-shadow-2xl tracking-tight">
              Weather App
            </h1>
            <p className="text-white text-base sm:text-lg md:text-xl lg:text-2xl drop-shadow-2xl text-center leading-snug px-2">
              Get real-time weather updates for any city worldwide.
            </p>
          </div>

          {/* Search Bar */}
          {needsSearch && (
            <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 lg:space-y-0 lg:space-x-6 mb-16">
              <SearchBar
                onSearch={fetchWeather}
                onSearchLocation={fetchWeatherByLocation}
                loading={loading}
              />
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="space-y-8 text-center">
          {loading && <p className="text-white">Loading...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {weatherData && (
            <div className="text-white">
              <h2 className="text-3xl font-semibold">{weatherData.name}</h2>
              <p className="text-xl">
                {Math.round(weatherData.main.temp)}°
                {unit === "metric" ? "C" : "F"} |{" "}
                {weatherData.weather[0].description}
              </p>
            </div>
          )}

          {/* Conditional Rendering */}
          {weatherData && !loading && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
              <div className="xl:col-span-2">
                <WeatherCard
                  weather={weatherData}
                  unit={unit}
                  toggleUnit={toggleUnit}
                />
              </div>
              <div className="xl:col-span-1">
                {/* Show small forecast preview */}
                {forecastData && (
                  <WeatherForecast forecast={forecastData} unit={unit} />
                )}
              </div>
            </div>
          )}

          {/* Button to go to ForecastPage */}
          {forecastData && (
            <div className="mt-8">
              <Link
                to="/forecast"
                className="px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all"
              >
                View Full 5-Day Forecast
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/forecast" element={<ForecastPage />} />
      </Routes>
    </Router>
  );
}

export default App;
