# Cadnai website

A responsive AI assistant website with a chat UI and a private Node.js backend.

## Run it locally

1. Install Node.js (version 18 or newer).
2. Open a terminal in this project folder.
3. Run `npm install`.
4. Copy `.env.example` to a file named `.env`.
5. Add your OpenAI API key to `.env`.
6. Run `npm start`.
7. Open http://localhost:3000.

Keep your API key private. The browser talks to `/api/chat`; the server calls the AI service.
Do not upload `.env` to GitHub or expose the key in frontend code.

## Put it on cadnai.com

1. Register `cadnai.com` with a domain registrar (if it is available).
2. Deploy this Node.js project to a hosting provider that supports Node apps.
3. Add `OPENAI_API_KEY` and `OPENAI_MODEL` as environment variables in the host's dashboard.
4. Point your domain's DNS records to the host using the host's instructions.
5. Enable HTTPS.

The domain registration and hosting account are separate from this project. Check the registrar and host's current pricing and age/account requirements, and ask a parent or guardian to help if needed.
