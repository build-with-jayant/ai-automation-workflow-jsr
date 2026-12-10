# ai-automation-workflow-jsr
A collection of JavaScript-based AI automation workflows for building intelligent, scalable, and efficient task automation solutions.

Each folder holds one project: the n8n workflow JSON files (import them with **Workflows → Import from File**) and a README with setup notes. Credentials are not included; add your own in n8n after importing.

## Workflows

| Workflow | Stack | Description |
| --- | --- | --- |
| [Email Triage v2 (Hardened)](email-triage-v2/) | n8n · Gmail · Gemini · Google Sheets | AI email classification and draft replies, hardened against prompt injection with a pre-LLM sanitiser, `<untrusted_email>` tagging and a JavaScript Policy Gate |
| [Intelligent Email Sorter](intelligent-email-sorter/) (v1–v3) | n8n · Gmail · OpenRouter · Google Sheets | Classifies incoming Gmail, logs emails that need a response and, in v3, replies to the sender |
| [FAQ RAG Agent](faq-rag-agent/) (4 versions) | n8n · Gemini · Google Sheets · Supabase · Postgres | Customer-support FAQ agent, from Google Sheets lookups to a Supabase vector store with persistent chat memory |
| [LinkedIn Content Automation](linkedin-content-automation/) (5 workflows) | n8n · OpenRouter · Gemini · Hugging Face · LinkedIn | Drafts, illustrates and publishes LinkedIn posts, up to a scheduled pipeline with human approval and re-drafting |
| [LinkedIn Lead Generation Agent](linkedin-lead-generation-agent/) | n8n · OpenRouter · Google Programmable Search | Chat agent that searches for LinkedIn profiles matching a target audience and extracts their URLs |
| [Apify Web Scrapers](apify-scrapers/) (3 workflows) | n8n · Apify · Google Sheets | Form-driven Google Maps, TripAdvisor and YouTube scrapers that save results to Sheets |
| [AI Video Production](ai-video-production/) (2 workflows) | n8n · Veo 3 (KIE) · OpenRouter · Google Drive · YouTube | Veo 3 video generation, up to a full production pipeline that publishes to YouTube |
| [Image Generation (Hugging Face)](image-generation-hugging-face/) | n8n · Hugging Face · Google Drive | Generates an image from a chat prompt and saves it to Google Drive |
