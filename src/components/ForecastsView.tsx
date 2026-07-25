"use client";

import { useState } from "react";
import {
  TwentyFourHourForecast,
  TwoHourForecast,
  FourDayForecastItem,
  ForecastNavTab,
} from "@/types/weather";
import ForecastNavBar from "@/components/ForecastNavBar";
import TodayForecastTable from "@/components/TodayForecastTable";
import TwoHourForecastView from "@/components/TwoHourForecastView";
import FourDayForecastView from "@/components/FourDayForecastView";

interface ForecastsViewProps {
  twentyFourHourForecast: TwentyFourHourForecast;
  twoHourForecast: TwoHourForecast[];
  fourDayForecast: FourDayForecastItem[];
}

export default function ForecastsView({
  twentyFourHourForecast,
  twoHourForecast,
  fourDayForecast,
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

      {forecastNavTab === "4 Day" && (
        <FourDayForecastView fourDay={fourDayForecast} />
      )}
    </div>
  );
}
