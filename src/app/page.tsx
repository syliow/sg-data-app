import {
  getTwentyFourHourForecast,
  getTwoHourForecast,
  getFourDayForecast,
} from "@/helpers/weather";
import ForecastsView from "@/components/ForecastsView";

export default async function ForecastsPage() {
  const [twentyFourHourForecast, twoHourForecast, fourDayForecast] = await Promise.all([
    getTwentyFourHourForecast(),
    getTwoHourForecast(),
    getFourDayForecast(),
  ]);

  return (
    <ForecastsView
      twentyFourHourForecast={twentyFourHourForecast}
      twoHourForecast={twoHourForecast}
      fourDayForecast={fourDayForecast}
    />
  );
}
