<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/drive/1PdMOIaHKWVWIc9Rqq1nyfuSOPVoMk-_b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

---

## GramPulse at a glance

GramPulse is a farmer-focused assistant interface with a dashboard and conversational help for weather, crop choices, irrigation, and government schemes. The dashboard is implemented in React and the assistant requests responses from Google's Gemini API.

### Main interface areas

- Dashboard feature cards and a quick assistant entry point
- Weather, crop, water, and government-scheme views
- Chat interface designed to respond in the user's language and keep farming answers concise

### Stack and entry points

- React 19 and TypeScript, built with Vite
- `index.tsx` mounts the app; `App.tsx` selects the dashboard and feature views
- `components/Assistant.tsx` renders the chat interface
- `services/gemini.ts` calls Gemini; `constants.tsx` defines feature cards

### Configuration note

The setup instructions above name `GEMINI_API_KEY`, while the current `services/gemini.ts` implementation reads `process.env.API_KEY`. Align the environment variable before running the app. For a public deployment, do not expose a private model API key in browser code; route requests through a server-side component instead.
