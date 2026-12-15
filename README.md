# Duraivel D · Portfolio

[![Playwright tests](https://github.com/duraivel-qa-ai/portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/duraivel-qa-ai/portfolio/actions/workflows/tests.yml)

My personal portfolio: **SDET · I build and test AI products end to end**.

🔗 **Live:** https://duraivel-qa-ai.vercel.app

## What's inside

- **React + TypeScript + Vite** single-page site with dark/light mode and a mobile layout
- **Interactive LLM-as-a-Judge demo** that scores sample AI answers against a source context (sample data only)
- **Project filters, animated counters, scroll reveals**, and `prefers-reduced-motion` support
- **32 Playwright end-to-end tests** on desktop and mobile, run by GitHub Actions on every push

## What the tests cover

| Area | Checks |
|---|---|
| Contact | Email link and Copy email button (clipboard verified) |
| Content | Title, headline, photo loads with alt text, counters reach final values |
| Resume | Download link returns a real PDF (HTTP 200, `application/pdf`) |
| LLM judge demo | Hallucinated answer → `FAIL`, grounded answer → `PASS` |
| Projects | Each filter shows exactly the matching cards |
| Theme | Toggle works and is remembered after reload |
| Navigation | Links scroll to sections, mobile menu opens and closes |
| Quality gates | No console errors, no horizontal scroll, safe external links, no confidential client names |

## Run it locally

```bash
npm install
npm run dev          # http://localhost:5173
npx playwright install chromium
npm test             # run the Playwright suite
```

## Contact

[LinkedIn](https://www.linkedin.com/in/duraivel-qa-ai) · duraivelaparna@gmail.com
