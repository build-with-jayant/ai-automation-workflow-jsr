# AI Video Production

Video generation with Google Veo 3 through the KIE API, from a single form-based render to a full production pipeline that publishes to YouTube.

| Workflow | File | What it does |
| --- | --- | --- |
| Veo3 video generation | [veo3-kie-video-generation.json](veo3-kie-video-generation.json) | Form → Veo 3 render via KIE → wait for rendering → download → log to Google Sheets |
| Video production house | [video-production-house-ecosystem.json](video-production-house-ecosystem.json) | Creative brief → AI creative director and scene breakdown → Veo camera renders → inspection → Google Drive asset vault → YouTube publisher |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Google Drive OAuth2, Google Sheets OAuth2, HTTP Header Auth (KIE API key), OpenRouter, YouTube OAuth2.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
