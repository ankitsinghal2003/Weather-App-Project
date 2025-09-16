export const getWeatherIcon = (weather) => {
  const iconMap = {
    Clear: "Sun",
    Clouds: "Cloud",
    Rain: "CloudRain",
    Drizzle: "CloudDrizzle",
    Thunderstorm: "CloudLightning",
    Snow: "CloudSnow",
    Mist: "CloudFog",
    Fog: "CloudFog",
    Haze: "CloudFog",
    Dust: "Wind",
    Sand: "Wind",
    Ash: "Wind",
    Squall: "Wind",
    Tornado: "Tornado",
  };

  return iconMap[weather.main] || "Cloud";
};

export const formatTemperature = (temp, unit) => {
  if (unit === "F") {
    return Math.round((temp * 9) / 5 + 32);
  }
  return Math.round(temp);
};

export const formatTime = (timestamp) => {
  return new Date(timestamp * 1000).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",

  });
};

export const formatDate = (timestamp) => {
    return new Date(timestamp * 1000).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
    });
};

export const getwindDirection = (degree) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degree / 45) % 8;
    return directions[index];
}



