# NYPD Sergeant Exam Trainer — GitHub / Vercel

## Upload to GitHub
1. Create a new **private** GitHub repository (recommended because the source contains the exam question bank).
2. Extract this ZIP and upload the *contents* of the `nypd_sergeant_exam_trainer` folder to the repository root. The root must contain `api/`, `public/`, `questions.json`, `package.json`, and `vercel.json`.
3. Commit the files to the `main` branch.

## Deploy on Vercel
1. In Vercel choose **Add New → Project**, import the GitHub repository.
2. Framework preset: **Other**. Leave Build Command blank. Output Directory: `public` (already configured in `vercel.json`). Node.js 22.
3. Add environment variables for Production (and Preview if desired):
   - `ACCESS_CODE` = `16416`
   - `SESSION_SECRET` = a separately generated random secret (at least 32 random bytes; do not commit it to GitHub).
4. Deploy. Test that the site asks for the access code, rejects an incorrect code, and loads the question bank after entering `16416`.

## Notes
- The question API is protected by a signed, HttpOnly, Secure, SameSite=Strict cookie.
- This export currently contains 286 questions. Structural validation is not the same as independently checking every answer against the latest official Patrol Guide; confirm procedure changes before relying on an item for an exam.
- Vercel Firewall or another edge control is recommended for rate limiting the unlock endpoint.
