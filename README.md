# Marvel Multiverse Tracker
React + Vite + React Router. Progress (watched, favorites, interested) is saved in localStorage.

## Run locally
```
npm install
npm run dev        # http://localhost:5173
npm run build && npm run preview
```
## Optional TMDB posters
Copy `.env.example` to `.env` and set `VITE_TMDB_KEY=<your key>`. Without a key the app uses gradient fallback posters and the local data.

## Deploy
Push to GitHub, import the repo in Vercel (framework: Vite). `vercel.json` handles client-side routes.

## Data
All titles live once in `src/data.js`. Collections (phases, universes, Doomsday and Secret Wars prep) reference those records, so watched/favorite state stays in sync everywhere. Release status is computed from the release date.
