# NYPD Sergeant Exam Trainer — Build 1.8

## Current contents
- **286 original, source-linked practice questions** in `questions.json`. These are not actual DCAS exam questions.
- Four answer choices and a separate explanation for every choice.
- Server-validated access code; set `ACCESS_CODE=16416` in the deployment environment. The code is not embedded in browser JavaScript.
- Eight-hour HttpOnly/SameSite session cookie and rate limiting for unlock attempts.
- Practice filtering by procedure and difficulty.
- Randomized practice, missed-question review, browser-local progress tracking.
- Exam mode: randomized 25/50/100/all-bank tests, optional 30/60/90/120-minute timer, question navigation, unanswered-question warning, automatic submission on timeout, score summary, and complete answer explanations after submission.

## Run locally
Requires Node.js 18+.

```bash
npm install
# macOS/Linux
export ACCESS_CODE='16416'
export SESSION_SECRET='use-a-long-random-secret-value'
# Windows PowerShell
# $env:ACCESS_CODE='16416'
# $env:SESSION_SECRET='use-a-long-random-secret-value'
npm start
```
Open http://localhost:3000.

## Validation
Run `node validate_bank.js` to check unique IDs and prompts, four distinct choices, answer indexes, four keyed explanations, and HTTPS source fields. These are structural checks; they do **not** independently prove that every answer matches the latest NYPD manual revision.

## Production checklist
1. Use a Node host with HTTPS and persistent storage.
2. Configure `ACCESS_CODE`, a long random `SESSION_SECRET`, and `NODE_ENV=production` as server-side secrets.
3. Replace Express MemoryStore with Redis or a database-backed session store before production.
4. Configure monitoring, backups, and security headers; test unlock throttling and session expiration.

## Important limitations
The bank contains 286 questions across eleven procedure groups, not the requested 1,000+. The complete current Patrol Guide and Administrative Guide have not been exhaustively ingested and cross-checked. Some question groups rely on material reproduced in a public oversight report. Confirm current procedure versions and applicable orders against the official NYPD Department Manual before studying or applying a rule. The official manual page is https://www.nyc.gov/site/nypd/about/about-nypd/manual.page.

The app has not been publicly deployed. This ZIP is source code for local testing and deployment, not a live website.
