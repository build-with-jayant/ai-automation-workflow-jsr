# LinkedIn Content Automation

AI agents that draft, illustrate and publish LinkedIn posts, from a one-step form up to a scheduled pipeline with human approval over email.

| Workflow | File | What it does |
| --- | --- | --- |
| Beginner | [content-agent-beginner.json](content-agent-beginner.json) | Form input → OpenRouter agent writes the post → publishes to LinkedIn |
| Advanced | [content-agent-advanced.json](content-agent-advanced.json) | Adds structured output, a Hugging Face image and human approval by email before posting |
| Image post | [image-post-creation.json](image-post-creation.json) | Chat-driven Gemini agent that writes the post and generates its image with Hugging Face |
| Ecosystem (human in the loop) | [linkedin-ecosystem-human-in-loop.json](linkedin-ecosystem-human-in-loop.json) | Content agent plus a re-drafting agent: approve to post, or request changes and get a rewrite |
| Mega automation | [linkedin-mega-automation-image-scheduling.json](linkedin-mega-automation-image-scheduling.json) | Scheduled idea generation into Google Sheets, picks the next idea, drafts + image, human approval, posts and updates the sheet |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Gmail OAuth2, Google Gemini (PaLM) API, Google Sheets OAuth2, Hugging Face, LinkedIn OAuth2, OpenRouter.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
