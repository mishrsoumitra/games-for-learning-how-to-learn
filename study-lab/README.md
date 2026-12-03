# Study Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/study-lab/  
**Code:** this folder, a React app (not a single file)  
**Lecture:** Lecture 6 · Chunking, Lecture 7 · Retrieval, Lecture 8 · Spacing

Built on 25 October 2026. Four research-based activities that measure the same thing two ways: how well the student _feels_ they learned, and what they can actually recall. There are also flashcards with spaced review and a mnemonic builder with a self-quiz. It is hosted at `/study-lab/` on the same Vercel site as the other labs. `../deploy.sh` builds it and copies `study-lab/dist` into `site/study-lab/`.

## The idea behind it

Some ways of studying feel easy and leave little behind. Others feel slow and hard and leave much more. Robert and Elizabeth Bjork call the second kind _desirable difficulties_ (a fancy word for: the struggle is what makes it stick). Three of them are among the best-tested results in the learning research:

- **Retrieval practice.** Trying to recall something from memory builds it more than reading it again. Reading again feels better on the day, and after two days the students who recalled remember more (Roediger and Karpicke, 2006; Karpicke and Roediger, 2008).
- **Spacing.** The same number of passes spread over several days beats the same passes crammed into one sitting (Kornell, 2009; Cepeda and others, 2008).
- **Mixing problem types (interleaving).** When practice problems of different kinds are mixed, practice feels worse but the test a week later is much better, because the student has to work out which method each problem needs (Rohrer and Taylor, 2007; Kornell and Bjork, 2008).

The second idea, and the reason every activity asks the student to predict their score first, is that our feeling of how well we learned is a poor guide. All of you have finished rereading a chapter and thought, "I know this." Students in these studies rate rereading, cramming and blocked practice higher, even after they have seen themselves do worse with them (Yan, Bjork and Bjork, 2016). So each result sheet puts the student's prediction next to their real score, so they can see the gap for themselves.

## Activities

| Activity          | Lecture                     | What the student does                                                                                                                                                                                                                                                                                      | Based on                                                                                                                          |
| ----------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Mixed or blocked  | Lecture 6 · Chunking        | Learns twelve made-up painters (six paintings each, 3 s each); half the painters one at a time, half mixed, as two separate phases with two frame colours. Predicts, takes a 45 s break, names 24 new paintings. One sitting, about 15 minutes.                                                            | Kornell and Bjork (2008); Yan, Bjork and Bjork (2016), Exp. 1A (63% vs 42%) and Exp. 6 (separate phases needed for belief change) |
| Reread or recall  | Lecture 7 · Retrieval       | Studies 40 Swahili–English pairs once; 20 are reread three times, 20 are recalled three times with the answer shown. Predicts per condition. Optional five-minute test on 8 extra pairs. Comes back after 2 days (teacher can set 1–14) for the typed test on all 40, then an honesty question.            | Karpicke and Roediger (2008); Roediger and Karpicke (2006), the 5-minute reversal; Rowland (2014)                                 |
| Cram or space     | Lecture 8 · Spacing         | Two sets of 20 pairs: one gets one pass on days 0, 1, 2, 3; the other four passes in a row on day 3. Ratings after every session, predictions before the day-5 test. Optional forgetting curve: a third set tested in fifths at 10 min and days 1, 2, 4, 7. Late sessions shift the plan and flag the run. | Kornell (2009), 90% / 72%; Cepeda and others (2008)                                                                               |
| Mixed problem set | Lecture 6 · a Maths version | Tutorial on four solids (wedge, spheroid, spherical cone, half cone), 16 practice problems with two solids blocked and two mixed, predictions, a second session, then a test of 8 new problems a week later. Practice-versus-test crossover shown.                                                         | Rohrer and Taylor (2007), 63% vs 20%; Rohrer, Dedrick, Hartwig and Cheung (2020)                                                  |

Every run stores a seed, so its plan can be rebuilt. Items are assigned to conditions at random per student and the result sheet says so, to head off the "those were easier items" explanation. Each result sheet shows prediction next to score per condition, the published numbers, the reason, and a one-in-five warning about single-run noise. Students can save a result file (random code plus scores, nothing else); the teacher loads all of them on the Results → class page to see the class on the felt-versus-worked plot. Runs where the student said they looked at the words in between are left out of the class plot.

## Stack and checks

Vite 8, React 19, TypeScript 6 (strict, `noUncheckedIndexedAccess`), React Router 8, Zod 4 for every stored or imported record, `idb` for IndexedDB. No other runtime dependency. Fonts are self-hosted; the app makes no network requests after it loads. A strict Content Security Policy (`script-src 'self'`, `style-src 'self'`, no inline) is in both a meta tag and `site/vercel.json`, with `X-Frame-Options`, `Permissions-Policy`, COOP/CORP and HSTS headers. Imported files are size-limited and schema-checked; CSV exports escape formula-leading cells. Lint is oxlint with the React, a11y, import, promise and vitest plugins; Prettier checks formatting; Vitest runs 65 unit and component tests (engines, scheduler, data layer, pages); Playwright runs end-to-end tests in the installed Chrome against the production build. `npm audit` reports zero vulnerabilities on exact-pinned versions and runs in CI weekly. A build-time service worker precaches the app for offline use.

Commands, from this folder: `npm ci`, `npm run check` (typecheck, lint, format, tests, audit, build), `npm run test:e2e`, `npm run dev`.

## Not yet done

- The research audit of this app. The numbers come from the October 2026 research notes, not from reopened papers.
- A STEM variant of the painting task (which sorting algorithm produced this trace).
- Using a student's own deck in Cram or space.
