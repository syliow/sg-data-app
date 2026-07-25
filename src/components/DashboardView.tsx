import { TwentyFourHourForecast } from "@/types/weather";
import { getWeatherIcon } from "@/helpers/WeatherIcons";

interface DashboardViewProps {
  twentyFourHour: TwentyFourHourForecast;
}

export default function DashboardView({ twentyFourHour }: DashboardViewProps) {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-200 dark:border-zinc-800 pb-3">
        <h1 className="text-2xl font-bold">Weather Overview</h1>

        <div className="text-xs text-gray-500 font-medium sm:text-right">
          Last updated: <span className="font-semibold text-gray-700 dark:text-gray-300">{twentyFourHour.updatedAt}</span>
        </div>
      </div>

      {/* Weather Summary Container */}
      <div className="space-y-2.5">
        <div className="px-1 text-base sm:text-lg font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
          <span>Singapore</span>
          <span className="text-gray-400 font-normal">•</span>
          <span className="text-blue-600 dark:text-blue-400">{twentyFourHour.date}</span>
        </div>

        {/* Light Blue Weather Summary Card */}
        <div className="rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200/80 dark:border-blue-900/60 p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-3">
              <div className="text-5xl sm:text-6xl font-extrabold tracking-tight">
                {twentyFourHour.temperature.high}°C
              </div>

              <div className="text-sm font-medium flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>High <strong>{twentyFourHour.temperature.high}°C</strong></span>
                <span>•</span>
                <span>Low <strong>{twentyFourHour.temperature.low}°C</strong></span>
              </div>

              <div className="text-xs text-gray-500 dark:text-gray-400 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Humidity <strong>{twentyFourHour.humidity.low}% – {twentyFourHour.humidity.high}%</strong></span>
                <span>•</span>
                <span>Wind <strong>{twentyFourHour.wind.speedRange} {twentyFourHour.wind.direction}</strong></span>
              </div>
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <span className="text-6xl sm:text-7xl">{getWeatherIcon(twentyFourHour.generalForecast)}</span>
              <span className="text-lg font-bold mt-2 text-blue-600 dark:text-blue-400">{twentyFourHour.generalForecast}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2x2 Metric Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Forecast */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between text-gray-500 font-medium">
            <span className="text-sm">24-Hr Overall Forecast</span>
            <span className="text-3xl">{getWeatherIcon(twentyFourHour.generalForecast)}</span>
          </div>
          <p className="text-2xl font-bold mt-2">
            {twentyFourHour.generalForecast}
          </p>
        </div>

        {/* Temperature */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between text-gray-500 font-medium">
            <span className="text-sm">Expected Temperature</span>
            <span className="text-3xl">🌡️</span>
          </div>
          <p className="text-2xl font-bold mt-2">
            {twentyFourHour.temperature.low}°C – {twentyFourHour.temperature.high}°C
          </p>
        </div>

        {/* Humidity */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between text-gray-500 font-medium">
            <span className="text-sm">Relative Humidity</span>
            <span className="text-3xl">💧</span>
          </div>
          <p className="text-2xl font-bold mt-2">
            {twentyFourHour.humidity.low}% – {twentyFourHour.humidity.high}%
          </p>
        </div>

        {/* Wind */}
        <div className="bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-xl p-6 flex flex-col justify-between min-h-[160px]">
          <div className="flex items-center justify-between text-gray-500 font-medium">
            <span className="text-sm">Wind Condition</span>
            <span className="text-3xl">💨</span>
          </div>
          <div>
            <p className="text-2xl font-bold mt-2">
              {twentyFourHour.wind.speedRange}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Wind direction: <span className="font-semibold">{twentyFourHour.wind.direction}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
