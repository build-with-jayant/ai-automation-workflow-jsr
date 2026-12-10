# Apify Web Scrapers

Form-driven n8n workflows that run Apify actors and save the results to Google Sheets.

| Workflow | File | What it does |
| --- | --- | --- |
| Google Maps | [google-maps-scraper.json](google-maps-scraper.json) | Scrapes Google Maps places for a search term and location |
| TripAdvisor | [tripadvisor-scraper.json](tripadvisor-scraper.json) | Scrapes TripAdvisor listings and reviews |
| YouTube | [youtube-scraper.json](youtube-scraper.json) | Scrapes YouTube videos for a search query |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Apify, Google Sheets OAuth2.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
