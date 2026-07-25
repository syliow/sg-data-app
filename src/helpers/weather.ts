import {
  TwoHourForecast,
  TwentyFourHourForecast,
  FourDayForecastItem,
  RawTwoHourForecastItem,
  RawTwentyFourHourPeriod,
  RawFourDayForecastItem,
} from "@/types/weather";
import { handleResponseError } from "@/helpers/ErrorHandler";

const BASE_URL = process.env.DATA_GOV_BASE_URL;

// Fetch 2-Hour Weather Forecast
export async function getTwoHourForecast(): Promise<TwoHourForecast[]> {
  const res = await fetch(`${BASE_URL}/two-hr-forecast`, {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    handleResponseError(res);
  }

  const json = await res.json();
  const forecasts: RawTwoHourForecastItem[] = json.data.items[0].forecasts;

  return forecasts.map((item: RawTwoHourForecastItem) => ({
    area: item.area,
    forecast: item.forecast,
  }));
}

// Fetch 24-Hour Weather Forecast
export async function getTwentyFourHourForecast(): Promise<TwentyFourHourForecast> {
  const res = await fetch(`${BASE_URL}/twenty-four-hr-forecast`, {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    handleResponseError(res);
  }

  const json = await res.json();
  const record = json.data.records[0];
  const general = record.general;

  const periods = record.periods.map((p: RawTwentyFourHourPeriod) => ({
    periodLabel: p.timePeriod.text,
    regions: {
      north: p.regions.north.text,
      south: p.regions.south.text,
      east: p.regions.east.text,
      west: p.regions.west.text,
      central: p.regions.central.text,
    },
  }));

  // Simple string slice for clean time output (e.g., "23:41")
  const formattedTime = record.updatedTimestamp.split("T")[1]?.slice(0, 5) || record.updatedTimestamp;

  return {
    date: record.date,
    updatedAt: formattedTime,
    generalForecast: general.forecast.text,
    validPeriodText: general.validPeriod.text,
    temperature: {
      low: general.temperature.low,
      high: general.temperature.high,
      unit: "°C",
    },
    humidity: {
      low: general.relativeHumidity.low,
      high: general.relativeHumidity.high,
      unit: "%",
    },
    wind: {
      direction: general.wind.direction,
      speedRange: `${general.wind.speed.low} – ${general.wind.speed.high} km/h`,
    },
    periods,
  };
}

// Fetch 4-Day Weather Forecast
export async function getFourDayForecast(): Promise<FourDayForecastItem[]> {
  const res = await fetch(`${BASE_URL}/four-day-outlook`, {
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    handleResponseError(res);
  }

  const json = await res.json();
  const forecasts: RawFourDayForecastItem[] = json.data.records[0].forecasts;

  return forecasts.map((f: RawFourDayForecastItem) => ({
    day: f.day,
    date: f.timestamp.split("T")[0],
    forecast: f.forecast.text,
    summary: f.forecast.summary || f.forecast.text,
    temperature: {
      low: f.temperature.low,
      high: f.temperature.high,
      unit: "°C",
    },
    humidity: {
      low: f.relativeHumidity.low,
      high: f.relativeHumidity.high,
      unit: "%",
    },
    wind: {
      direction: f.wind.direction,
      speedRange: `${f.wind.speed.low}-${f.wind.speed.high} km/h`,
    },
  }));
}
