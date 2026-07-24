import { TwentyFourHourForecast, Region } from "@/types/weather";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface TodayForecastTableProps {
  twentyFourHour: TwentyFourHourForecast;
}

export default function TodayForecastTable({ twentyFourHour }: TodayForecastTableProps) {
  const regions = Object.values(Region);

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">Daily Forecast</h2>

      <div className="overflow-x-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg">
        <table className="w-full text-xs">
          <thead className="bg-gray-50 dark:bg-zinc-800 uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-zinc-800">
            <tr>
              <th className="p-3.5 text-left">Time Period</th>
              {regions.map((region) => (
                <th key={region} className="p-3.5 text-left capitalize">
                  {region}
                </th>
              ))}
              <th className="p-3.5 text-right">Temp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
            {twentyFourHour.periods.map((period, idx) => (
              <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                <td className="p-3.5 font-bold whitespace-nowrap">
                  {period.periodLabel}
                </td>

                {regions.map((region) => (
                  <td key={region} className="p-3.5 font-semibold text-blue-600 dark:text-blue-400">
                    <div className="flex items-center gap-1.5">
                      <span>{getWeatherIcon(period.regions[region])}</span>
                      <span>{period.regions[region]}</span>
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
  );
}
