"use client";

import { useState } from "react";
import { FourDayForecastItem } from "@/types/weather";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface FourDayForecastViewProps {
  fourDay?: FourDayForecastItem[];
}

export default function FourDayForecastView({ fourDay = [] }: FourDayForecastViewProps) {
  const [expandedDate, setExpandedDate] = useState<string | null>(null);

  const toggleExpand = (date: string) => {
    setExpandedDate((prev) => (prev === date ? null : date));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center border-b border-gray-200 dark:border-zinc-800 pb-2">
        <h2 className="text-xl font-bold">4 Day Forecast</h2>
        <span className="text-xs text-gray-500">
          Click any row for detailed forecast
        </span>
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg overflow-hidden text-xs">
        {/* Header */}
        <div className="grid grid-cols-12 bg-gray-50 dark:bg-zinc-800 uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-zinc-800 p-3.5">
          <div className="col-span-3">Date</div>
          <div className="col-span-3">Conditions</div>
          <div className="col-span-2">Low</div>
          <div className="col-span-2">High</div>
          <div className="col-span-2 text-right">Wind</div>
        </div>

        {/* Rows */}
        <div className="divide-y divide-gray-100 dark:divide-zinc-800">
          {fourDay.map((item) => {
            const isExpanded = expandedDate === item.date;

            return (
              <div key={item.date}>
                {/* Main Row */}
                <div
                  onClick={() => toggleExpand(item.date)}
                  className={`grid grid-cols-12 items-center p-3.5 cursor-pointer transition-colors ${
                    isExpanded
                      ? "bg-blue-50/50 dark:bg-zinc-800"
                      : "hover:bg-gray-50 dark:hover:bg-zinc-800/40"
                  }`}
                >
                  <div className="col-span-3 font-bold whitespace-nowrap">
                    <span>{item.date}</span>
                    <span className="text-gray-500 font-normal ml-1.5">
                      ({item.day})
                    </span>
                  </div>

                  <div className="col-span-3 font-semibold text-blue-600 dark:text-blue-400 flex items-center gap-2">
                    <span className="text-base">{getWeatherIcon(item.forecast)}</span>
                    <span>{item.forecast}</span>
                  </div>

                  <div className="col-span-2 font-bold whitespace-nowrap">
                    {item.temperature.low}°
                  </div>

                  <div className="col-span-2 font-bold whitespace-nowrap">
                    {item.temperature.high}°
                  </div>

                  <div className="col-span-2 text-right flex items-center justify-end gap-2 whitespace-nowrap">
                    <div>
                      <div className="font-semibold">{item.wind.speedRange}</div>
                      <div className="text-gray-500 font-normal">{item.wind.direction}</div>
                    </div>

                    <span className={`text-xs ${isExpanded ? "text-blue-600 dark:text-blue-400 font-bold" : "text-gray-400"}`}>
                      {isExpanded ? "▲" : "▼"}
                    </span>
                  </div>
                </div>

                {/* Expanded Details Card */}
                {isExpanded && (
                  <div className="p-4 bg-gray-50/80 dark:bg-zinc-800/50 border-t border-gray-200 dark:border-zinc-800 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{getWeatherIcon(item.forecast)}</span>
                      <span className="text-3xl font-bold">
                        {item.temperature.low}°
                      </span>
                    </div>

                    <p className="text-sm font-medium leading-relaxed">
                      {item.forecast}. Temperatures ranging between {item.temperature.low}°C and {item.temperature.high}°C with relative humidity from {item.humidity.low}% to {item.humidity.high}%.
                    </p>

                    <div className="border-t border-gray-200 dark:border-zinc-800" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <span className="text-gray-500 font-medium flex items-center gap-1.5">
                          <span>💧</span>
                          <span>Humidity</span>
                        </span>
                        <p className="font-bold text-sm mt-1">
                          {item.humidity.low}% – {item.humidity.high}%
                        </p>
                      </div>

                      <div>
                        <span className="text-gray-500 font-medium flex items-center gap-1.5">
                          <span>📝</span>
                          <span>Forecast Summary</span>
                        </span>
                        <p className="font-bold text-sm mt-1">
                          {item.summary}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
