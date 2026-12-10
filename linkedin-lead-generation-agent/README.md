# LinkedIn Lead Generation Agent

A chat agent that finds LinkedIn profiles for a target audience using Google Programmable Search, paginates through results and extracts profile URLs.

| Workflow | File | What it does |
| --- | --- | --- |
| Lead gen agent | [linkedin-lead-generation-agent.json](linkedin-lead-generation-agent.json) | Chat → OpenRouter agent builds the search → paginated Google search requests → extracted LinkedIn URLs |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Google Sheets OAuth2, OpenRouter.
3. Point any Google Sheets / Drive nodes at your own files, then activate.

The Google search URL uses the placeholder `YOUR_GOOGLE_API_KEY`. Replace it with your own Google Programmable Search API key (and keep it out of version control).
