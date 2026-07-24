"use client";

import { useState } from "react";
import { TwentyFourHourForecast, ForecastNavTab, Region } from "@/types/weather";
import ForecastNavBar from "@/components/ForecastNavBar";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface ForecastsViewProps {
  twentyFourHour: TwentyFourHourForecast;
}

export default function ForecastsView({ twentyFourHour }: ForecastsViewProps) {
  const [forecastNavTab, setForecastNavTab] = useState<ForecastNavTab>("Today");
  const regions = Object.values(Region);

  return (
    <div className="space-y-6">
      <ForecastNavBar activeTab={forecastNavTab} onTabChange={setForecastNavTab} />

      {forecastNavTab === "Today" && twentyFourHour && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Daily Forecast
          </h2>

          <div className="overflow-x-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 dark:bg-zinc-800/60 text-xs uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-zinc-800">
                <tr>
                  <th className="p-3.5">Time Period</th>
                  {regions.map((region) => (
                    <th key={region} className="p-3.5 capitalize">
                      {region}
                    </th>
                  ))}
                  <th className="p-3.5 text-right">Temp</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-zinc-800/80 text-xs">
                {twentyFourHour.periods.map((period, idx) => (
                  <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30">
                    <td className="p-3.5 font-bold whitespace-nowrap">
                      {period.periodLabel}
                    </td>

                    {regions.map((region) => (
                      <td key={region} className="p-3.5">
                        <div className="flex items-center gap-1.5">
                          <span>{getWeatherIcon(period.regions[region])}</span>
                          <span className="font-medium">{period.regions[region]}</span>
                        </div>
                      </td>
                    ))}

                    <td className="p-3.5 font-bold text-right whitespace-nowrap">
                      {twentyFourHour.temperature.low}° – {twentyFourHour.temperature.high}°
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
