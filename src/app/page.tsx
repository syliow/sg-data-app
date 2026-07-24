import {
  getTwoHourForecast,
  getTwentyFourHourForecast,
  getFourDayForecast,
} from "@/helpers/weather";
import ForecastsView from "@/components/ForecastsView";

export default async function ForecastsPage() {
  const [twoHour, twentyFourHour, fourDay] = await Promise.all([
    getTwoHourForecast(),
    getTwentyFourHourForecast(),
    getFourDayForecast(),
  ]);

  return (
    <ForecastsView
      twoHour={twoHour}
      twentyFourHour={twentyFourHour}
      fourDay={fourDay}
    />
  );
}
