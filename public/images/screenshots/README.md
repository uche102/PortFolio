# Real project screenshots

This directory holds genuine captures of the live project deployments. No
synthetic or fabricated screenshots are committed.

## Capture them in one command

From the repository root on a machine with internet access:

```bash
npm install --save-dev playwright
npx playwright install chromium
npm run screenshots
```

`scripts/capture-screenshots.mjs` visits each live deployment at 1440×900,
saves `<slug>.png` here, and adds the matching `screenshot` field to
`src/data/projects.ts`. Cards and project detail pages automatically switch
from the labelled schematic to the real capture.

Expected filenames:

- `powercircle.png` — https://powercircle.vercel.app/
- `computemesh.png` — https://frontend-five-lake-66.vercel.app
- `nexusfi.png` — https://nexus-fi-navy.vercel.app
- `insurance-evaluator.png` — https://frontend-9ajd.vercel.app
- `stellar-sentinel.png` — https://stellar-sentinel.vercel.app
- `pactfi.png` — https://pactfi-three.vercel.app
- `lockedin.png` — add once LockedIn has a live frontend deployment

To add extra screenshots for a project detail page, place additional PNGs here
and list them in that project's `gallery` array in `src/data/projects.ts`.
