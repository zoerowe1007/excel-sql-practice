# Excel / SQL Short-Answer Practice

A small website for practicing 70 short-answer exam questions (Excel, SQL, and Excel + SQL), one question at a time.

- Type your answer and press **Check answer**.
- You get a score from **0 to 100**. You score 100 only when every needed key idea is in your answer; covering some of them earns partial credit.
- The explanation (model answer) always appears, whether you were right or wrong.
- If you disagree with the automatic score, set your own (0–100).
- Progress is saved in your browser on that device.

It is a plain static site (HTML, CSS, JavaScript) with no build step and no dependencies.

## Put it on GitHub Pages

1. On github.com, create a new **public** repository (for example `excel-sql-practice`).
2. Upload every file from this folder to the repository (Add file → Upload files). Keep them all in the top level.
3. Go to **Settings → Pages**. Under **Build and deployment**, set Source to **Deploy from a branch**, choose the `main` branch and the `/ (root)` folder, and save.
4. After a minute the site is live at `https://<your-username>.github.io/excel-sql-practice/`.

## Files

| File | Purpose |
|---|---|
| `index.html`, `style.css`, `app.js` | The page, its look, and the quiz logic |
| `grader.js` | Compares an answer with a question's key ideas and returns a 0–100 score |
| `questions-excel.js`, `questions-sql.js` | The 70 questions, model answers, and key ideas |
| `test.js` | Optional: `node test.js` checks that every model answer scores exactly 100 |

## How scoring works

Each question lists its key ideas. Each idea is a short description plus a few word patterns that show up when you cover it. The score is the share of needed ideas found, out of 100. Because it matches wording, it can miss a correct answer phrased unusually; use the model answer and your own score in that case.
