# VidyaOne Frontend

React 19 + React Router + Tailwind CSS frontend for VidyaOne.

## Run locally

Use Node.js 20 or later. From the repository root:

```powershell
npm install
Copy-Item .env.example .env
npm start
```

Open http://localhost:3000.

The frontend expects the backend API at `http://localhost:5000/api` by default. If your backend runs elsewhere, set `REACT_APP_API_URL` in the frontend `.env` file and restart the React development server.

## Student AI Tutor

Sign in and open **Dashboard → Ask VidyaOne AI**, or visit `/ai-tutor`. The page supports subject selection, class/target exam, explanation level, Hindi/Hinglish/English questions and follow-up chat.

The AI key is configured only in the backend repository's root `.env` as `OPENAI_API_KEY`. Do not put provider secrets in frontend environment variables.

## Available scripts

- `npm start`: start the local development server.
- `npm test -- --watchAll=false`: run tests once.
- `npm run build`: create the production build.

## Deployment

Configure `REACT_APP_API_URL` to the deployed backend API base URL (including `/api`) in the frontend hosting provider, then redeploy. The backend's `CLIENT_ORIGIN` must include the deployed frontend origin.