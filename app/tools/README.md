# Dev tools

Small zero-dependency utilities for working on ReviewApp. Run everything from
the **repo root**. Nothing here ships with the app.

- [`serve.js`](./serve.js) — static file server for local previews.
  `node app/tools/serve.js` (or `bun app/tools/serve.js`) serves the repo root on
  `http://127.0.0.1:8734`, mapping `/` to `ReviewApp.html`.
- [`validate_questions.py`](./validate_questions.py) — checks question data
  files (brace balance, multi-answer counts and distractors, mcq/fill shapes).
  `python app/tools/validate_questions.py`
- [`verify_answer_matching.py`](./verify_answer_matching.py) — Python mirror of
  the fill-answer matching engine in `app/js/quiz.js`, for environments without
  a JS runtime. Run alongside `app/tests/answer-validation.test.js`.
  `python app/tools/verify_answer_matching.py`
