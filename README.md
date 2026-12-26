# NYPD Sergeant Exam Trainer

## Current build
- **800 original practice questions** in `questions.json`, each with four answer choices, a keyed answer, four choice-specific rationales, procedure/source metadata, and a source URL.
- Questions are labeled **Expert** and can be filtered by procedure or difficulty.
- Randomized practice, missed-question review, saved questions, progress tracking, and timed/untimed 25/50/100/all-bank exams.
- Server-validated access code and session handling; configure `ACCESS_CODE` and `SESSION_SECRET` as deployment environment variables.

These are original study questions, not actual DCAS exam questions and not official NYPD training material.

## Validation
Run `node validate_bank.js` to check unique IDs/prompts, four distinct choices, answer indexes, four keyed explanations, and HTTPS source fields. The validator also accepts the bank's Expert difficulty label. Structural validation does **not** prove that each answer is correct under the latest NYPD manual revision; subject-matter review against the controlling procedure and orders remains necessary.

## Important limitations
The bank now contains 800 questions across multiple Patrol Guide and Administrative Guide procedures. It is not a claim of exhaustive coverage of every current procedure. Some records cite older effective dates or source documents reproduced in public oversight material. Always verify the controlling version, later revisions, and applicable orders against the official NYPD Department Manual before relying on a rule: https://www.nyc.gov/site/nypd/about/about-nypd/manual.page.

## Deployment
The application is deployed on Vercel. Configure the access-code and session-secret environment variables in the project settings. Replace Express MemoryStore with a persistent session store if using a deployment architecture that requires durable sessions.
