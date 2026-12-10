# Image Generation (Hugging Face)

Generates an image from a chat prompt with a Hugging Face model and saves it to Google Drive.

| Workflow | File | What it does |
| --- | --- | --- |
| Image to Drive | [image-generation-hugging-face-to-drive.json](image-generation-hugging-face-to-drive.json) | Chat prompt → Hugging Face image generation → convert to file → upload to Google Drive |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Google Drive OAuth2, Hugging Face.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
