import {
  TwoHourForecast,
  TwentyFourHourForecast,
  FourDayForecastItem,
  RawTwoHourForecastItem,
  RawTwentyFourHourPeriod,
  RawFourDayForecastItem,
} from "@/types/weather";

// Fetch 2-Hour Weather Forecast
export async function getTwoHourForecast(): Promise<TwoHourForecast[]> {
  const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast", {
    next: { revalidate: 60 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch 2-hour weather forecast (Status: ${res.status})`);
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
  const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast", {
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch 24-hour weather forecast (Status: ${res.status})`);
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

  return {
    updatedAt: record.updatedTimestamp,
    generalForecast: general.forecast.text,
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
    periods,
  };
}

// Fetch 4-Day Weather Forecast
export async function getFourDayForecast(): Promise<FourDayForecastItem[]> {
  const res = await fetch("https://api-open.data.gov.sg/v2/real-time/api/four-day-outlook", {
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch 4-day weather forecast (Status: ${res.status})`);
  }

  const json = await res.json();
  const forecasts: RawFourDayForecastItem[] = json.data.records[0].forecasts;

  return forecasts.map((f: RawFourDayForecastItem) => ({
    day: f.day,
    date: f.timestamp.split("T")[0],
    forecast: f.forecast.text,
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
