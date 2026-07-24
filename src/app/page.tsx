import {
  getTwoHourForecast,
  getTwentyFourHourForecast,
  getFourDayForecast,
} from "@/helpers/weather";
import WeatherDashboardView from "@/components/WeatherDashboardView";

export const revalidate = 60;

export default async function Home() {
  const [twoHour, twentyFourHour, fourDay] = await Promise.all([
    getTwoHourForecast(),
    getTwentyFourHourForecast(),
    getFourDayForecast(),
  ]);

  return (
    <main className="min-h-screen bg-white dark:bg-zinc-950">
      <WeatherDashboardView
        twoHour={twoHour}
        twentyFourHour={twentyFourHour}
        fourDay={fourDay}
      />
    </main>
  );
}
