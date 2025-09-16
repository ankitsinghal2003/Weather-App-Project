import React from "react"
import { Calendar, Droplets } from "lucide-react"
import * as LucideIcons from "lucide-react"
import { formatTemperature } from "../utils/weatherutlis"
import { getWeatherIcon } from "../utils/weatherutlis"

function WeatherForecast({ forecast, unit }) {
  if (!forecast || !forecast.list) return null

  // Group forecast by day and pick entry closest to 12:00
  const groupByDay = (list) => {
    const map = {}
    list.forEach((item) => {
      const date = new Date(item.dt * 1000)
      const day = date.toISOString().slice(0, 10)
      if (!map[day]) map[day] = []
      map[day].push(item)
    })

    return Object.entries(map).map(([day, items]) => {
      let best = items[0]
      let bestDiff = 24
      items.forEach((it) => {
        const h = new Date(it.dt * 1000).getHours()
        const d = Math.abs(h - 12) // closest to noon
        if (d < bestDiff) {
          best = it
          bestDiff = d
        }
      })
      return { day, entry: best }
    })
  }

  const dailyForecast = groupByDay(forecast.list).slice(0, 5)

  return (
    <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-8">
        <div className="p-2 bg-white/10 rounded-full">
          <Calendar className="w-6 h-6 text-white/80" />
        </div>
        <h2 className="text-2xl font-bold text-white">5 Day Forecast</h2>
      </div>

      {/* Forecast cards */}
      <div className="space-y-4">
        {dailyForecast.map(({ day, entry }, idx) => {
          const iconName = getWeatherIcon(entry.weather[0])
          const IconComponent = LucideIcons[iconName] || LucideIcons["Cloud"]

          return (
            <div
              key={idx}
              className="flex items-center justify-between p-5 bg-white/5 backdrop-blur-sm rounded-2xl 
              hover:bg-white/10 transition-all duration-300 group border border-white/10"
            >
              <div className="flex items-center space-x-5 flex-1">
                <IconComponent className="w-10 h-10 text-white" />

                <div className="flex-1">
                  <div className="text-white font-semibold text-lg">
                    {new Date(day).toLocaleDateString(undefined, {
                      weekday: "long",
                      month: "short",
                      day: "numeric",
                    })}
                  </div>

                  <div className="text-gray-300 capitalize font-medium">
                    {entry.weather[0].description}
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <Droplets className="w-4 h-4 text-blue-300" />
                  <span className="text-sm font-medium text-white">
                    {entry.main.humidity}%
                  </span>
                </div>
                <div className="text-right">
                  <div className="text-white font-bold text-xl">
                    {formatTemperature(entry.main.temp_max, unit)}°
                  </div>
                  <div className="text-white font-medium text-sm">
                    {formatTemperature(entry.main.temp_min, unit)}°
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default WeatherForecast
