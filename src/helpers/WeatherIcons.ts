import { WEATHER_EMOJIS } from "@/types/weather";

export function getWeatherIcon(forecastText: string): string {
  const text = forecastText.toLowerCase();

  for (const [keyword, emoji] of Object.entries(WEATHER_EMOJIS)) {
    if (text.includes(keyword)) {
      return emoji;
    }
  }

  return "🌤️";
}
