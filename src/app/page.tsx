import { getTwentyFourHourForecast, getTwoHourForecast } from "@/helpers/weather";
import ForecastsView from "@/components/ForecastsView";

export default async function ForecastsPage() {
  const [twentyFourHourForecast, twoHourForecast] = await Promise.all([
    getTwentyFourHourForecast(),
    getTwoHourForecast(),
  ]);

  return (
    <ForecastsView
      twentyFourHourForecast={twentyFourHourForecast}
      twoHourForecast={twoHourForecast}
    />
  );
}
