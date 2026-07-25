import { describe, test, expect } from "vitest";
import { handleResponseError } from "@/helpers/errorHandler";

describe("errorHandler Helper (Unhappy Path API Scenarios)", () => {
  test("throws invalid request error on HTTP 400", () => {
    expect(() => handleResponseError(new Response(null, { status: 400 }))).toThrow(
      "Invalid request. Please try again."
    );
  });

  test("throws rate limit error on HTTP 429", () => {
    expect(() => handleResponseError(new Response(null, { status: 429 }))).toThrow(
      "Too many requests. Please wait a moment before trying again."
    );
  });

  test("throws service unavailable error on HTTP 500+", () => {
    expect(() => handleResponseError(new Response(null, { status: 500 }))).toThrow(
      "Weather service is temporarily unavailable. Please try again later."
    );
  });

  test("throws default fallback error on unhandled status code", () => {
    expect(() => handleResponseError(new Response(null, { status: 404 }))).toThrow(
      "Unable to load weather data at this time. Please try again later."
    );
  });
});
