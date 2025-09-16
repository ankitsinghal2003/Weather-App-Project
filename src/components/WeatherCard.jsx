// src/components/WeatherCard.jsx
import React from "react";
import {
  MapPin,
  Sunrise,
  Sunset,
  Thermometer,
  Wind,
  Droplet,
  Eye,
  Gauge,
} from "lucide-react";
import { getWeatherIcon, formatTemperature } from "../utils/weatherutlis";
import * as LucideIcons from "lucide-react";
import { useNavigate } from "react-router-dom";



function WeatherCard({ weather, unit }) {
  const navigate = useNavigate();

  // Pick correct weather icon
  const iconName = getWeatherIcon(weather.weather[0]);
  const IconComponent = LucideIcons[iconName] || LucideIcons["Cloud"];

  // Extra weather stats
  const WeatherStats = [
    {
      icon: Eye,
      label: "Visibility",
      value: `${(weather.visibility / 1000).toFixed(1)} km`,
      color: "text-blue-300",
    },
    {
      icon: Gauge,
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      color: "text-green-300",
    },
    {
      icon: Droplet,
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      color: "text-cyan-300",
    },
    {
      icon: Wind,
      label: "Wind Speed",
      value: `${weather.wind.speed} m/s`,
      color: "text-green-300",
    },
    {
      icon: Thermometer,
      label: "Feels Like",
      value: `${formatTemperature(weather.main.feels_like, unit)}°${
        unit === "metric" ? "C" : "F"
      }`,
      color: "text-orange-300",
    },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl hover:bg-white/15 transition-all duration-500">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-white/10 rounded-full">
            <MapPin className="w-5 h-5 text-white/80" />
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg">{weather.name}</h2>
            <p className="text-white/60 text-sm">{weather.sys.country}</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-white/50 text-xs">
            {new Date(weather.dt * 1000).toLocaleString("en-US", {
              weekday: "long",
              month: "short",
              day: "numeric",
            })}
          </div>
          <div className="text-white/50 text-xs">
            {new Date(weather.dt * 1000).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </div>
        </div>
      </div>

      {/* Main Weather Info */}
      <div className="flex items-center justify-center space-x-8 mb-8">
        <div className="flex-1">
          <div className="text-7xl font-bold text-white mb-3 tracking-tight">
            {formatTemperature(weather.main.temp, unit)}°
            {unit === "metric" ? "C" : "F"}
          </div>

          <div className="text-white/70 capitalize text-lg">
            {weather.weather[0].description}
          </div>

          <div className="flex items-center space-x-4 text-white/60 text-sm">
            <span>H: {formatTemperature(weather.main.temp_max, unit)}°</span>
            <span>L: {formatTemperature(weather.main.temp_min, unit)}°</span>
          </div>
        </div>

        <div className="p-6 bg-white/10 rounded-full hover:scale-110 transition-transform duration-300">
          <IconComponent size={60} className="drop-shadow-2xl text-white" />
        </div>
      </div>

      {/* Weather Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {WeatherStats.map((stat, index) => (
          <div
            className="bg-white/5 backdrop-blur-sm rounded-2xl p-4 hover:bg-white/10 transition-all duration-300 group"
            key={index}
          >
            <div className="flex items-center space-x-3 mb-2">
              <div className="p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-all">
                <stat.icon className={`w-4 h-4 ${stat.color}`} />
              </div>
              <span className="text-white/70 text-sm font-medium">
                {stat.label}
              </span>
            </div>
            <div className="text-white font-semibold text-lg pl-11">
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* Sunrise & Sunset */}
      <div className="flex justify-between items-center text-white/80 mb-6">
        <div className="flex items-center space-x-2">
          <Sunrise className="w-5 h-5 text-yellow-300" />
          <span>
            {new Date(weather.sys.sunrise * 1000).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Sunset className="w-5 h-5 text-orange-400" />
          <span>
            {new Date(weather.sys.sunset * 1000).toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </span>
        </div>
      </div>

      {/* 5-Day Forecast Button */}
      <button
        onClick={() => navigate("/forecast")}
        className="w-full mt-4 py-4 bg-gradient-to-r from-blue-500 to-indigo-500 text-white font-bold rounded-2xl shadow-lg hover:from-blue-600 hover:to-indigo-600 transition-all text-lg"
      >
        Check 5-Day Forecast
      </button>
    </div>
  );
}

export default WeatherCard;
