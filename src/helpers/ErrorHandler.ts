export function handleResponseError(res: Response): void {
  switch (res.status) {
    case 400:
      throw new Error("Invalid request. Please try again.");
    case 429:
      throw new Error("Too many requests. Please wait a moment before trying again.");
    default:
      if (res.status >= 500) {
        throw new Error("Weather service is temporarily unavailable. Please try again later.");
      }
      throw new Error("Unable to load weather data at this time. Please try again later.");
  }
}
