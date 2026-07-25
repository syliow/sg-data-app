# Weather Forecast App for Singapore (`sg-data-app`)
A full-stack weather application displaying real-time Singapore weather forecasts from [data.gov.sg](https://data.gov.sg).

Technical Stack:
- Next.js
- TypeScript
- Tailwind CSS
- Vitest
- Docker
- AWS CloudFormation

Features
- Dashboard Page: Daily weather overview
- Forecasts Page: 24-hour, 2-hour, and 4-day weather forecasts
- Display weather, temperature range, wind speed and humidity
- Weather data provided by NEA (National Environment Agency) from data.gov.sg

Dataset used
- 2-hour Weather Forecast
Singapore weather forecast API for the next 2 hours
https://api-open.data.gov.sg/v2/real-time/api/two-hr-forecast

- 24-hour Weather Forecast
Singapore weather forecast API for the next 24 hours
https://api-open.data.gov.sg/v2/real-time/api/twenty-four-hr-forecast

- 4-day Weather Forecast
Singapore weather forecast API for the next 4 days
https://api-open.data.gov.sg/v2/real-time/api/four-day-outlook

Setup Instructions
1. Git clone the project `https://github.com/syliow/sg-data-app.git`
2. Install dependencies with `npm install`
3. Create a `.env` file in the root directory and copy the environment variables from `.env.example`
4. Run `npm run dev` to start the development server
5. Run `npm run test` to run the tests


Notes:
- I have included my thought process and some reasoning in the `NOTES.md` file.
- I have also included some screenshots and explanation for pull requests
https://github.com/syliow/sg-data-app/pulls?q=is%3Apr+is%3Aclosed