import { TwentyFourHourForecast, TwoHourForecast, FourDayForecastItem } from "@/types/weather";

export const mockTwentyFourHour: TwentyFourHourForecast = {
  date: "2026-07-25",
  updatedAt: "12:11",
  generalForecast: "Thundery Showers",
  validPeriodText: "12 PM 25 Jul to 12 PM 26 Jul",
  temperature: { low: 24, high: 32, unit: "°C" },
  humidity: { low: 60, high: 95, unit: "%" },
  wind: { direction: "SSW", speedRange: "10 – 20 km/h" },
  periods: [
    {
      periodLabel: "Midday to 6 pm 25 Jul",
      regions: {
        north: "Showers",
        south: "Showers",
        east: "Showers",
        west: "Showers",
        central: "Showers",
      },
    },
  ],
};

export const mockTwoHour: TwoHourForecast[] = [
  { area: "Ang Mo Kio", forecast: "Thundery Showers" },
  { area: "Bedok", forecast: "Cloudy" },
];

export const mockFourDay: FourDayForecastItem[] = [
  {
    day: "Saturday",
    date: "2026-07-25",
    forecast: "Thundery Showers",
    summary: "Thundery showers mainly over northern and western Singapore.",
    temperature: { low: 24, high: 32, unit: "°C" },
    humidity: { low: 60, high: 95, unit: "%" },
    wind: { direction: "SSW", speedRange: "10-20 km/h" },
  },
];
