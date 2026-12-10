# FAQ RAG Agent

A customer-support chat agent that answers FAQs with Google Gemini. The versions move from Google Sheets lookups to a Supabase vector store with persistent chat memory.

| Workflow | File | What it does |
| --- | --- | --- |
| Single sheet | [faq-rag-single-sheet.json](faq-rag-single-sheet.json) | Gemini agent with simple memory that answers from one FAQ_Master Google Sheet |
| Multi sheet | [faq-rag-multi-sheet.json](faq-rag-multi-sheet.json) | Splits knowledge across three sheets (Policies & Terms, Product Knowledge, Operations & Contact) as separate tools |
| Supabase vector DB | [faq-rag-supabase-vector-db.json](faq-rag-supabase-vector-db.json) | Retrieval from a Supabase vector store with Gemini embeddings |
| 24x7 agent (store + retrieve) | [faq-rag-24x7-agent-store-and-retrieve.json](faq-rag-24x7-agent-store-and-retrieve.json) | Full pipeline: ingests Google Drive files and Sheets into Supabase, then answers 24x7 with Postgres chat memory |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Google Drive OAuth2, Google Gemini (PaLM) API, Google Sheets OAuth2, Postgres (Supabase), Supabase.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
