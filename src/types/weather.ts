export type ForecastNavTab = "Today" | "2 Hour" | "4 Day";

export interface TwoHourForecast {
  area: string;
  forecast: string;
}

export interface TwentyFourHourRegionalForecast {
  periodLabel: string;
  regions: {
    north: string;
    south: string;
    east: string;
    west: string;
    central: string;
  };
}

export interface TwentyFourHourForecast {
  updatedAt: string;
  generalForecast: string;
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
  periods: TwentyFourHourRegionalForecast[];
}

export interface FourDayForecastItem {
  day: string;
  date: string;
  forecast: string;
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
  regions: {
    north: { text: string };
    south: { text: string };
    east: { text: string };
    west: { text: string };
    central: { text: string };
  };
}

export interface RawFourDayForecastItem {
  day: string;
  timestamp: string;
  forecast: {
    text: string;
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
