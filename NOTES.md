Some thoughts when I was working on this assessment

- For this assessment, I focused on building the simplest working solution due to the time constraints. If I were to scale this for production, I would approach the architecture and decisions in a different way.

1. Next.js vs React + Express.js + Node.js
- I chose Next.js because it allows me to create a full-stack solution without needing to handle the complexity of connecting a frontend with a separate backend server.
- For this project's scale, having a separate backend server is unnecessary and overcomplicated.

2. Why did I choose Tailwind CSS?
- I am more familiar with Tailwind CSS since I have been using it in my previous work experiences.

3. Why did I choose weather data from NEA (National Environment Agency)?
- data.gov.sg has different categories of data to choose from, but most of them are CSV and NEA is one of the datasets that provides an API query option.
- I intentionally avoided CSV dataset options as I focused on the simplest working solution for this take-home assessment without the complexity of parsing CSV data.

4. Some scenarios I have considered for the API calls:
    - 400: Invalid Request
    - 404: Data not found
    - 429: Rate limited
    - I created an error handler to handle these scenarios when calling the API.

5. Why no database?
- Based on what I understand from the assessment requirements, since it is only calling the API from data.gov.sg, no database is needed.

6. Why a 2-column table for the 2-hour forecast?
- There are a total of 47 towns returned from the 2-hour forecast API. If I used a single-column table, the page would become unnecessarily long and force users to scroll all the way down.
- For this assessment, I wanted to keep things simple and effective. I chose to split the table into 2 side-by-side columns to prevent long vertical scrolling while keeping all 47 towns clean and easy to view.

7. Automated Testing Strategy
- I listed out the possible user actions and paths first to understand what is required for testing before writing the test files. This helped me identify which components to test and the key scenarios to validate.

Why Vitest?
- For this assessment's project scale, Vitest is sufficient and easy to set up.

User Actions:
- User changes page via side navigation bar
- User views weather summary on dashboard
- User views daily forecast tab (24-hour forecast)
- User views 2-hour forecast tab
- User views 4-day forecast tab
- User clicks on a specific day in 4-day forecast tab to view detailed summary

Happy Path:
- User clicks on dashboard to view daily weather summary
- User clicks on weather forecasts and switches between sub-tabs

Unhappy Path:
- API rate limit (429 response)
- Invalid request (400 response)
- Data not found (404 response)
- Server error (500 response)

AWS Infrastructure

Why AWS Cloudformation instead of Terraform?
- I have some experience with AWS in my previous work experience, I have no prior experience for Terraform so I chose AWS Cloudformation for this assessment.

Why I choose AWS ECS Fargate?
Initially I done a lot of research on different AWS services to try and find the one that fits the current project scale and requirements.

    - AWS EKS: The only experience I have with AWS but does not fit with the current project scale (Overkill)

    - AWS S3: Does not fit current project as the NextJS app is SSR (Server-side rendering) and not SPA (Single Page Application)

    - AWS amplify: The easiest way to deploy a NextJS app on aws but it is not considered as IaC.

    - AWS ECS Fargate: Does not require setting up servers, it only runs the containers on AWS without complicated configuration and setup.

How I leveraged AI in this assessment:

### Coding
I took ownership of all architectural and technical decisions, including technology selection, folder structure, component design, and API integration.

I evaluated trade-offs at each step (e.g. Next.js over separate React + Express, NEA API over CSV datasets, no database for current project) and used AI as an assist tool to help speed up development while maintaining ownership of the code quality and technical decisions.

### Unit Tests
I designed the testing strategy by mapping out user interaction flows and handling API failure scenarios (400, 404, 429, 500).

I used AI to assist with writing test and mock data based on the paths. (Refer to User Actions, Happy Path, Unhappy Path sections above)


### AWS Infrastructure
I researched several AWS services and evaluated which best fits the project scale and requirements before making a decision. (See: Why I chose AWS ECS Fargate? above)

I also used AI to bridge gaps in my AWS knowledge against the official AWS documentation. For example, I walked through the CloudFormation template with AI to understand what each section does, and used that understanding to identify and remove unnecessary context to determine the template that fits this project.
