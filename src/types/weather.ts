export type ForecastNavTab = "Today" | "2 Hour" | "4 Day";

export enum Region {
  NORTH = "north",
  SOUTH = "south",
  EAST = "east",
  WEST = "west",
  CENTRAL = "central",
}

export const WEATHER_EMOJIS: Record<string, string> = {
  thunder: "🌩️",
  storm: "🌩️",
  shower: "🌧️",
  rain: "🌧️",
  cloud: "☁️",
  fair: "☀️",
  sun: "☀️",
};

export interface TwoHourForecast {
  area: string;
  forecast: string;
}

export interface TwentyFourHourRegionalForecast {
  periodLabel: string;
  regions: Record<Region, string>;
}

export interface TwentyFourHourForecast {
  date: string;
  updatedAt: string;
  generalForecast: string;
  validPeriodText: string;
  temperature: {
    low: number;
    high: number;
    unit: string;
  };
  humidity: {
    low: number;
    high: number;
    unit: string;
  };
  wind: {
    direction: string;
    speedRange: string;
  };
  periods: TwentyFourHourRegionalForecast[];
}

export interface FourDayForecastItem {
  day: string;
  date: string;
  forecast: string;
  summary: string;
  temperature: {
    low: number;
    high: number;
    unit: string;
  };
  humidity: {
    low: number;
    high: number;
    unit: string;
  };
  wind: {
    direction: string;
    speedRange: string;
  };
}

/**
 * Placeholder / Fallback data for 4-Day Weather Forecast.
 * Used when data.gov.sg returns REAL_TIME_API_DATA_NOT_FOUND (data: null).
 */
export const PLACEHOLDER_FOUR_DAY_FORECAST: FourDayForecastItem[] = [
  {
    day: "Monday",
    date: "2024-07-17",
    forecast: "Fair",
    summary: "Fair and occasionally windy (Placeholder Data)",
    temperature: { low: 26, high: 33, unit: "°C" },
    humidity: { low: 50, high: 80, unit: "%" },
    wind: { direction: "SSE", speedRange: "35-40 km/h" },
  },
  {
    day: "Tuesday",
    date: "2024-07-18",
    forecast: "Thundery Showers",
    summary: "Thundery showers in the afternoon (Placeholder Data)",
    temperature: { low: 25, high: 32, unit: "°C" },
    humidity: { low: 60, high: 90, unit: "%" },
    wind: { direction: "SSW", speedRange: "15-25 km/h" },
  },
  {
    day: "Wednesday",
    date: "2024-07-19",
    forecast: "Partly Cloudy",
    summary: "Partly cloudy with light winds (Placeholder Data)",
    temperature: { low: 25, high: 34, unit: "°C" },
    humidity: { low: 55, high: 85, unit: "%" },
    wind: { direction: "S", speedRange: "10-20 km/h" },
  },
  {
    day: "Thursday",
    date: "2024-07-20",
    forecast: "Showers",
    summary: "Passing showers over southern areas (Placeholder Data)",
    temperature: { low: 26, high: 31, unit: "°C" },
    humidity: { low: 65, high: 95, unit: "%" },
    wind: { direction: "SE", speedRange: "20-30 km/h" },
  },
];

export interface RawTwoHourForecastItem {
  area: string;
  forecast: string;
}

export interface RawTwentyFourHourPeriod {
  timePeriod: {
    text: string;
  };
  regions: Record<Region, { text: string }>;
}

export interface RawFourDayForecastItem {
  day: string;
  timestamp: string;
  forecast: {
    text: string;
    summary?: string;
    code?: string;
  };
  temperature: {
    low: number;
    high: number;
  };
  relativeHumidity: {
    low: number;
    high: number;
  };
  wind: {
    direction: string;
    speed: {
      low: number;
      high: number;
    };
  };
}
