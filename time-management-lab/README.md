# Time Management Lab

Fifteen results about how we use our time, each as a short game on its own page. We went through more than thirty years of research on time management, kept the results that other researchers tested again and found again, and left out the ones that failed or were never tested. The last game is about the ones that failed.

Built on 28 December 2026. Not yet deployed, and no person has played it in a class yet.

## What the student does

The student opens `time-management-lab.html`, which lists the fifteen games in five parts. Each game is a page of its own. A game takes two to six minutes. The student plays first and reads the Guide after, because most games work only when the student doesn't know what is being tested.

After a game the student gets a result sheet:

- one line that says whether the published result showed up in their own data,
- their own data in blue, next to the published data in grey,
- a paragraph "What this means for your own day",
- buttons to play again, to read the research, and to save the data as JSON or CSV.

Everything stays in the browser on that device. The list page marks the games the student has played.

## The games

| # | Page | The game | The result behind it | Verdict | Main source |
|---|---|---|---|---|---|
| 1 | `tm-minutes-saved.html` | How many minutes do you save? | Time-saving bias | Holds | Peer (2010); Peer and Gamliel (2013) |
| 2 | `tm-first-number.html` | Two jobs, two guesses | Anchoring of time estimates | Holds | Lorko, Servátka and Zhang (2019) |
| 3 | `tm-whole-and-parts.html` | How long does your morning take? | The steps of a job add up to more than the guess for the whole | Holds in part | Forsyth and Burt (2008); Peetz and others (2015) |
| 4 | `tm-thesis-deadline.html` | When will the students finish? | Planning fallacy on real projects (a quiz) | Holds in part | Buehler, Griffin and Ross (1994) |
| 5 | `tm-two-rules.html` | One digit, two questions | Cost of changing tasks | Holds | Crump, McDonnell and Gureckis (2013) |
| 6 | `tm-seven-steps.html` | Seven steps in a row | Short interruptions make us lose our place | Holds | Altmann, Trafton and Hambrick (2014) |
| 7 | `tm-follow-and-brake.html` | Follow the dot and brake | A second task slows the first | Holds | Strayer and Johnston (2001); Caird and others (2008) |
| 8 | `tm-target.html` | Forty-five seconds, three times | A clear, hard goal against "do your best" | Holds in part | Epton, Currie and Armitage (2017) |
| 9 | `tm-progress-bar.html` | Find the odd dot | We speed up near a goal we can see | Holds | Kivetz, Urminsky and Zheng (2006); Devine and others (2025) |
| 10 | `tm-circles.html` | Twelve circles with special edges | Reminders against memory | Holds | Gilbert (2015); Gilbert and others (2020) |
| 11 | `tm-now-or-later.html` | Now, or more later? | Delay discounting and present bias | Holds in part | Ruggeri and others (2022); Imai, Rutter and Camerer (2021) |
| 12 | `tm-urgent.html` | Two job offers | Mere urgency effect | Holds, smaller | Zhu, Yang and Hsee (2018); Mills, Cubitt and Starmer (2026) |
| 13 | `tm-beat-the-bar.html` | Beat the bar | Speed against accuracy | Holds | Heitz (2014) |
| 14 | `tm-sleep.html` | Sleep and marks | Sleep loss, attention and marks (a quiz) | Holds | Lim and Dinges (2010); Van Dongen and others (2003) |
| 15 | `tm-held-or-failed.html` | Which claims held up? | Twelve famous claims and what happened to each | | See its Guide |

The names of the games do not name the effect, so the student is not told in advance what to expect.

## What was left out, and why

The "The research" tab of `time-management-lab.html` has the full list. In short:

- **Failed:** ego depletion (three many-laboratory tests: 0.04, 0.06, 0.10); self-imposed deadlines improve performance (Ariely and Wertenbroch, 2002, retracted on 2 September 2026 after a failed repeat with 124 people); the Zeigarnik memory effect.
- **Contested:** a silent phone on the desk; heavy media multitaskers; Parkinson's law; the best time of day for young adults; buying time and happiness; time pressure and creativity; attention residue.
- **Misquoted:** "23 minutes to refocus". The paper says people returned to the work after 25 minutes 26 seconds, with other work in between.
- **No experiments found:** to-do lists, the Eisenhower matrix, time blocking, "eat the frog", and the 25 and 5 Pomodoro pattern as the best pattern.
- **Hold in part, no game:** time-management training (less stress, no more output), if-then plans, the marshmallow test, ten thousand hours, fresh starts, temptation bundling, commitment devices.
- **Holds, no game:** pre-crastination (the task is carrying a real bucket) and spacing (the Replicated Experiments Lab already has it).

## How the research was done

Five research passes were run on 28 December 2026, one for each area: predicting time; procrastination, delay and deadlines; switching, interruptions and phones; goals, plans and reminders; time management as a skill, breaks, sleep and hours. Each pass opened the first paper where it could, looked for repeats, summaries of many studies and failed repeats, and wrote down for every source whether it was read in full, as an abstract, or only in a summary. A sixth pass checked three recent claims again: the retraction, the 2026 repeat of the mere urgency effect, and the numbers in the 61-country study.

Every game's Guide ends with "Sources, and how each one was read". A number is drawn in grey next to the student's data only when it was seen in the paper itself, with one exception that the page states plainly: the two figures in "Two job offers" (31.3% and 13.3%) come from a summary of Zhu, Yang and Hsee (2018), because the paper could not be opened.

## What is the lab's own

Each Guide lists this for its game. The main ones:

- Tasks were shortened to fit a phone and a few minutes (for example 49 steps with 8 interruptions in place of about 260 steps with 40).
- Buttons on the screen stand in for keys, and a finger for a joystick.
- Both conditions are given to the same person, where the studies often used different people. The Guides say where this matters.
- The amounts in rupees, the time limits, the targets and the rules for "the published result showed up" are the lab's own. None of them is a published norm.
- "Beat the bar" has no published figure next to the student's data, because no paper with numbers for this exact task was opened.

## How it is built

Every game is written in one source file and built into one page that needs nothing else.

```
time-management-lab/
  build.mjs                  builds all the pages
  src/
    parts.json               the five parts and the order of the games
    games/<name>.js          one file for each game
    shell.js  shell.css      the engine and the styles that every game page shares
    tokens.css  font.css     grauity tokens and the Mona Sans font
    logo.html  favicon.html  the NST logo and the tab icon
    hub-lede.html  hub-research.html   the text of the list page
  time-management-lab.html   the list of games (built)
  tm-<name>.html             one page for each game (built)
```

To build: `node time-management-lab/build.mjs`. `./deploy.sh` does this and copies the pages into `site/`.

To add a game: write `src/games/tm-<name>.js` with one object called `GAME` (`id`, `title`, `kind`, `time`, `does`, `steps`, `play`, `verdict`, `result`, `guide`), add its name to `src/parts.json`, build, and add its link to `site/games.html` and to the table in the main README. Do not edit the built pages by hand.

Each run is stored under the key `time-lab:<game id>` in the browser's local storage. The name and the theme are shared by all the game pages.

## What is still open

- No person has played these games. The times, the difficulty of "Seven steps in a row" and the 0.9 second limit in "Find the odd dot" may need changing after a class has tried them.
- Several sources were seen only as an abstract: Svenson (2008), Rogers and Monsell (1995), Van Dongen and others (2003), Epton and others (2017), Locke and Latham (2002), Heitz (2014), Zhu and others (2018), Forsyth and Burt (2008). Kruger and Evans (2004), Wickelgren (1977) and Kahneman and Tversky (1979) were not opened. If these papers can be opened, the numbers can be checked and added.
- Volume and page numbers in the source lists were not all checked against the papers.
- The lab is not on the hosted site yet. It needs `./deploy.sh`, and a production deploy needs a go-ahead from Soumitra.
- No lecture is mapped to this lab yet.
