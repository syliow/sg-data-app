export function handleResponseError(res: Response, apiName: string): void {
  if (res.ok) return;

  switch (res.status) {
    case 400:
      throw new Error(`Bad request (HTTP 400) for ${apiName}. Invalid query parameters.`);
    case 429:
      throw new Error(`Rate limit exceeded (HTTP 429) when fetching ${apiName}. Please try again shortly.`);
    default:
      if (res.status >= 500) {
        throw new Error(`Upstream service error (HTTP ${res.status}) for ${apiName}. data.gov.sg is temporarily down.`);
      }
      throw new Error(`Failed to fetch ${apiName} (HTTP Status: ${res.status}).`);
  }
}
