# Clarity — AI-assisted interview practice

Clarity is a web application prototype for learning problem-solving patterns, practicing technical interviews, and tracking progress.

It combines structured learning paths with LLM-powered practice variations and feedback.

## Features in the codebase

- Learning paths for data structures and algorithms, aptitude, coding concepts, and communication.
- Pattern prerequisites, progress tracking, streaks, and achievements.
- Profile and learning state stored locally in the browser.
- AI-generated practice variations and thinking feedback through a model-service integration.
- Direct links to relevant coding problems for further practice.

## Stack

React · TypeScript · Vite · browser local storage · Groq-compatible LLM API

## Run locally

```bash
git clone https://github.com/Nameisharisai/clarity.git
cd clarity
npm install
npm run dev
```

Build the frontend with `npm run build`; preview the build with `npm run preview`.

### AI configuration and security

This prototype currently calls the model API from the browser. The service reads `VITE_GROQ_KEY_1` through `VITE_GROQ_KEY_5` from local environment configuration. Vite exposes variables with the `VITE_` prefix in client bundles; **do not deploy private API keys this way**.

Use only local/test configuration during development. Before any public deployment, move the LLM requests and keys to a server-side endpoint, remove the client-side credentials and implement authentication and rate limits. The current local-storage profile is not a secure authentication system.

## Structure

```text
App.tsx          Application state and learning flows
components/     Landing, profile, layout and other UI
data/           Learning patterns and reference content
services/       Storage and model integrations
types.ts        Shared domain types
```

## Status and next steps

This is an experimental frontend prototype, not a production interview-platform or a substitute for independent study. Build and runtime behavior have not been independently tested for this documentation update.

Next improvements: server-side AI proxy, end-to-end tests, accessible keyboard interactions, and reproducible deployment instructions.

[Harisai Karanam](https://github.com/Nameisharisai) · [LinkedIn](https://www.linkedin.com/in/harisaikaranam/)
