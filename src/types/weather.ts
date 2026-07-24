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
