import React from "react";
import { useNavigate } from "react-router-dom";
import WeatherForecast from "./WeatherForecast";
import { useWeather } from "../hooks/useWeather";

function ForecastPage() {
  const { forecastData, unit, loading, error } = useWeather();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=2000&q=80')`,
        }}
      ></div>

      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/40 via-purple-900/30 to-blue-900/40"></div>

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      <div className="relative max-w-6xl mx-auto p-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-white drop-shadow-2xl">
            5-Day Forecast
          </h1>
          <button
            onClick={() => navigate("/")}
            className="px-5 py-2 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-all"
          >
            ← Back to Home
          </button>
        </div>

        {/* Main Forecast Content */}
        <div>
          {loading && <p className="text-white">Loading forecast...</p>}
          {error && <p className="text-red-400">{error}</p>}

          {forecastData ? (
            <WeatherForecast forecast={forecastData} unit={unit} />
          ) : (
            <p className="text-white/80 text-lg">
              No forecast data available. Please search a city first.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ForecastPage;
