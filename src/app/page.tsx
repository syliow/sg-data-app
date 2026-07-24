import { getTwentyFourHourForecast } from "@/helpers/weather";
import ForecastsView from "@/components/ForecastsView";

export default async function ForecastsPage() {
  const twentyFourHour = await getTwentyFourHourForecast();

  return <ForecastsView twentyFourHour={twentyFourHour} />;
}
