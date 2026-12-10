# Intelligent Email Sorter (Gmail)

An n8n agent that reads incoming Gmail, classifies each email with an LLM (via OpenRouter) and logs it to Google Sheets. Each version adds a step:

| Workflow | File | What it does |
| --- | --- | --- |
| v1 | [email-sorter-v1.json](email-sorter-v1.json) | Gmail trigger → AI agent classifies the email and appends a row to Google Sheets |
| v2 | [email-sorter-v2.json](email-sorter-v2.json) | Adds a structured output parser and an If branch so only emails that need a response are logged |
| v3 | [email-sorter-v3.json](email-sorter-v3.json) | Loops over flagged emails, sends the reply to the sender and updates the row in the sheet |

## Setup

1. In n8n, go to **Workflows → Import from File** and pick the JSON.
2. Add your own credentials: Gmail OAuth2, Google Sheets OAuth2, OpenRouter.
3. Point any Google Sheets / Drive nodes at your own files, then activate.
