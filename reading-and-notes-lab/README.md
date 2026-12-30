# Reading and Notes Lab

Twenty-two short games about six questions: how do you read a book, a textbook, a research paper and a technical document, how do you take notes, and how do you study? Each game comes from a result that other researchers tested again and found again. The advice that failed, or that nobody ever tested, is in the last game and on the lab's "The research" tab.

Play it: [/reading-and-notes-lab.html](https://learning-how-to-learn-labs.vercel.app/reading-and-notes-lab.html) once it is deployed. Every game is a page of its own, such as `/rn-two-bars.html`.

## What the student does

The student opens a game, reads three or four lines about what to do, and plays for 2 to 7 minutes. The page does not say what is being tested. At the end the student gets a result sheet: their own data in blue, the published data in grey where we saw the number, and a few lines on what to do differently tonight. The Guide tab then says what the game tested, what the studies found, if it was checked again, and how each source was read. Results stay in the browser (local storage), with CSV and JSON export.

## The games

| # | Game | Page | What it tests | Verdict |
|---|---|---|---|---|
| 1 | Two short passages | `rn-title-first` | A title before a vague passage, against no title | Held up |
| 2 | Two matches | `rn-two-games` | A match in a game you know against one you don't | Held up |
| 3 | One page, then one word at a time | `rn-two-speeds` | Normal reading against 600 words a minute | Held up |
| 4 | How well do you know how it works? | `rn-how-it-works` | Rated understanding before and after you explain | Held up |
| 5 | Three questions before you read | `rn-guess-first` | Guessing answers before reading | Held up for what was asked; not for the rest |
| 6 | Twelve facts | `rn-why` | Asking "why would this be true?" | Held up in part |
| 7 | Four short texts | `rn-rate-then-test` | Predicted score against real score | Held up |
| 8 | Two new procedures | `rn-worked-example` | Worked examples against solving | Held up, for beginners |
| 9 | A short research paper | `rn-paper-order` | A mirror: the order in which you open the sections | No reading order has been tested |
| 10 | How big is the difference? | `rn-two-bars` | The same two numbers with a full and a cut axis | Held up |
| 11 | How likely is this value? | `rn-inside-the-bar` | A value inside a bar against one above it | Held up |
| 12 | Two test results | `rn-positive-test` | Percentages against counts of people | Held up |
| 13 | What does this result tell you? | `rn-p-value` | Eight statements about p = 0.01 | Held up |
| 14 | A manual page and not enough time | `rn-half-the-time` | Main ideas and details with half the time | Held up in part |
| 15 | Find the mistake | `rn-names` | Word names against single letters in code | Held up in part |
| 16 | Two short lectures | `rn-notes-and-review` | Notes you read again against notes you never see again | Held up |
| 17 | A lecture and your phone | `rn-messages` | Notes and score with and without messages | Held up |
| 18 | Four cats, four planets | `rn-table-or-list` | The same facts as a table and as a list | Held up in part |
| 19 | Twenty words | `rn-draw-or-write` | Drawing a word against writing it | Held up in the laboratory; very small in a real course |
| 20 | How sure are you? | `rn-sure-now-or-later` | Judging your memory at once against after a gap | Held up |
| 21 | Ten numbers about studying | `rn-what-students-do` | A guess-first quiz on recall, spacing and mixing over weeks and years | Held up |
| 22 | Which advice held up? | `rn-held-or-failed` | Sixteen claims: held up, in part, or failed | A game of its own |

## The idea behind it

There is a lot of advice on how to read and how to take notes. Most of it was never tested. So we started from the research and not from the advice. Four research reports were written for this lab, one for each area, and they are in [`research/`](research/). For every well-known result they record what the first study found, if it was repeated, if it was challenged, and how each source was read. A game was made only for a result that held up, or for the part of it that held up.

The short answers that came out of it:

- **A book.** Find out what it is about before you start. What you already know about the subject decides how much you follow. Nobody has shown a way to read twice as fast and understand as much. Check your understanding by explaining, because the feeling of understanding is a poor guide.
- **A textbook.** Try the questions first. Ask "why is that true?" at each fact. Study worked examples while the method is new, then solve. Close the book and recall.
- **A research paper.** No reading order has been tested. The mistakes that are well measured are in reading graphs and numbers, so that is where the games are.
- **A technical document.** Skimming keeps main ideas and loses details. The research on manuals is old and small.
- **Notes.** Notes help mostly when you go back to them. Students catch main ideas and lose details. A table helps you compare. A phone in use costs notes and marks. Pen against laptop matters much less than people say.
- **Studying.** Recall, spread your sessions, mix problem types when choosing the method is the hard part, and judge what you know after a gap.

Left out as failed, contested or untested: notes by hand give better understanding (failed in a repeat planned in advance), learning styles, speed reading and one-word-at-a-time apps, hard-to-read fonts, brain pictures, growing gaps between sessions, the "three passes" for a paper and "figures first" (no experiments), the Cornell layout (same scores as other notes), mind maps, Zettelkasten and "second brain" (no experiments), the learning pyramid (no experiments), rubber-duck debugging (no experiments), the CREATE method (contested).

## How it is built

- One source file for each game: `src/games/rn-<name>.js`. It defines one object, `GAME`, with the text, the game itself (`play`), the verdict, the result sheet and the Guide.
- `src/shell.js` is the engine every page shares (cards for reading, writing, rating, ticking and questions, the timer, storage, the result sheet). `src/shell.css` and `src/tokens.css` are the styles (grauity tokens, Mona Sans). `src/parts.json` is the order of the games.
- `node reading-and-notes-lab/build.mjs` builds the 22 game pages and `reading-and-notes-lab.html`. `node reading-and-notes-lab/build.mjs rn-two-bars` builds one page. Each built page needs nothing else: the font, the logo, the styles and the engine are inside it. Do not edit the built pages by hand.
- The engine began as a copy of the Time Management Lab's engine, which is on its own branch and not on main yet. The two labs do not depend on each other.
- Storage keys are `read-lab:<game id>`, `read-lab:name` and `read-lab:theme`.
- To add a game: write `src/games/rn-<name>.js`, add its id to `src/parts.json`, build, and add its link to `site/games.html` and to the table in the main README.

## What was checked, and what was not

- Every game was played to the end by a test script in headless Chrome, several times, with no errors, and the result sheets were looked at on a phone-sized screen.
- No person has played these games yet. The timings (45 seconds for a passage, 12 seconds for a word) are the lab's own and may need to change after a class has tried them.
- Many journals did not let us open the full paper. Each Guide says for every source if it was read in full, as an abstract, or only in a summary. A grey bar is drawn only for a number seen in the paper or its abstract. Each research report ends with a list of numbers that should be checked against the paper before anyone uses them elsewhere.
- The passages, lectures, facts and questions in the games are the lab's own. The facts in them (bees, bamboo, planets, big cats and so on) were written from general knowledge and should get one read by a teacher before a class uses them.
- One person's single run can go either way. The published results are averages of many people, and each result sheet says so.
- No lecture is mapped to this lab yet.
