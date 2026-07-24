import { FourDayForecastItem } from "@/types/weather";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface FourDayForecastViewProps {
  fourDay?: FourDayForecastItem[];
}

export default function FourDayForecastView({ fourDay = [] }: FourDayForecastViewProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold">4 Day Forecast</h2>

      <div className="overflow-x-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg">
        <table className="w-full text-xs">
          <thead className="bg-gray-50 dark:bg-zinc-800 uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-zinc-800">
            <tr>
              <th className="p-3.5 text-left">Date</th>
              <th className="p-3.5 text-left">Conditions</th>
              <th className="p-3.5 text-left">Low</th>
              <th className="p-3.5 text-left">High</th>
              <th className="p-3.5 text-right">Wind</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-zinc-800">
            {fourDay.map((item) => (
              <tr key={item.date} className="hover:bg-gray-50 dark:hover:bg-zinc-800/50">
                <td className="p-3.5 font-bold whitespace-nowrap">
                  <span>{item.date}</span>
                  <span className="text-gray-500 font-normal ml-1.5">
                    ({item.day})
                  </span>
                </td>

                <td className="p-3.5 font-semibold text-blue-600 dark:text-blue-400">
                  <div className="inline-flex items-center gap-2">
                    <span className="text-base">{getWeatherIcon(item.forecast)}</span>
                    <span>{item.forecast}</span>
                  </div>
                </td>

                <td className="p-3.5 font-bold whitespace-nowrap">
                  {item.temperature.low}°
                </td>

                <td className="p-3.5 font-bold whitespace-nowrap">
                  {item.temperature.high}°
                </td>

                <td className="p-3.5 text-right whitespace-nowrap">
                  <div className="font-semibold">{item.wind.speedRange}</div>
                  <div className="text-gray-500 font-normal">{item.wind.direction}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
