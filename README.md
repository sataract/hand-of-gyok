# Natural Hand Positions

A 60-second football arcade game built with React, TypeScript, and Vite. Tap Gyökeres before he disappears. Every successful tap counts as one natural hand position. A missed tap or an expired target counts as an unnatural position and breaks the streak.

## Scoring

Each hit earns one point at ×1. The fifth consecutive hit earns ×2, the tenth earns ×3, and the fifteenth earns ×4. The final score and personal best use these bonus-adjusted points. Share Score copies the hit count, points, rank, and current game URL for pasting into a chat.

| Minimum points | Rank |
| ---: | --- |
| 0 | Sunday League Keeper |
| 10 | Gurpreet Singh Sandhu |
| 25 | Premier League Shot Stopper |
| 45 | Prime Buffon |
| 70 | Manuel Neuer |
| 100 | Viktor Gyökeres: The Natural One |

## Local development

Use Node.js 22 LTS and npm. From the project directory, run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. For phone testing on the same Wi-Fi, run `npm run dev -- --host 0.0.0.0` and open the network URL on your phone. Automatic copying requires clipboard permission and HTTPS or localhost. If copying is unavailable, the game displays selectable result text.

## Production

```sh
npm run build
npm run preview
```

The build type-checks the app and writes the static site to `dist/`. All images, graphics, and sounds are local. The supplied portrait is in `images/gyok.png`. Sound starts muted. Best scores are saved in the current browser's local storage.

## Deploy on Vercel

Import the project repository into Vercel and select the Vite framework preset. Use the project root, the build command `npm run build`, and the output directory `dist`. Deploy as a static site.

The build uses Vercel's production project URL for absolute social-preview links. For a custom domain or another static host, set `VITE_SITE_URL` to the public HTTPS origin before building. Serve the contents of `dist/` at the domain root. No server functions, database, account system, or API keys are required.
