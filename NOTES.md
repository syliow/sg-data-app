Some thoughts when I was working on this assessment

1. NextJS vs React + ExpressJS + NodeJS
- I choose nextjs because nextjs allows me to create fullstack solution without needing to handle the complexity of connecting frontend with backend

2. Why did i choose tailwindcss?
- I am more familiar with tailwindcss since I have been using it in my previous work experiences

3. Why did I choose weather data from NEA (National Environment Agency)?
- data.gov.sg has different categories of data to choose from, but most of them are CSV and NEA is one of the dataset that provides API query option. 
- I intentionally avoided CSV dataset options as I focused on the simplest working solution for this take home assessment without the complexity of  parsing CSV data.

4. Some scenarios I have considered for the API calls:
    - 400: Invalid Request
    - 404: Data not found
    - 429: Rate limited
    - I have created a error handler to also handle possible scenarios when calling the API

5. Why no database?
- Based on what i understand from the assessment requirements, since it is only calling API from data.gov.sg so no database is needed

6. Why 2 column table for 2 hour forecast?
- There are a total of 47 towns returned from the 2-hour forecast API. If I used a single-column table, the page would become unnecessarily long and force users to scroll all the way down.
- For this assessment, I wanted to keep things simple and effective. I chose to split the table into 2 side-by-side columns to prevent long vertical scrolling while keeping all 47 towns clean and easy to view.