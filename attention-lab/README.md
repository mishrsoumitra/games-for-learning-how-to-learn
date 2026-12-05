# Attention Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/attention-lab.html  
**File:** [`attention-lab.html`](attention-lab.html), one file that works offline  
**Lecture:** Lecture 4 · Attention (also Lecture 5, activities 1 and 2)

One file, `attention-lab.html` (~250 KB, no network needed), that lets a student measure their own attention span four different ways. Send the file as an attachment or host it anywhere; it runs in the browser and stores results only on the student's device.

## The idea behind it

"Attention span" sounds like one number, but research treats it as at least three things:

- **Sustained attention, or vigilance:** keeping watch for something rare, and how that fades the longer you watch (Mackworth, 1948). The clock's skip-watch mode.
- **Lapses:** short moments where you are simply not there, and your response comes late or not at all. The reaction counter (the PVT, used in sleep research; Basner and Dinges, 2011) counts them, and pressing on the 3 in SART (Robertson and others, 1997) catches the ones where your hands keep going on autopilot.
- **Mind-wandering:** your thoughts going somewhere else, sometimes with you noticing (a *tune-out*) and sometimes without (a *zone-out*) (Smallwood and Schooler, 2006). The count on the clock, the drift key, the thought probes and the tapping jitter on the beat (Seli and others, 2013) all look at this.

So the lab gives four numbers, not one. It also says what the popular numbers are worth. The "8-second goldfish attention span" came from a report with no research behind it, and no study supports a fixed "10 to 15 minute" attention span in lectures. What the studies do show is that minds wander from the very first minutes, and less right after something active, such as a demonstration or a question to the class (Bunce and others, 2010). That is something students can use when they sit down to study.

## What the student does

1. **Count the seconds (the clock).** A real analog watch. The student watches the blue second hand and keeps a silent count from zero. At surprise checkpoints (every 45 to 110 s by default, plus one at the end) the dial vanishes and they type their count. Pressing **D** the moment they notice their mind has wandered records a *self-caught drift* and restarts the count. Leaving the tab also counts as a drift. A second mode turns the dial into a Mackworth clock: a lone pointer steps once a second and now and then skips a step; the student presses Space when they see it.
2. **Press for every digit except 3 (SART).** Digits 1 to 9 flash for 250 ms with a 900 ms mask, in five random sizes. Press for every digit except 3. 18 practice digits with feedback, then 225 (or 90) scored digits with none. The instructions say to favour accuracy over speed.
3. **Stop the counter (PVT-B).** After a random 1 to 4 s wait measured from the previous response, a millisecond counter starts; stop it as fast as possible. 3 minutes; lapses are responses over 355 ms. The 10-minute standard form uses 2 to 10 s waits and 500 ms.
4. **Tap on the beat (MRT).** A tone every 1.3 s; tap on every tone. The spread of tap-to-beat offsets (jitter) rises in the seconds before people report that their mind wandered.

When a run starts, the task takes over the whole window and asks the browser for full screen (best effort: phones and some browsers refuse, and the task still fills the page). The **Stop** button in the corner or **Esc** ends a run early. Browsers swallow the Esc that leaves full screen, so the page also listens for the full-screen change itself: leaving full screen by any route ends the run.

Thought probes ("Just before this appeared, where was your attention?") can be switched on for the clock, digits and metronome, with four answers: on the task; wandering and I knew it; wandering and I had not noticed; my mind was blank. They separate *tune-outs* (wandering the student had noticed) from *zone-outs* (wandering they had not).

## What the student gets back

Every run produces a result sheet with a headline figure, a **score out of 100**, the measurements, and a short reading. Students can **Download CSV**, **Download JSON** (full raw event data) or **Copy summary** and send it to you, or press **Run again**. History accumulates in the browser's local storage (up to 150 runs, each with its score), and the results page draws a **trend line of the last 10 scores** for each instrument, with a weighted average, best and change-since-last-run. The home cards show the last score and a sparkline per instrument.

### Stopping early

A run stopped with Esc, Stop, or by leaving full screen is scored from whatever was measured, as long as it passed the instrument's minimum (about 20 s of the clock or one skip, 18 scored digits, 5 reactions, 15 beats). Shorter than that, nothing is saved and a toast says why. Each saved run carries a confidence tier from how much of the planned run was done:

| Tier | When | Weight in the trend average |
|---|---|---|
| Complete run | reached its natural end | 1 |
| Stopped early · provisional | at least half the run done | ½ |
| Premature · low confidence | less than half | ¼ |

The result sheet opens with a sentence saying how much was done and that a partial run tends to flatter, since attention usually slips later in a run. Filled points on the trend line are complete runs; hollow points were stopped early.

### How the score is computed

The bands are the lab's own, informed by the research where norms exist (the SART error range, PVT lapse counts) and chosen by hand where they do not (clock stretches, rhythm jitter). Scores are only comparable within one instrument.

| Instrument | Score |
|---|---|
| Clock, count | 0.4 × focus-stretch band (45 s ≈ 35, 2 min ≈ 60, 5 min ≈ 85, 10 min = 100) + 0.6 × checkpoints (tracking 1, slipping ½, lost 0); −5 per tab-away. Stretch only if no checkpoint was reached. |
| Clock, skip watch | hit rate % − 4 per false alarm |
| Digits | 100 × (1 − commission rate) × (1 − omission rate) |
| Reaction | 0.6 × lapse-rate band (0 → 100, 5% → 85, 15% → 60, 30% → 30, 50% → 0) + 0.4 × response-speed band (mean 1/RT: 3.8/s → 100, 3.2 → 80, 2.7 → 55, 2.1 → 25, 1.5 → 0); −3 per false start |
| Rhythm | jitter band (30 ms → 100, 60 → 75, 100 → 45, 150 → 15) × (1 − omission rate); −1 per extra tap, max 10 |

Runs saved by earlier versions of the file keep their stored score; a run with no score gets one the first time the new file loads it.

Headline figures per instrument:

| Instrument | Headline | Other measures |
|---|---|---|
| Clock, count | Typical focus stretch (median time before a self-caught drift; "≥ run length" if never pressed) | checkpoints tracked (within 5% or 3 s) / slipping / lost, longest clean interval, counting rate (fast/slow bias), tab-aways, probe answers |
| Clock, skip watch | Skips caught / total | false alarms, median reaction, first- vs second-half hit rate |
| Digits | % presses on the 3 (commission errors) | omissions, mean RT, RT coefficient of variation, speed before errors vs before correct withholds, first/second half |
| Reaction | Lapses over 355 ms | response speed (mean 1/RT), median/mean RT, fastest and slowest 10%, false starts, first vs last minute |
| Rhythm | Timing jitter (SD of tap offset) | average offset, missed beats, extra taps, jitter before "wandering" vs "on task" probes |

## How the clock is built (for the curious)

- One `requestAnimationFrame` loop for the whole app. Every hand position and every event time is derived from `performance.now()` or `Date.now()` at render time; nothing counts frames or ticks, so a stalled or overloaded machine drops frames but never drifts. The loop only exists while something is on screen and the browser pauses it in hidden tabs.
- The tick animation (quartz overshoot) is a CSS transition on a transform, so the main thread writes one style value per second in tick mode.
- Reaction times use the key event's own high-resolution timestamp rather than the time the handler ran, which matters when the thread is busy.
- Metronome tones are scheduled on the Web Audio clock a third of a second ahead, so the audio thread keeps time even if the page hiccups.
- Checkpoint prompts hide the dial instantly, so the count cannot be read off the face. Counting restarts after each checkpoint or drift so that each interval is an independent measurement and any lost checkpoint is, by construction, a lapse the student did not catch.
- Tab switches are detected via the Page Visibility API; the run pauses, records a drift, and restarts the count.
- The font (Mona Sans) is embedded as base64 so the page looks the same offline. Colours, type sizes and components follow Newton School's grauity design system.

## The research behind it (checked 13 September 2026)

The full audit (every citation with how it was opened, a claim-by-claim table, and a design audit per instrument) is in [`research-audit-2026-09-13.md`](research-audit-2026-09-13.md). Read it before changing any number in the game.

**"Attention span" is several things.** The literature separates sustained attention or vigilance (keeping watch for rare events and how that decays with time on task), lapses (momentary absences), and mind-wandering with or without awareness. A single number hides more than it shows, which is why the lab reports four.

- **Mackworth Clock.** Mackworth (1948), *QJEP* 1, 6–21 (not opened; parameters from Klein and Feltmate, 2025, *Frontiers in Cognition* 4, and other secondary sources): a pointer stepping round a dial, a rare double step as the signal, 12 signals per half hour at irregular gaps, two-hour watches; detection fell over the first half hour. Lichstein, Riedel and Richman (2000), *The Journal of Psychology* 134, 153–161 (not opened): a computerised version. The skip-watch mode here has ten to twenty times Mackworth's signal density and runs 3 to 15 minutes, so it demonstrates the task rather than reproducing his decrement. Decrements inside 5 to 12 minutes are documented only for demanding signals (Nuechterlein, Parasuraman and Jiang, 1983, *Science* 220; Temple and others, 2000, *Human Factors* 42).
- **Count-and-checkpoint.** Not a published test. The drift key follows the self-caught versus probe-caught distinction (Smallwood and Schooler, 2006, *Psychological Bulletin* 132; Schooler and others, 2011, *Trends in Cognitive Sciences* 15). Counting with a "lost count" key follows the Breath Counting Task (Levinson and others, 2014, *Frontiers in Psychology* 5, 1202: novices about 76% accurate, meditators 84%) and the Metronome Counting Task (Anderson and Farb, 2020, *Behavior Research Methods* 52, 2646–2656). There is no published distribution of focus stretches on a second hand; the bands are the lab's own.
- **SART.** Robertson, Manly, Andrade, Baddeley and Yiend (1997), *Neuropsychologia* 35, 747–758 (abstract; parameters confirmed from secondary sources): digits 250 ms, mask 900 ms, No-Go = 3, 225 trials, five font sizes; errors are preceded by faster responses. Manly and others (2000), *Clinical Neuropsychological Assessment* 3, 167–177 (via Peebles and Bothell, 2004): 109 healthy adults on the 225-trial version: 25.4% commission errors (SD 17.4), Go reaction 375 ms, 333 ms before an error against 384 ms before a correct withhold. Seli, Jonker, Cheyne and Smilek (2013), *Frontiers in Psychology* 4, 265 (full text): on a 630-trial version, undergraduates made 45% errors at 351 ms under standard instructions and 32% at 438 ms when told to go slow. Seli, Cheyne and Smilek (2012), *Consciousness and Cognition* 21, 277–291; Helton (2009), *JCEN* 31, 39–47; Dang, Figueroa and Helton (2018), *Experimental Brain Research* 236, 2255–2262: the speed-error link is largely a speed–accuracy choice, so a press on the 3 is a mix of lapses and haste. The earlier version quoted "about 45%" as the norm; that figure is from the longer task.
- **PVT and PVT-B.** Dinges and Powell (1985), *Behavior Research Methods, Instruments, and Computers* 17, 652–655 (full text): the original task, 10-minute trials with 1 to 10 s waits, false starts under 100 ms, analysis of the fastest and slowest 10%; no 500 ms rule. Basner and Dinges (2011), *Sleep* 34, 581–591 (full text): the standard protocol (2 to 10 s waits, lapse ≥ 500 ms, false start under 100 ms); lapses and mean 1/RT are the most sensitive outcomes (effect sizes near 1.9), median RT the least (0.38). Basner, Mollicone and Dinges (2011), *Acta Astronautica* 69, 949–959 (full text): PVT-B, 3 minutes, 1 to 4 s waits including the 1 s feedback, 355 ms threshold chosen to match the 10-minute lapse count. Antler and others (2022), *Frontiers in Neuroscience* 16, 815697 (full text): rested adults, lapses median 0 in 10 minutes and 1 (up to about 3) in 3 minutes; speed about 4 per second. Grant and others (2017), *Behavior Research Methods* 49, 1020–1029: touch devices give faster reactions than laptops, and device-specific thresholds help. The earlier version credited the 2 to 10 s waits and the 500 ms rule to Dinges and Powell; they are Basner and Dinges.
- **Metronome Response Task.** Seli, Cheyne and Smilek (2013), *JEP: HPP* 39, 1–5 (abstract): variability in the five taps before a probe was greater before reports of wandering than before reports of being on task. Seli, Carriere, Levene and Smilek (2013), *Frontiers in Psychology* 4, 430 (full text): tone every 1300 ms; reported wandering 46% with probes about 30 s apart and 79% at about 3 minutes; log-variance of the five-tap window 8.09 on task against 8.34 before wandering, which works back to roughly 57 and 65 ms. Anderson and others (2021), *Attention, Perception and Psychophysics* 83, 315–330 (abstract): replicated with 300 people. Safati and others (2024), *Frontiers in Psychology* 15: the trial is 650 ms of silence, a 75 ms tone, 575 ms of silence. The earlier version credited the probe-spacing numbers to the wrong Seli paper.
- **Thought probes.** Weinstein (2018), *Behavior Research Methods* 50, 642–661 (abstract): 145 studies, at least 69 methodological variants. Smallwood, McSpadden and Schooler (2007), *Psychonomic Bulletin and Review* 14, 527–533: the tune-out versus zone-out distinction. Jackson and Balota (2012), *Psychology and Aging* 27, 106–119 (full text): four options, on task, mind blank, drifted without noticing, drifted and noticed; the game now uses these. Robison, Miller and Unsworth (2019), *Behavior Research Methods* 51, 398–408: probe frequency and framing did not change responses in their experiments.
- **Lectures.** Wammes and others (2016), *Scholarship of Teaching and Learning in Psychology* 2, 13–32 (via Pachai and others, 2016): 154 students over a semester; unintentional wandering on 14% of probes and no rise across the lecture. Risko and others (2012), *Applied Cognitive Psychology* 26, 234–242 (abstract): wandering rose with time on task. The earlier version's "30 to 40% of probes, rising toward half" had no source.
- **Time estimation.** Zakay and Block (1995), the attentional-gate model (chapter not opened); Block, Hancock and Zakay (2010), *Acta Psychologica* 134, 330–343 (abstract): across 117 experiments, higher cognitive load shortens prospective duration judgments. A slow count is consistent with the model, but an explicit count is the strategy timing studies usually suppress, so the reading says "consistent with", not "a sign of".
- **Popular claims.** The 8-second "goldfish" span came from a 2015 Microsoft Canada report citing a statistics website that could produce no research (Maybin, BBC, 2017; Bradbury, 2016, *Advances in Physiology Education* 40, 509–513). Gloria Mark's 47 seconds measures screen-switching in knowledge workers (2.5 minutes in 2004, 75 s in 2012, 47 s recently), not a limit. The "10 to 15 minute lecture attention span" has no supporting study (Wilson and Korn, 2007, *Teaching of Psychology* 34, 85–89; Bradbury, 2016); Bunce, Flens and Neiles (2010), *Journal of Chemical Education* 87, 1438–1443: clicker reports show lapses as early as 30 s, again at about 4.5 minutes, short lapses dominating, and fewer lapses in the segments after demonstrations and clicker questions.
- **Browser timing.** Anwyl-Irvine and others (2021), *Behavior Research Methods* 53, 1407–1425 (full text): reaction times measured in a browser run about 70 to 100 ms long, with trial-to-trial jitter of 8 to 28 ms; visual durations run 10 to 30 ms long. Bridges and others (2020), *PeerJ* 8, e9414: online precision under 10 ms in most browsers. Fine for comparing a person with themselves, not for laboratory norms. The earlier version's "8 to 67 ms with 1 to 8 ms precision" does not appear in the paper.

## Activities to add next

Ideas ranked by how much they would add over the four already built:

1. **Reading with probes.** A short passage, random thought probes, comprehension questions at the end. Closest to real study, and the probe-caught rate maps directly onto reading research.
2. **Lecture lapse clicker.** Play a video; the student presses when they notice a lapse (Bunce's design). Plot lapses against the video timeline to show *when* in a lecture minds wander, and compare lecture formats.
3. **Metronome Counting Task (Anderson and Farb, 2020).** Tap to the beat while silently counting to 20; press a second key whenever you realise you lost count. Measures loss of meta-awareness directly.
4. **Gradual-onset CPT (gradCPT).** City and mountain scenes cross-fade every 800 ms; press for cities, withhold for mountains. Validated on 10,000+ people online; avoids SART's ceiling and speed confound.
5. **Time production with load.** Produce 5 s and 10 s intervals by holding a key, alone and while doing a 2-back. The dual-task cost is a clean index of attentional resources.
6. **Distraction resistance.** The clock task with optional fake notifications sliding in. Compare tracking accuracy with and without; students see the cost of a visible phone.
7. **A personal baseline for the counter.** Score later PVT runs against the student's own first rested run, which is what the browser-timing papers recommend.
8. **Vigilance curve.** A 20-minute skip-watch session with rarer, smaller skips and hit rate plotted per 4-minute block: a personal Mackworth decrement curve.

## What to tell students about the limits

Single runs are noisy; sleep, caffeine, time of day and the device all move the numbers. The PVT is free of practice effects (Dinges and Powell, 1985); the SART may not be. Probe wording and frequency can change reported mind-wandering by tens of percentage points in some studies (Seli and others, 2013), though not in all (Robison and others, 2019). A press on the 3 can be a lapse or a choice to go fast. None of this is a diagnosis or an ADHD screen; attention tests are used in clinics alongside history and interviews. Deliberate mind-wandering is not the same as spontaneous drifting and relates differently to learning.
