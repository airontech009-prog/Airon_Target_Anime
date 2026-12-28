# Airon Target Anime

An interactive **My Anime Journey** web app built with React, TypeScript, and Vite. Track your progress across 14 must-watch anime, browse posters and gallery assets, preview trailers inline, and keep your completion checklist synced locally.

---

## Features

- **14-Anime Watchlist & Gallery** — Displays every anime in order with posters, episode counts, ratings, and synopses.
- **Inline Trailer Player** — Click any card to preview the official trailer in an embedded modal with direct fallback links to YouTube or local video playback.
- **Synced Completion Tracking** — Check off completed anime across cards, the trailer modal, and the checklist; progress persists automatically via `localStorage`.
- **Journey Map & Custom Posters** — Uses assets from `public/assets/aistudio/` and supports uploading custom poster images.
- **Cozy Cherry Blossom UI** — Midnight-purple theme with falling sakura petal animations and a completion celebration.

---

## Project Structure

```text
Airon_Target_Anime/
├── design/                 # Design references and mockups
├── public/assets/aistudio/ # Poster and gallery assets
├── src/                    # Application source code (React + TypeScript)
├── .env.example            # Example environment variables
├── index.html              # Entry HTML template
├── metadata.json           # App metadata
├── package.json            # Dependencies and npm scripts
├── tsconfig.json           # TypeScript configuration
└── vite.config.ts          # Vite build configuration
