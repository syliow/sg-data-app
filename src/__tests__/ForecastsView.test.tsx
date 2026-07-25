import { describe, expect, test } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ForecastsView from "@/components/ForecastsView";
import { TwentyFourHourForecast, TwoHourForecast, FourDayForecastItem } from "@/types/weather";

const mockTwoHour: TwoHourForecast[] = [
  { area: "Ang Mo Kio", forecast: "Thundery Showers" },
  { area: "Bedok", forecast: "Cloudy" },
];

const mockTwentyFourHour: TwentyFourHourForecast = {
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

const mockFourDay: FourDayForecastItem[] = [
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

describe("ForecastsView Component", () => {
  test("renders Today (24 Hour) forecast table by default", () => {
    render(
      <ForecastsView
        twentyFourHourForecast={mockTwentyFourHour}
        twoHourForecast={mockTwoHour}
        fourDayForecast={mockFourDay}
      />
    );

    expect(screen.getByRole("heading", { name: "Daily Forecast" })).toBeDefined();
    expect(screen.getByText("Midday to 6 pm 25 Jul")).toBeDefined();
  });

  test("switches to 2 Hour forecast tab when clicked", () => {
    render(
      <ForecastsView
        twentyFourHourForecast={mockTwentyFourHour}
        twoHourForecast={mockTwoHour}
        fourDayForecast={mockFourDay}
      />
    );

    const twoHourTab = screen.getByRole("button", { name: "2 Hour" });
    fireEvent.click(twoHourTab);

    expect(screen.getByRole("heading", { name: "2 Hour Forecast" })).toBeDefined();
    expect(screen.getByText("Ang Mo Kio")).toBeDefined();
    expect(screen.getByText("Bedok")).toBeDefined();
  });

  test("switches to 4 Day forecast tab when clicked and expands row on click", () => {
    render(
      <ForecastsView
        twentyFourHourForecast={mockTwentyFourHour}
        twoHourForecast={mockTwoHour}
        fourDayForecast={mockFourDay}
      />
    );

    const fourDayTab = screen.getByRole("button", { name: "4 Day" });
    fireEvent.click(fourDayTab);

    expect(screen.getByRole("heading", { name: "4 Day Forecast" })).toBeDefined();
    expect(screen.getByText("2026-07-25")).toBeDefined();

    const rowDate = screen.getByText("2026-07-25");
    fireEvent.click(rowDate);

    expect(screen.getByText("Forecast Summary")).toBeDefined();
    expect(
      screen.getByText("Thundery showers mainly over northern and western Singapore.")
    ).toBeDefined();
  });
});
