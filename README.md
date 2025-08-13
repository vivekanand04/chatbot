
# Chatbot Frontend (React)

This is a production-ready React frontend scaffold for the internship chatbot assignment.
It expects the following backend services to be configured externally:
- Nhost (Auth + Hasura)
- Hasura (with chats/messages tables, RLS, and "sendMessage" Action)
- n8n workflow (webhook invoked by Hasura Action that calls OpenRouter)

## How to configure (overview)

1. Create a Nhost project (https://nhost.io) and enable Auth + Hasura.
2. Create `chats` and `messages` tables in Hasura with appropriate columns and RLS rules.
3. Create a Hasura Action `sendMessage` that points to your n8n webhook URL; allow only `user` role.
4. Implement n8n workflow that validates chat ownership, calls OpenRouter, inserts bot reply and returns reply.
5. Deploy Hasura & Nhost endpoints and set env variables in Netlify.

## Environment variables (.env)

Create a `.env` or set Netlify environment variables:

REACT_APP_NHOST_BACKEND_URL=https://app.nhost.io
REACT_APP_HASURA_HTTP=https://your-hasura/v1/graphql
REACT_APP_HASURA_WS=wss://your-hasura/v1/graphql

## Run locally

1. npm install
2. npm start

## Deploy to Netlify

1. Build: npm run build
2. Push to Git and connect to Netlify with build command `npm run build` and publish directory `build`.
