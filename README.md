# Hospital Operations Training

A client-side study application for hospital operations and healthcare administration. It combines structured lessons with active-recall practice questions, spaced-repetition review, and full-length weighted practice exams. Everything runs in the browser. There is no backend, no account, and no data leaves the device.

Live demo: https://pierson-davis.github.io/hospital-ops/

## What it covers

The curriculum is organized into 7 domains, each weighted to reflect its share of a full practice exam:

1. Clinical Operations and Patient Flow
2. Regulatory Compliance and Accreditation
3. Workforce and Human Capital Management
4. Revenue Cycle and Reimbursement
5. Strategic Finance, M&A and Capital Markets
6. Quality Improvement and Patient Safety
7. Facilities, Supply Chain and Health IT

## Content

The curriculum data lives in `src/data/` and is the substantive part of the project.

| Metric | Count |
| --- | --- |
| Domains | 7 |
| Topics | 62 |
| Lessons | 124 (one learn lesson and one practice lesson per topic) |
| Learn slides | 544 |
| Practice questions | 850 |

Questions come in six formats: multiple choice, true/false, fill in the blank, drag and drop categorization, matching, and multi-part clinical scenarios.

## Features

- SM-2 spaced repetition. Topic review scheduling uses the SM-2 algorithm, tracking an ease factor, interval, and next-review date per topic based on your answers.
- Weighted practice exams. Full-length exams sample questions across the seven domains according to each domain's weight, then report an overall score and a per-domain breakdown.
- Progress analytics. Per-topic mastery, question history, streaks, and study time are tracked and summarized on a dashboard and an analytics page.
- Client-side and local. All progress and settings are stored in the browser via localStorage using Zustand. There is no server, no login, and no network dependency at runtime.

## Tech stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Zustand for state and localStorage persistence
- React Router for navigation
- Recharts for analytics charts
- dnd-kit for drag-and-drop questions
- lucide-react for icons

## Quickstart

```
npm install
npm run dev
```

Vite prints a local URL. Open it in a browser.

## Build and deploy

```
npm run build
```

This runs `tsc -b` and then `vite build`, producing a static bundle in `dist/`. The output is fully static and can be served from any static host, including GitHub Pages, Netlify, Vercel, or an S3 bucket. No server-side runtime is required.

## Scope

This is a self-study aid, not a certification, an official course, or a source of clinical or legal guidance. The content is written for exam-style practice on hospital operations concepts. It stores its data only in your browser, so clearing site data or switching devices resets your progress.

## License

MIT. See [LICENSE](LICENSE).
