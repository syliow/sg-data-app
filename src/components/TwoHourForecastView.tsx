import { TwoHourForecast } from "@/types/weather";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface TwoHourForecastViewProps {
  twoHour?: TwoHourForecast[];
}

function TownTable({ towns }: { towns: TwoHourForecast[] }) {
  return (
    <div className="overflow-x-auto bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg">
      <table className="w-full text-xs">
        <thead className="bg-gray-50 dark:bg-zinc-800/60 uppercase font-semibold text-gray-500 border-b border-gray-200 dark:border-zinc-800">
          <tr>
            <th className="p-3 text-left">Town / Area</th>
            <th className="p-3 text-right">Forecast</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 dark:divide-zinc-800/80">
          {towns.map((item) => (
            <tr key={item.area} className="hover:bg-gray-50/50 dark:hover:bg-zinc-800/30">
              <td className="p-3 font-semibold text-left">
                {item.area}
              </td>
              <td className="p-3 text-right">
                <div className="inline-flex items-center gap-1.5 text-blue-600 dark:text-blue-400 font-semibold">
                  <span>{getWeatherIcon(item.forecast)}</span>
                  <span>{item.forecast}</span>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function TwoHourForecastView({ twoHour = [] }: TwoHourForecastViewProps) {
  const half = Math.ceil(twoHour.length / 2);
  const firstHalf = twoHour.slice(0, half);
  const secondHalf = twoHour.slice(half);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center border-b border-gray-200 dark:border-zinc-800 pb-2">
        <h2 className="text-xl font-bold">2 Hour Forecast</h2>
        <span className="text-xs font-semibold px-3 py-1 rounded-full bg-gray-100 dark:bg-zinc-800 text-gray-500">
          Total: {twoHour.length} towns
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <TownTable towns={firstHalf} />
        <TownTable towns={secondHalf} />
      </div>
    </div>
  );
}
