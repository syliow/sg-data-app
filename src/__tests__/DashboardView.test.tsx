import { describe, expect, test } from "vitest";
import { render, screen } from "@testing-library/react";
import DashboardView from "@/components/DashboardView";
import { mockTwentyFourHour } from "@/__tests__/mocks/weatherData.mock";

describe("DashboardView Component", () => {
  test("renders weather summary overview and metric cards correctly (Happy Path)", () => {
    render(<DashboardView twentyFourHour={mockTwentyFourHour} />);

    expect(screen.getByRole("heading", { name: "Weather Overview" })).toBeDefined();
    expect(screen.getByText("Singapore")).toBeDefined();
    expect(screen.getByText("2026-07-25")).toBeDefined();
    expect(screen.getByText("12:11")).toBeDefined();

    // Verify 4 cards at bottom section
    expect(screen.getByText("24-Hr Overall Forecast")).toBeDefined();
    expect(screen.getByText("Expected Temperature")).toBeDefined();
    expect(screen.getByText("Relative Humidity")).toBeDefined();
    expect(screen.getByText("Wind Condition")).toBeDefined();
  });
});
