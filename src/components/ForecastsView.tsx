"use client";

import { useState } from "react";
import { TwentyFourHourForecast, TwoHourForecast, ForecastNavTab } from "@/types/weather";
import ForecastNavBar from "@/components/ForecastNavBar";
import TodayForecastTable from "@/components/TodayForecastTable";
import TwoHourForecastView from "@/components/TwoHourForecastView";

interface ForecastsViewProps {
  twentyFourHourForecast: TwentyFourHourForecast;
  twoHourForecast: TwoHourForecast[];
}

export default function ForecastsView({
  twentyFourHourForecast,
  twoHourForecast,
}: ForecastsViewProps) {
  const [forecastNavTab, setForecastNavTab] = useState<ForecastNavTab>("Today");

  return (
    <div className="space-y-6">
      <ForecastNavBar activeTab={forecastNavTab} onTabChange={setForecastNavTab} />

      {forecastNavTab === "Today" && twentyFourHourForecast && (
        <TodayForecastTable twentyFourHour={twentyFourHourForecast} />
      )}

      {forecastNavTab === "2 Hour" && (
        <TwoHourForecastView twoHour={twoHourForecast} />
      )}
    </div>
  );
}
