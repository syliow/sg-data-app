import { getTwentyFourHourForecast } from "@/helpers/weather";
import DashboardView from "@/components/DashboardView";

export default async function DashboardPage() {
  const twentyFourHourForecast = await getTwentyFourHourForecast();

  return <DashboardView twentyFourHour={twentyFourHourForecast} />;
}
