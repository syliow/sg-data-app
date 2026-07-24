import { getTwentyFourHourForecast } from "@/helpers/weather";
import DashboardView from "@/components/DashboardView";

export default async function DashboardPage() {
  const twentyFourHour = await getTwentyFourHourForecast();

  return <DashboardView twentyFourHour={twentyFourHour} />;
}
