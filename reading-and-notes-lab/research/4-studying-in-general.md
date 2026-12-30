# Research audit: how to study well in general

Audit date: 31 Dec 2026. Purpose: pick findings that have been reproduced, and mark the ones that were contradicted, for small browser games in a first-year "Learning How to Learn" course.

## 0. How to read this file

### 0.1 How each source was read

Every source carries one of these labels. No number is reported unless I saw it on a page I opened; the label says which page.

- **FULL TEXT**: I read the whole article (PDF or HTML).
- **MAIN TEXT, NO FIGURES**: I read the article body through a text reader; numbers that sit only inside figures were not visible.
- **ABSTRACT ONLY**: I read the abstract through the PubMed, Europe PMC, ERIC or Semantic Scholar record. Numbers come from the abstract.
- **SECONDARY**: the number comes from a search-result summary, a press release, or another paper that cites the source. The secondary source is named. Treat these numbers as unverified until someone opens the original.
- **NOT OPENED**: I could not open it. Nothing is claimed from it except that it exists.

### 0.2 Limits of this audit (please read)

1. **Tooling.** Publisher sites (Sage, APA, Wiley, Springer, Nature, Royal Society) and PubMed Central pages refused the fetch tool (cookie walls, 403, reCAPTCHA). Shell access was not available, so PDFs longer than about 10 pages could not be read. So most sources are ABSTRACT ONLY. Only six papers were read in full: Roediger & Karpicke 2006, Bahrick et al. 1993, Bahrick & Phelps 1987, Kornell & Bjork 2008, Karpicke, Butler & Roediger 2009, and Donoghue & Hattie 2021. Two more were read as main text without figures: Deslauriers et al. 2019 and Böttger et al. 2023.
2. **Abstracts were read through a summarising reader.** The fetch tool passes each page through a small model that paraphrases and lists the numbers; it does not return long verbatim quotes. I asked it to list every number in each abstract. A paraphrase can still be wrong in wording. Where a paraphrase looked odd I say so.
3. **Numbers the brief mentioned that I could NOT confirm on an opened page** are listed in section 14. Do not put those in a game until someone checks the paper.
4. Verdict words: **HELD UP**, **HELD UP IN PART**, **CONTESTED**, **FAILED**, **NO EXPERIMENTS**. A verdict rests on the replication evidence I could see, mostly meta-analysis abstracts.

### 0.3 Verdict table

| # | Finding | Verdict | Longitudinal or classroom evidence seen |
|---|---|---|---|
| 1 | Practice testing and distributed practice are the two highest-utility techniques | HELD UP | Meta-analysis of 242 studies agrees |
| 2 | Retrieval practice beats rereading on delayed tests | HELD UP | Classroom meta-analysis of 222 studies; middle-school studies over a school year |
| 2b | Rereading wins on an immediate test (the 5-minute reversal) | HELD UP (in the original, twice) | No |
| 2c | Testing effect vanishes with complex material | CONTESTED | No |
| 2d | Testing produces transfer | HELD UP IN PART (transfer to new formats and inference; weak for rearranged items and worked examples) | Some classroom studies |
| 3 | Spacing beats massing | HELD UP | 5-year and 8-year retention studies; classroom studies |
| 3b | Best gap grows with the retention interval | HELD UP IN PART (one very large study; not independently replicated at that scale that I saw) | Up to 1 year |
| 3c | Expanding intervals beat equal intervals | FAILED (no reliable difference) | 8-week study |
| 4 | Interleaving beats blocking in maths | HELD UP | 54-class preregistered RCT, 4 months + 1-month delay |
| 4b | Interleaving helps everywhere | FAILED as a general rule (reverses for words) | — |
| 5 | Successive relearning raises exam scores | HELD UP IN PART (strong for facts and definitions; small for maths procedures) | Semester-long classroom studies |
| 6 | Students mostly reread and cram, not self-test | HELD UP (several surveys) | Semester diary study |
| 6b | Self-reported self-testing predicts grades | HELD UP IN PART (correlational only) | One-course studies |
| 6c | Self-reported spacing predicts grades | NOT SUPPORTED in the one study opened | — |
| 7a | People judge massed/blocked study as better while doing worse | HELD UP | — |
| 7b | Delayed judgments of learning are far more accurate | HELD UP (meta-analysis g = 0.93) | — |
| 7c | Active classes: learn more, feel they learned less | HELD UP IN PART (one study, repeated in two courses) | Single class sessions |
| 7d | Fluent lecturer raises confidence, not learning | HELD UP (original + replication) | 1-day delay |
| 7e | The worst performers are the most overconfident about exams | CONTESTED in interpretation (pattern is real; much of it is statistical) | Semester of exams |
| 8 | Deliberate practice explains most of expert skill; "10,000 hours" | FAILED as stated; a smaller effect survived | Retrospective only |
| 9a | Class attendance predicts grades | HELD UP (meta-analysis) | Correlational |
| 9b | Hours of study alone predict grades | WEAK (only after quality and prior grades are controlled) | Correlational |
| 9c | Effort regulation, self-efficacy, prior grades predict GPA | HELD UP (correlational) | Correlational |
| 10a | Sleep helps memory compared with staying awake | HELD UP IN PART (effect shrinks from g 0.44 to 0.28 after bias correction) | — |
| 10b | Sleep loss before learning harms it | HELD UP (meta-analysis) | — |
| 10c | Regular, longer sleep across the term goes with better grades | HELD UP IN PART (correlational, small samples) | One semester |
| 10d | Sleep "enhances" motor skill overnight | FAILED / CONTESTED | — |
| 11a | Off-task phone use during a lecture harms notes and recall | HELD UP (original + replication) | Single lectures |
| 11b | A phone merely lying nearby drains thinking ("brain drain") | FAILED direct replication; meta-analyses disagree | — |
| 12 | Learning styles matching | FAILED (no adequate evidence) | — |
| 12 | Growth-mindset interventions raise grades | CONTESTED (very small average effect; maybe for low achievers) | One school year |
| 12 | Grit as a separate predictor | CONTESTED (overlaps with conscientiousness) | — |
| 12 | Ego depletion | FAILED (two multi-lab preregistered tests) | — |
| 12 | Learning pyramid percentages | NO EXPERIMENTS behind it | — |
| 12 | Mozart effect | FAILED (secondary source only) | — |
| 12 | Background music or speech while reading | Small reliable HARM (meta-analysis) | — |
| 12 | Brain-training transfers to everyday thinking | FAILED (little evidence of far transfer) | — |
| 12 | Implementation intentions / MCII for study | HELD UP IN PART in small studies; SHRANK ten-fold at scale | 2.5 years, 247 online courses |
| 12 | Pomodoro breaks | NO REPLICATED EVIDENCE (one small study) | One day |
| 12 | Highlighting, rereading | LOW UTILITY, with nuance | — |
| 12 | Longhand beats laptop notes | FAILED direct replication | — |
| 12 | Exercise breaks | NO SOURCES OPENED | — |

---

## 1. The ten techniques: Dunlosky et al. 2013 and Donoghue & Hattie 2021

**Claim.** Of ten common study techniques, practice testing and distributed practice help most; highlighting and rereading help least.

**Sources.**
- Dunlosky, Rawson, Marsh, Nathan & Willingham (2013). Improving students' learning with effective learning techniques. *Psychological Science in the Public Interest*, 14(1), 4–58. DOI 10.1177/1529100612453266. PMID 26173288. **ABSTRACT ONLY** (PubMed record via NCBI E-utilities). The 55-page monograph was not opened.
- Donoghue & Hattie (2021). A meta-analysis of ten learning techniques. *Frontiers in Education*, 6, 581216. https://www.frontiersin.org/articles/10.3389/feduc.2021.581216/full **FULL TEXT** (HTML, through the reader).

**Design.** Dunlosky: narrative review rating each technique on how well it generalises over learning conditions, student characteristics, materials and criterion tasks. Donoghue & Hattie: meta-analysis of the studies cited in Dunlosky.

**Numbers as seen.**

Dunlosky 2013 ratings (abstract):

| Utility | Techniques |
|---|---|
| High | practice testing; distributed practice |
| Moderate | elaborative interrogation; self-explanation; interleaved practice |
| Low | summarization; highlighting/underlining; keyword mnemonic; imagery use for text learning; rereading |

Donoghue & Hattie 2021 (Table 1 of the Frontiers page): 242 studies, 1,619 effects, 169,179 participants; overall mean effect 0.56.

| Technique | d |
|---|---|
| Distributed practice | 0.85 |
| Practice testing | 0.74 |
| Elaborative interrogation | 0.56 |
| Imagery | 0.56 |
| Self-explanation | 0.54 |
| Mnemonics | 0.50 |
| Re-reading | 0.47 |
| Interleaved practice | 0.47 |
| Underlining | 0.44 |
| Summarization | 0.44 |

Moderators seen on the same page: near transfer d = 0.61 vs far transfer d = 0.39; surface outcomes d = 0.60 vs deep d = 0.26; delay under 1 day 0.58, 1 day to 1 week 0.59, 1 week to 1 month 0.56, 1 to 6 months 0.51; practice testing with feedback beats practice testing alone.

**Two cautions.**
1. The "low-utility" techniques still show positive effects (0.44 to 0.50) in Donoghue & Hattie. "Low utility" in Dunlosky means "does not generalise well or is beaten by other techniques", not "zero". A game that says "highlighting does nothing" would overstate it.
2. Donoghue & Hattie only pooled studies Dunlosky had cited, so it is not an independent search. Also, the reader's copy of their Table 1 showed the "Dunlosky rating" column with interleaving as Low and imagery as Moderate, which does not match the Dunlosky abstract (interleaving Moderate, imagery Low). I trust the Dunlosky abstract; recheck that column on the Frontiers page before quoting it.

**Replication status.** The ranking of the top two is confirmed by separate meta-analyses in sections 2 and 3.

**Longitudinal?** Donoghue & Hattie's longest delay band is 1 to 6 months.

**Verdict.** HELD UP (top two techniques). The exact order of the lower eight is not stable.

**Game.** Not one paradigm; this is the map. Could be a sorting station: the student ranks the ten techniques, then sees both tables.

---

## 2. Practice testing / retrieval practice

### 2.1 Roediger & Karpicke 2006

**Claim.** After reading a passage, trying to recall it beats reading it again when the test comes days later; rereading wins only when the test comes within minutes.

**Source.** Roediger & Karpicke (2006). Test-enhanced learning: taking memory tests improves long-term retention. *Psychological Science*, 17(3), 249–255. DOI 10.1111/j.1467-9280.2006.01693.x. **FULL TEXT** (author-hosted PDF, 7 pages, read directly).

**Design and sample.** Washington University undergraduates. Two prose passages ("The Sun", "Sea Otters"), 256 and 275 words, 30 idea units each. Free recall, no feedback.
- Experiment 1: n = 120. Study + study vs study + test, within subjects; delay (5 min, 2 days, 1 week) between subjects. 7-minute periods.
- Experiment 2: n = 180, 30 per cell. SSSS vs SSST vs STTT, between subjects; final test at 5 min or 1 week. 5-minute periods.

**Numbers (Results text of the PDF).**

Experiment 1, percent of idea units recalled:

| Final test | Study, Study | Study, Test | d |
|---|---|---|---|
| 5 minutes | 81% | 75% | 0.52 (restudy better) |
| 2 days | 54% | 68% | 0.95 |
| 1 week | 42% | 56% | 0.83 |

Initial test recall was about 70% (20.9 idea units).

Experiment 2:

| Final test | SSSS | SSST | STTT |
|---|---|---|---|
| 5 minutes | 83% | 78% | 71% |
| 1 week | 40% | 56% | 61% |

Proportional forgetting over the week: SSSS 52%, SSST 28%, STTT 14%. Passage readings: SSSS 14.2 times, SSST 10.3, STTT 3.4. Students' rating of "how well will you remember this in a week" (1 to 7): SSSS 4.8, SSST 4.2, STTT 4.0. So the group that read 14 times felt most sure and remembered least.

**Replication.** Meta-analyses below. The 5-minute reversal appears twice inside this paper.

**Longitudinal?** No; 1 week.

**Verdict.** HELD UP.

**Game.** Hard in one sitting, because the effect needs a delay of days; at 5 minutes rereading wins. Honest options: (a) a two-visit game: read two short passages, reread one and free-recall the other, then come back in 2 to 7 days for the final test; (b) a single-visit game that shows the *immediate* result and the *prediction* (students rate how well they will remember), then shows the published 1-week bars. Do not promise a testing advantage inside 5 minutes; the data say the opposite.

### 2.2 Meta-analyses of the testing effect

- **Rowland (2014).** The effect of testing versus restudy on retention: a meta-analytic review. *Psychological Bulletin*, 140(6), 1432–1463. DOI 10.1037/a0037559. PMID 25150680. **ABSTRACT ONLY.** The abstract has no numbers; it says recall tests give larger benefits than recognition tests and supports effortful retrieval. The often-quoted overall g = 0.50 is **SECONDARY** (a web-search summary of a later review that cites Rowland); I did not see it in the paper.
- **Adesope, Trevisan & Sundararajan (2017).** Rethinking the use of tests: a meta-analysis of practice testing. *Review of Educational Research*, 87(3), 659–701. DOI 10.3102/0034654316689306. ERIC EJ1141817. **ABSTRACT ONLY** (ERIC). No numbers in the abstract: practice tests beat restudying and all other comparison conditions; size depends on test features, participants, outcomes. I could not confirm any effect size; one secondary source said g = 0.70, the brief suggested 0.61 and 0.51. Unverified; see section 14.
- **Yang, Luo, Vadillo, Yu & Shanks (2021).** Testing (quizzing) boosts classroom learning: a systematic and meta-analytic review. *Psychological Bulletin*, 147(4), 399–435. DOI 10.1037/bul0000309. PMID 33683913. **ABSTRACT ONLY.** 222 independent studies, 48,478 students, overall g = 0.499. Moderated by the control condition, feedback, number of test repetitions, study duration and others. Supports three accounts: extra exposure, transfer-appropriate processing, motivation.
- **Agarwal, Nunes & Blunt (2021).** Retrieval practice consistently benefits student learning: a systematic review of applied research in schools and classrooms. *Educational Psychology Review*. DOI 10.1007/s10648-021-09595-9. ERIC EJ1319572. **ABSTRACT ONLY** (ERIC). Nearly 2,000 abstracts screened, 50 classroom experiments coded, 49 effect sizes, n = 5,374; 57% of experiments showed medium or large benefits; only 6% were run in non-WEIRD countries.
- **Pan & Rickard (2018).** Transfer of test-enhanced learning: meta-analytic review and synthesis. *Psychological Bulletin*, 144(7), 710–756. DOI 10.1037/bul0000151. PMID 29733621. **ABSTRACT ONLY.** 192 transfer effect sizes, 122 experiments, 67 articles, N = 10,382; overall transfer d = 0.40, 95% CI [0.31, 0.50]. Transfer is strongest across test formats and to application and inference questions; weakest to rearranged stimulus-response items and to problems using worked examples. Depends on response congruency, elaborated retrieval practice and initial test performance. The effect shrinks after publication-bias correction.

**Verdict.** HELD UP. About half a standard deviation in classrooms (Yang). Transfer: HELD UP IN PART.

### 2.3 Classroom, long-run: the middle-school studies

- **Roediger, Agarwal, McDaniel & McDermott (2011).** Test-enhanced learning in the classroom: long-term improvements from quizzing. *Journal of Experimental Psychology: Applied*, 17(4), 382–395. DOI 10.1037/a0026252. PMID 22082095. **ABSTRACT ONLY.** Three experiments, sixth-grade social studies, suburban middle school. Experiments 1 and 2: three low-stakes multiple-choice quizzes. Quizzed items beat non-quizzed items, and (Exp 2) beat items presented twice, on chapter exams and semester exams. Experiment 3: one in-class quiz plus optional online self-quizzing; effect also on a short-answer test. No numbers in the abstract.
- **McDaniel, Agarwal, Huelser, McDermott & Roediger (2011).** Test-enhanced learning in a middle school science classroom: the effects of quiz frequency and placement. *Journal of Educational Psychology*, 103(2), 399–414. ERIC EJ934340. **ABSTRACT ONLY** (ERIC). Eighth-grade science. Low-stakes multiple-choice quizzes with feedback raised unit-exam performance by 13% to 25% relative to no quizzing; a review quiz just before the exam gave the largest gain; benefits persisted on cumulative semester and end-of-year exams.
- **McDaniel, Thomas, Agarwal, McDermott & Roediger (2013).** Quizzing in middle-school science: successful transfer performance on classroom exams. *Applied Cognitive Psychology*, 27, 360–372. DOI 10.1002/acp.2914. **NOT OPENED** (abstract withheld by every index I tried).

**Longitudinal.** Yes: effects measured on end-of-semester and end-of-year exams in real classes.

**Verdict.** HELD UP.

### 2.4 Feedback

- **Butler & Roediger (2008).** Feedback enhances the positive effects and reduces the negative effects of multiple-choice testing. *Memory & Cognition*, 36(3), 604–616. DOI 10.3758/mc.36.3.604. PMID 18491500. **ABSTRACT ONLY.** Feedback, immediate or delayed, increased correct answers and cut intrusions of multiple-choice lures on a delayed recall test, compared with no feedback.
- Donoghue & Hattie 2021 (FULL TEXT): practice testing with feedback consistently beats practice testing alone. Yang 2021 (ABSTRACT): feedback is a moderator.
- Note from Roediger & Karpicke 2006 (FULL TEXT): the effect appears even with no feedback.

**Verdict.** HELD UP: feedback adds to the benefit and corrects errors picked up from wrong options.

### 2.5 Other single studies worth knowing

- **Karpicke & Roediger (2008).** The critical importance of retrieval for learning. *Science*, 319, 966–968. DOI 10.1126/science.1152408. PMID 18276894. **ABSTRACT ONLY**; numbers below are from the summary inside Karpicke, Butler & Roediger 2009 (FULL TEXT), so **SECONDARY** but written by the same authors: Swahili–English pairs; when a word was dropped from testing after one correct recall, 1-week recall was about 35%; with repeated recall, about 80%. All groups predicted about 50%.
- **Karpicke & Blunt (2011).** Retrieval practice produces more learning than elaborative studying with concept mapping. *Science*, 331, 772–775. DOI 10.1126/science.1199327. PMID 21252317. **ABSTRACT ONLY**, no numbers. A published comment by Mintzes et al. (2011, *Science*, 334; DOI 10.1126/science.1203698; ABSTRACT ONLY) disputes the method and conclusion. Status: contested by concept-map researchers; not needed for a game.

### 2.6 Limit: complex materials

- **van Gog & Sweller (2015).** Not new, but nearly forgotten: the testing effect decreases or even disappears as the complexity of learning materials increases. *Educational Psychology Review*, 27, 247–264. DOI 10.1007/s10648-015-9310-x. ERIC EJ1062030. **ABSTRACT ONLY.** Argues the effect shrinks as element interactivity rises and may vanish for very complex material.
- **Karpicke & Aue (2015).** The testing effect is alive and well with complex materials. *Educational Psychology Review*, 27, 317–326. DOI 10.1007/s10648-015-9309-3. ERIC EJ1062040. **ABSTRACT ONLY.** Rejects the claim on four grounds; concedes retrieval practice gives only a small positive effect with worked examples.
- Pan & Rickard 2018 (ABSTRACT): transfer is weakest for worked-example problems.
- Rawson, Dunlosky & Janes 2020 (section 5): only d = 0.28 for maths procedures.

**Verdict.** CONTESTED. What both sides and the later meta-analysis agree on: for problem-solving taught by worked examples, the advantage of retrieval is small. For facts, concepts and text, it is robust.

---

## 3. Distributed practice (spacing)

### 3.1 Cepeda et al. 2006 and 2008

- **Cepeda, Pashler, Vul, Wixted & Rohrer (2006).** Distributed practice in verbal recall tasks: a review and quantitative synthesis. *Psychological Bulletin*, 132(3), 354–380. DOI 10.1037/0033-2909.132.3.354. PMID 16719566. **ABSTRACT ONLY.** 839 assessments of distributed practice in 317 experiments from 184 articles. No effect sizes in the abstract.
- **Cepeda, Vul, Rohrer, Wixted & Pashler (2008).** Spacing effects in learning: a temporal ridgeline of optimal retention. *Psychological Science*, 19(11), 1095–1102. DOI 10.1111/j.1467-9280.2008.02209.x. PMID 19076480. **ABSTRACT ONLY.** More than 1,350 people; gap between study and review up to 3.5 months; final test up to 1 year after review. The best gap was about 20 to 40% of a 1-week test delay and about 5 to 10% of a 1-year test delay. So the best gap gets longer in absolute terms as the test moves further away, but shorter as a share of the delay.

**Verdict.** Spacing effect HELD UP. The "ridgeline" (best gap depends on test delay): HELD UP IN PART; it rests mainly on this one very large study and the 2006 synthesis. I did not find a separate large replication.

### 3.2 Longitudinal evidence: Bahrick

**Bahrick & Phelps (1987).** Retention of Spanish vocabulary over 8 years. *JEP: Learning, Memory, and Cognition*, 13(2), 344–349. **FULL TEXT** (scanned PDF, read directly).
- 35 former students who had learned and relearned 50 English–Spanish word pairs, tested about 8 years later (range 81 to 103 months). Control group of 10.
- Table 2, by primary gap between relearning sessions:

| Gap between sessions | Recall | Recognition of unrecalled words | Failed both |
|---|---|---|---|
| 30 days | 15% | 83% | 14% |
| 1 day | 8% | 80% | 18% |
| 0 (same day) | 6% | 71% | 27% |
| Control (never trained) | 1% | 62% | 37% |

- Authors' own cautions: gaps were changed part-way for most subjects; number of sessions varied (6 to 9); quasi-experimental; overall recall was low (about 10%). Recall with the 30-day gap was 2.5 times recall with no gap.

**Bahrick, Bahrick, Bahrick & Bahrick (1993).** Maintenance of foreign language vocabulary and the spacing effect. *Psychological Science*, 4(5), 316–321. DOI 10.1111/j.1467-9280.1993.tb00571.x. **FULL TEXT** (scanned PDF, read directly).
- 9-year study. 4 subjects, the authors themselves (they knew the memory literature). 300 foreign-word pairs each, 50 per condition. 13 or 26 relearning sessions at gaps of 14, 28 or 56 days. Retention tested 1, 2, 3 and 5 years after training ended.
- Table 4, mean percent recall collapsed over the 5 years:

| Gap | 13 sessions | 26 sessions |
|---|---|---|
| 14 days | 43 | 56 |
| 28 days | 50 | 68 |
| 56 days | 57 | 76 |

- 13 sessions 56 days apart (57%) did as well as 26 sessions 14 days apart (56%). The longer gap made learning slightly slower during training (more words needed re-exposure) and much better afterwards.
- Cautions printed in the paper: four subjects; self-administered; some schedule errors (about 2% of data); some exposure to the language during the years.

**Verdict.** HELD UP as the direction of the effect over years. The exact percentages come from 35 and 4 people; show them as a case study, not as a population estimate.

### 3.3 Classroom spacing

- **Sobel, Cepeda & Kapler (2011).** Spacing effects in real-world classroom vocabulary learning. *Applied Cognitive Psychology*, 25, 763–767. DOI 10.1002/acp.1747. **NOT OPENED** (abstract withheld). SECONDARY (search summary): fifth-graders learned definitions of uncommon English words, with the second tutorial either immediately or 1 week after the first. No numbers confirmed.
- **Kapler, Weston & Wiseheart (2015).** Spacing in a simulated undergraduate classroom: long-term benefits for factual and higher-level learning. *Learning and Instruction*, 36, 38–45. DOI 10.1016/j.learninstruc.2014.11.001. **NOT OPENED** (abstract withheld).
- **Carpenter, Cepeda, Rohrer, Kang & Pashler (2012).** Using spacing to enhance diverse forms of learning. *Educational Psychology Review*, 24, 369–378. ERIC EJ977136. **ABSTRACT ONLY.** Review; spaced study gives better final test performance than massed study, including in educational settings. No numbers.
- Rohrer & Taylor 2007 Experiment 1 (section 4) is a spacing experiment in maths.

### 3.4 Spaced retrieval and expanding vs equal intervals

- **Latimier, Peyre & Ramus (2021).** A meta-analytic review of the benefit of spacing out retrieval practice episodes on retention. *Educational Psychology Review*, 33, 959–987. ERIC EJ1310148. **ABSTRACT ONLY** (ERIC). 29 studies. Spaced vs massed retrieval practice: g = 0.74 (39 effect sizes). Expanding vs uniform schedules: g = 0.034 (54 effect sizes), meaning no real difference. The more tests per item, the more an expanding schedule helped relative to uniform. The authors say the data do not support the belief that intervals must keep growing.
- **Karpicke & Roediger (2007).** Expanding retrieval practice promotes short-term retention, but equally spaced retrieval enhances long-term retention. *JEP: LMC*, 33(4), 704–719. DOI 10.1037/0278-7393.33.4.704. PMID 17576148. **ABSTRACT ONLY.** Three experiments, vocabulary pairs. Expanding was better at 10 minutes; equal spacing was better at 2 days. What mattered was delaying the first test.
- **Kang, Lindsey, Mozer & Pashler (2014).** Retrieval practice over the long term: should spacing be expanding or equal-interval? *Psychonomic Bulletin & Review*, 21(6), 1544–1550. DOI 10.3758/s13423-014-0636-z. PMID 24744260. **ABSTRACT ONLY.** Foreign vocabulary, 4 weeks of training, final test 8 weeks later: expanding and equal gave similar final recall; expanding kept average recall higher during the training period.

**Verdict on expanding intervals.** FAILED as a claim of superiority for final retention. Fair statement: spacing matters a lot; the exact shape of the schedule matters little; expanding keeps you scoring well along the way.

**Game for spacing.** Within one sitting only a small-scale version is possible: learn 20 word pairs, half repeated back-to-back (massed), half repeated with 6 to 10 other items in between (spaced), then a filler task and a test. This shows the within-session spacing effect, which is the same principle but not the days-and-weeks version. Say so on screen. Better: a two-visit game with a 1-week return. The Bahrick tables make a good "published data" panel.

---

## 4. Interleaving

### 4.1 Maths

- **Rohrer & Taylor (2007).** The shuffling of mathematics problems improves learning. *Instructional Science*, 35, 481–498. ERIC EJ786797. **ABSTRACT ONLY** (ERIC). Two experiments, test 1 week later. Experiment 1: spaced practice of one kind of problem beat massed. Experiment 2: mixed practice of several kinds beat blocked. The ERIC description gives no numbers.
- **Rohrer, Dedrick & Stershic (2015).** Interleaved practice improves mathematics learning. *Journal of Educational Psychology*, 107(3), 900–908. ERIC EJ1071568; free copy ED557355. **ABSTRACT ONLY.** 126 seventh-graders, practice over 3 months, unannounced test 1 or 30 days later. Interleaved beat blocked: d = 0.42 at 1 day, d = 0.79 at 30 days.
- **Rohrer, Dedrick, Hartwig & Cheung (2020).** A randomized controlled trial of interleaved mathematics practice. *Journal of Educational Psychology*, 112(1), 40–52. ERIC EJ1237752; free copy ED595322 (https://files.eric.ed.gov/fulltext/ED595322.pdf). **ABSTRACT ONLY** (the 39-page PDF downloaded but could not be read). Preregistered per the brief; the ERIC abstract does not say so and I could not check. 54 seventh-grade classes; practice over 4 months, mostly interleaved or mostly blocked; unannounced test 1 month later: interleaved 61% vs blocked 38%, d = 0.83.

**Longitudinal.** Yes: 3 to 4 months of classroom practice plus a 1-month delay; larger at the longer delay in the 2015 study.

**Verdict.** HELD UP for maths problems where the student must pick the method.

### 4.2 Brunmair & Richter 2019

**Source.** Brunmair & Richter (2019). Similarity matters: a meta-analysis of interleaved learning and its moderators. *Psychological Bulletin*, 145(11), 1029–1052. DOI 10.1037/bul0000209. PMID 31556629. **ABSTRACT ONLY.**

59 studies, 238 effect sizes, 158 samples. Overall g = 0.42.

| Material | g |
|---|---|
| Paintings | 0.67 |
| Mathematical tasks | 0.34 |
| Words | −0.39 (blocking better) |
| Expository texts, tastes | no clear overall effect |

Interleaving helps more when the categories look alike and are hard to tell apart; when the differences between categories are obvious and the similarity inside a category is subtle, blocking can be better. (Paraphrase of the abstract's moderator sentence; check the wording before quoting.)

**Verdict.** HELD UP IN PART. Helps for visual categories and for choosing among maths methods. Does NOT help, and can hurt, for word lists. No clear effect for expository text.

### 4.3 Kornell & Bjork 2008 and the illusion

**Source.** Kornell & Bjork (2008). Learning concepts and categories: is spacing the "enemy of induction"? *Psychological Science*, 19(6), 585–592. DOI 10.1111/j.1467-9280.2008.02127.x. **FULL TEXT** (author-hosted PDF, read directly).

**Design.** UCLA undergraduates studied 6 paintings by each of 12 little-known landscape artists, 3 s each, name shown below. Massed = an artist's six paintings in a row; spaced = interleaved with other artists. Block order MSSMMSSMMSSM. Then new paintings: "who painted this?" (13 buttons, feedback given).

**Numbers (Results text).**

| Experiment | n | Spaced (interleaved) | Massed (blocked) | d |
|---|---|---|---|---|
| 1a, within subjects, first test block | 120 | .61 | .35 | 0.99 |
| 1b, between subjects, first test block | 72 | .59 | .36 | 1.28 |
| 2, recognition "familiar artist?", hit rate | 80 | .77 | .67 | 0.41 |

Judgments, Experiment 1a: 78% did better with spaced, yet 78% said massed was as good as or better. Experiments 1a and 2 together: 85% did at least as well spaced; 83% rated massed as equal or better. In Experiment 2, of 72 who picked a side, 64 picked massed.

The paper also reports a case where massing wins: finding the single word that completes six word frames (e.g. "fire"), n = 20, massed .34 vs spaced .22, d = 0.65.

**Replication.** The authors mention in the Discussion an extra experiment with two paintings per artist that gave the same pattern. The Brunmair & Richter meta-analysis gives g = 0.67 for paintings. A web-search summary mentions a later replication of Experiment 2 with a medium effect; SECONDARY, source not identified.

**Verdict.** HELD UP, both the learning effect for paintings and the wrong belief.

**Game.** Excellent fit, 3 to 5 minutes, within-person, exactly as run: 6 artists blocked, 6 interleaved, test on new paintings, then ask "which helped you more?" before showing the score. Needs royalty-free paintings (the original used landscape artists; any set of visually similar categories works: bird families, rock types, typefaces). A second mini-round with word frames could show the case where blocking wins.

---

## 5. Successive relearning

**Claim.** Recalling each item until you get it right, then doing the same again on later days, raises exam scores and long-term retention more than one-session study or students' normal study.

**Sources.**
- **Rawson, Dunlosky & Sciartelli (2013).** The power of successive relearning: improving performance on course exams and long-term retention. *Educational Psychology Review*, 25, 523–548. ERIC EJ1036741. **ABSTRACT ONLY** (ERIC, no numbers): two experiments in an authentic course; meaningful gains on course exams and long-term retention. **SECONDARY** (search summary of the authors' later writing): exam performance more than 10% (about a letter grade) higher for concepts practised with successive relearning; good retention 24 days after the exam, while concepts studied as usual were poorly retained 3 days after it. Not checked against the paper.
- **Rawson, Vaughn, Walsh & Dunlosky (2018).** Investigating and explaining the effects of successive relearning on long-term retention. *JEP: Applied*, 24(1), 57–71. DOI 10.1037/xap0000146. PMID 29431462. **ABSTRACT ONLY.** Two experiments. Successive relearning vs single-session learning: ds = 1.52 to 4.19. Effects of the gap inside the first session were large before relearning (ds = 1.07 to 1.87) and almost gone after it (ds = −0.20 to 0.38).
- **Janes, Dunlosky, Rawson & Jasnow (2020).** Successive relearning improves performance on a high-stakes exam in a difficult biopsychology course. *Applied Cognitive Psychology*, 34. ERIC EJ1265965. **ABSTRACT ONLY.** Two experiments; exam gain of at least 10%; ds = 0.54 to 1.10.
- **Higham, Zengel, Bartlett & Hadwin (2022).** The benefits of successive relearning on multiple learning outcomes. *Journal of Educational Psychology*, 114(5). ERIC EJ1372739. **ABSTRACT ONLY.** University course; 3 practice sessions per week, 2 days apart, alternating relearn weeks (20 fill-in questions, wrong answers repeated up to twice) and restudy weeks (20 sentences, twice) over the last 10 weeks of the semester. Recall at the end of the semester was better for relearned material; also better metacognition, mastery, attentional control, less anxiety; students liked it. No effect size in the abstract.
- **Boundary: Rawson, Dunlosky & Janes (2020).** All good things must come to an end: a potential boundary condition on the potency of successive relearning. *Educational Psychology Review*, 32. ERIC EJ1263194. **ABSTRACT ONLY.** Three experiments, 431 students, four types of probability problems, final test after 1 week: pooled d = 0.28, 95% CI [0.08, 0.49]. Small for maths procedures.

**Longitudinal.** Yes: semester-long courses; retention about 3 weeks after exams (secondary).

**Replication.** Two labs (Kent State; Southampton), several courses.

**Verdict.** HELD UP IN PART: strong for definitions, facts and fill-in material; small for mathematical procedures.

**Game.** Cannot show the full effect in one sitting because the point is repetition across days. A single sitting can show the first half: "drop a card after one correct recall" vs "keep recalling it until three correct" on 12 word pairs, with a short delayed test; the published contrast (about 35% vs about 80% at one week in Karpicke & Roediger 2008, secondary) goes on the results panel. A daily-return version over three days would be the real thing.

---

## 6. What students actually do, and whether it predicts grades

### 6.1 Karpicke, Butler & Roediger 2009

**Source.** Karpicke, Butler & Roediger (2009). Metacognitive strategies in student learning: do students practise retrieval when they study on their own? *Memory*, 17(4), 471–479. DOI 10.1080/09658210802647009. **FULL TEXT** (author-hosted PDF, read directly).

**Sample.** 177 undergraduates at Washington University in St. Louis (a select group; the paper says mean SAT above 1400). Survey took 5 to 10 minutes.

**Numbers (Table 1): free listing of strategies.**

| Strategy | % who list it | % who rank it #1 |
|---|---|---|
| Rereading notes or textbook | 83.6 | 54.8 |
| Practice problems | 42.9 | 12.4 |
| Flashcards | 40.1 | 6.2 |
| Rewrite notes | 29.9 | 12.4 |
| Study with a group | 26.5 | 0.5 |
| "Memorise" | 18.6 | 5.6 |
| Mnemonics | 13.5 | 2.8 |
| Outlines or review sheets | 12.9 | 3.9 |
| Practise recall (self-testing) | 10.7 | 1.1 |
| Highlight | 6.2 | 1.6 |
| Think of real-life examples | 4.5 | 0.5 |

The text rounds these to 84%, 55%, 11%, 1%.

**Forced choice after reading a chapter once (Tables 2 and 3).**

| Choice | Version 1: recall without restudy (N = 101) | Version 2: recall then restudy (N = 76) |
|---|---|---|
| Restudy | 57.4% | 40.8% |
| Try to recall | 17.8% | 42.1% |
| Something else | 20.7% | 17.1% |

Only 7.9% (version 1) and 2.6% (version 2) chose recall because recalling itself helps memory; the rest of the recall-choosers wanted feedback on what they knew.

The paper itself notes that Kornell & Bjork 2007 found far more students say they quiz themselves (91%) when asked directly, and puts the gap down to question wording. So "only 11% self-test" depends on the open question format.

### 6.2 Other surveys and behaviour studies

- **Kornell & Bjork (2007).** The promise and perils of self-regulated study. *Psychonomic Bulletin & Review*, 14, 219–224. DOI 10.3758/bf03194055. PMID 17694904. **ABSTRACT ONLY** (no numbers). Numbers quoted inside Karpicke et al. 2009 (FULL TEXT, so SECONDARY for this paper): "why do you quiz yourself?" 18% "I learn more that way than through rereading"; 68% "to figure out how well I have learned"; 4% enjoyment; 9% "I usually do not quiz myself".
- **Hartwig & Dunlosky (2012).** Study strategies of college students: are self-testing and scheduling related to achievement? *Psychonomic Bulletin & Review*, 19, 126–134. DOI 10.3758/s13423-011-0181-y. PMID 22083626. **ABSTRACT ONLY.** 324 undergraduates. Self-testing and rereading were both reported as positively associated with GPA (this is how the reader paraphrased the abstract; check the wording). Low performers were more likely to study late at night; all students, low performers most, were driven by impending deadlines; massing went with using fewer strategies.
- **Morehead, Rhodes & DeLozier (2016).** Instructor and student knowledge of study strategies. *Memory*, 24(2), 257–271. DOI 10.1080/09658211.2014.1001992. PMID 25625188. **ABSTRACT ONLY.** Replicates the Kornell & Bjork survey with students and adds instructors, who rated strategies in six scenarios. Students endorsed many non-optimal methods; instructors were only modestly better.
- **Blasiman, Dunlosky & Rawson (2017).** The what, how much, and when of study strategies: comparing intended versus actual study behaviour. *Memory*, 25(6), 784–792. DOI 10.1080/09658211.2016.1221974. PMID 27561889. **ABSTRACT ONLY.** Students reported plans at the start of a semester and behaviour during it. They used fairly ineffective strategies and massed their study in the day or two before exams, although they had intended to start earlier and use a mix. They judged strategy effectiveness fairly accurately. No numbers in the abstract.
- **Rodriguez, Kataoka, Rivas, Kadandale, Nili & Warschauer (2021; online 2018).** Do spacing and self-testing predict learning outcomes? *Active Learning in Higher Education*, 22(1). ERIC EJ1286314. **ABSTRACT ONLY.** In one course, self-reported spacing was NOT related to final grade; self-testing was related to higher grades, also after controlling for demographics and prior achievement. No numbers in the abstract. (The brief lists "Rodriguez et al. 2018/2021"; I treated these as the same paper. If there is a second one, it was not opened.)
- **Rosen, Carrier & Cheever (2013)**: see section 11.

**Cramming.** Evidence that students cram: Blasiman 2017, Hartwig & Dunlosky 2012 (both ABSTRACT ONLY). Evidence that cramming costs retention: the spacing literature in section 3. I did not open a study that measured cramming and later retention in the same real course.

**Verdict.** "Students mostly reread and mass their study": HELD UP across at least four surveys and one semester-long diary study. "Self-testing predicts grades": HELD UP IN PART, correlational, two studies. "Spacing predicts grades": not supported in Rodriguez; self-report of spacing may be too noisy.

**Game.** A 2-minute survey station using Karpicke's two exact questions (free list, then the forced choice), then the class result next to Table 1 above. Within-person: answer first, then see the 2 × 2 of what people choose vs what works.

---

## 7. Metacognitive illusions about studying

### 7.1 Massed feels better (Kornell & Bjork 2008)
See 4.3. FULL TEXT. HELD UP.

### 7.2 Rereading feels better (Roediger & Karpicke 2006)
See 2.1. FULL TEXT. The SSSS group rated future memory 4.8 of 7 and recalled 40% after a week; the STTT group rated 4.0 and recalled 61%.

### 7.3 Foresight bias (Koriat & Bjork 2005)

**Source.** Koriat & Bjork (2005). Illusions of competence in monitoring one's knowledge during study. *JEP: LMC*, 31(2), 187–194. DOI 10.1037/0278-7393.31.2.187. PMID 15755238. **ABSTRACT ONLY**, no numbers.

**Claim.** While you study a word pair, both words are in front of you, so the pair feels easy; at the test only the cue is there. Pairs where the answer points back to the cue more strongly than the cue points to the answer get inflated judgments of learning.

**Replication.** I did not open a replication. Karpicke et al. 2009 (FULL TEXT) cites it as established. Status: plausible and widely cited; replication status NOT CHECKED.

**Game.** Good fit: study 24 word pairs, half forward-associated (cue strongly suggests target) and half backward-associated (target suggests cue, not the reverse), give a 0 to 100 confidence for each, then a cued-recall test. Plot confidence against recall for the two kinds. Needs association norms for the word pairs.

### 7.4 Delayed judgments of learning

- **Nelson & Dunlosky (1991).** When people's judgments of learning (JOLs) are extremely accurate at predicting subsequent recall: the "delayed-JOL effect". *Psychological Science*, 2(4), 267–270. DOI 10.1111/j.1467-9280.1991.tb00147.x. **NOT OPENED** (abstract withheld).
- **Dunlosky & Nelson (1992).** Importance of the kind of cue for judgments of learning (JOL) and the delayed-JOL effect. *Memory & Cognition*, 20, 374–380. DOI 10.3758/bf03210921. PMID 1495399. **ABSTRACT ONLY.** Delayed judgments predicted recall better than immediate ones, but only when the prompt was the cue alone; with the cue and answer both shown, the effect was weak or absent. All 45 subjects showed the effect with the cue-alone prompt.
- **Rhodes & Tauber (2011).** The influence of delaying judgments of learning on metacognitive accuracy: a meta-analytic review. *Psychological Bulletin*, 137(1), 131–148. DOI 10.1037/a0021705. PMID 21219059. **ABSTRACT ONLY.** Accuracy: 4,554 participants, 112 effect sizes, g = 0.93 in favour of delayed judgments. Memory itself: 3,807 participants, 98 effect sizes, g = 0.08 (small but reliable).

**Verdict.** HELD UP. One of the best-replicated findings in this file.

**Game.** Very good fit, about 4 minutes, within-person: 30 word pairs; for half, rate "will I recall this?" straight after seeing the pair; for the other half, rate after at least 10 other items, seeing only the cue. Then test all. Show the gamma or simply the hit rate for "sure" vs "unsure" items in each condition. Lesson for students: check your knowledge after a gap, with the answer covered.

### 7.5 Feeling of learning vs actual learning (Deslauriers et al. 2019)

**Source.** Deslauriers, McCarty, Miller, Callaghan & Kestin (2019). Measuring actual learning versus feeling of learning in response to being actively engaged in the classroom. *PNAS*, 116(39), 19251–19257. DOI 10.1073/pnas.1821936116. PMCID PMC6765278. **MAIN TEXT, NO FIGURES** (PMC page through the reader; the raw means sit in Figs. 1–2 and were not visible; supplement not opened).

**Design.** Harvard introductory calculus-based mechanics, two courses (fall, 92 enrolled; spring, 65 enrolled); 149 students took part. Randomised crossover in week 12: each student had one active class and one passive lecture, on statics and on fluids, with the same slides and handouts. After each class: a feeling-of-learning survey and a 12-question multiple-choice test.

**Numbers (Table 3 as reported by the reader).** Test of learning: active higher by 0.46 SD (P < 0.001). Feeling of learning: active lower by 0.56 SD (P < 0.001). Same result in both courses and both topics. Perceived instructor fluency predicted feeling of learning. Interviews (n = 17): 15 found the active class disjointed. A 20-minute explanation at the start of a later course: over 65% said their feelings about active learning improved; no control group.

**Replication.** Internal (two courses). I did not open an independent replication. Short exposure (one class each); elite university.

**Verdict.** HELD UP IN PART: one well-controlled study, repeated once by the same team.

**Game.** Not directly (it is a classroom manipulation). The same illusion is shown faster by 7.1, 7.2 and 7.6.

### 7.6 Fluent-lecturer illusion

- **Carpenter, Wilford, Kornell & Mullaney (2013).** Appearances can be deceiving: instructor fluency increases perceptions of learning without increasing actual learning. *Psychonomic Bulletin & Review*, 20, 1350–1356. DOI 10.3758/s13423-013-0442-z. PMID 23645413. **ABSTRACT ONLY.** Two short videos of the same content, fluent vs disfluent delivery. Fluent delivery raised predicted recall and instructor ratings; actual learning did not differ significantly.
- **Toftness, Carpenter, Geller, Lauber, Johnson & Armstrong (2018).** Instructor fluency leads to higher confidence in learning, but not better learning. *Metacognition and Learning*, 13. ERIC EJ1172606. **ABSTRACT ONLY.** 31-minute lecture video; Experiment 1 immediate test, Experiment 2 test after 1 day. Fluent lecturer: higher ratings and higher estimates of learning; test scores no different, at either delay.

**Verdict.** HELD UP (original plus a longer-lecture, delayed-test replication from an overlapping team).

**Game.** Possible: two 60-second recorded explanations of equally hard facts, one read smoothly with eye contact, one halting from notes; predict your score; take a quiz. Needs recorded video and counterbalancing of which topic gets which delivery. Medium effort.

### 7.7 Overconfidence of low performers (Kruger–Dunning in exam prediction)

- **Hacker, Bol, Horgan & Rakow (2000).** Test prediction and performance in a classroom context. *Journal of Educational Psychology*, 92(1), 160–170. ERIC EJ619366. **ABSTRACT ONLY.** N = 96 undergraduates across the exams of one course. High performers predicted accurately and improved over exams; low performers showed moderate prediction accuracy but good postdiction; the lowest performers were grossly overconfident in both.
- **Serra & DeMarree (2016).** Unskilled and unaware in the classroom: college students' desired grades predict their biased grade predictions. *Memory & Cognition*, 44. DOI 10.3758/s13421-016-0624-9. PMID 27270923. **ABSTRACT ONLY.** Three studies: students' predictions were pulled towards the grade they wanted.
- **Hartwig & Dunlosky (2014).** The contribution of judgment scale to the unskilled-and-unaware phenomenon. *Memory & Cognition*, 42. DOI 10.3758/s13421-013-0351-4. PMID 23846414. **ABSTRACT ONLY.** Four studies: judgments on a percentile-rank scale were much less accurate than judgments of absolute score; low performers can be accurate about their raw score while wrong about their rank.
- **Gignac & Zajenkowski (2020).** The Dunning-Kruger effect is (mostly) a statistical artefact. *Intelligence*, 80, 101449. DOI 10.1016/j.intell.2020.101449. **ABSTRACT ONLY** (Semantic Scholar). N = 929 community adults; self-assessed vs measured intelligence (Raven's Advanced). The usual quartile plot is confounded by the better-than-average effect and regression to the mean; with a heteroscedasticity test and quadratic regression they found a roughly linear relation and no evidence for the effect.
- **Nuhfer, Cogan, Fleisher, Gaze & Wirth (2016).** Random number simulations reveal how random noise affects the measurements and graphical portrayals of self-assessed competency. *Numeracy*, 9(1), art. 4. **SECONDARY** (search summary): random data reproduce the classic quartile graph.
- **Jansen, Rafferty & Griffiths (2021).** A rational model of the Dunning–Kruger effect supports insensitivity to evidence in low performers. *Nature Human Behaviour*, 5. DOI 10.1038/s41562-021-01057-0. PMID 33633375. **ABSTRACT ONLY.** Two studies of about 4,000 people each (grammar, logical reasoning): after modelling the statistical part, low performers still seem less able to tell whether they are right.

**Verdict.** CONTESTED. The raw pattern (low scorers over-predict, high scorers slightly under-predict) is easy to reproduce. How much of it is real poor insight and how much is regression to the mean plus everyone thinking they are above average is disputed; both sides have data.

**Game.** Easy: before a 10-question quiz, predict your score and your rank; after it, postdict. Show the class plot and, next to it, the same plot made from random numbers (Nuhfer's point). This teaches the finding and the critique together, which is the honest version.

---

## 8. Deliberate practice

**Sources.**
- **Ericsson, Krampe & Tesch-Römer (1993).** The role of deliberate practice in the acquisition of expert performance. *Psychological Review*, 100(3), 363–406. DOI 10.1037/0033-295X.100.3.363. **NOT OPENED** (abstract withheld).
- **Macnamara, Hambrick & Oswald (2014).** Deliberate practice and performance in music, games, sports, education, and professions: a meta-analysis. *Psychological Science*, 25(8), 1608–1618. DOI 10.1177/0956797614535810. PMID 24986855. **ABSTRACT ONLY.** Variance in performance explained by deliberate practice: games 26%, music 21%, sports 18%, education 4%, professions less than 1%. A corrigendum exists (2018, *Psychological Science*, 29(7), 1202–1204, DOI 10.1177/0956797618769891; record seen, content NOT OPENED), so the corrected figures may differ slightly.
- **Macnamara & Maitra (2019).** The role of deliberate practice in expert performance: revisiting Ericsson, Krampe & Tesch-Römer (1993). *Royal Society Open Science*, 6, 190327. DOI 10.1098/rsos.190327. PMCID PMC6731745. **ABSTRACT ONLY.** A replication of the violinist study with three stated departures from the original method. It did not reproduce the core result that accumulated practice hours separated each skill level; the effect was "substantial, but considerably smaller" than the original; teacher-designed practice was rated less relevant to improvement than practice alone and did not explain more variance. **SECONDARY** (press coverage, phys.org, via search): the best and the good violinists both averaged about 11,000 hours by age 20. The figures 26% vs 48% of variance in the brief: NOT CONFIRMED on any page I opened.
- **Plant, Ericsson, Hill & Asberg (2005)**: see section 9.

**What survived.** Practice matters, clearly, in music, games and sport (about a fifth to a quarter of the differences between people). It does not explain most of the differences, it does not cleanly separate the best from the good, and in education measured "deliberate practice" (mostly study time) explains about 4%. "10,000 hours makes an expert" is a popularisation, not a finding: FAILED as stated.

**Longitudinal?** No. Practice hours are recalled in retrospect.

**Verdict.** Original strong claim FAILED; weaker claim HELD UP.

**Game.** Not a 5-minute paradigm. A data station could work: guess the percent of variance for each domain, then see the five bars.

---

## 9. Study time, attendance, prior grades and other predictors

- **Credé & Kuncel (2008).** Study habits, skills, and attitudes: the third pillar supporting collegiate academic performance. *Perspectives on Psychological Science*, 3(6), 425–453. DOI 10.1111/j.1745-6924.2008.00089.x. PMID 26158971. **ABSTRACT ONLY.** N = 72,431, k = 344. Study habit, skill and attitude inventories predict college performance about as well as the two usual predictors (test scores, prior grades) and add to them; weakly related to personality. Study motivation and study skills were the strongest; academic-specific anxiety was a negative predictor; depth-of-processing scales predicted worst. No coefficients in the abstract.
- **Credé, Roch & Kieszczynka (2010).** Class attendance in college: a meta-analytic review. *Review of Educational Research*, 80(2), 272–295. DOI 10.3102/0034654310362998. ERIC EJ889127. **ABSTRACT ONLY.** Attendance with class grades: k = 69, N = 21,195, ρ = .44. With GPA: k = 33, N = 9,243, ρ = .41. Attendance predicted grades better than any other known predictor, including admission test scores, high-school GPA, study habits and study skills; it was only weakly related to conscientiousness and motivation. Mandatory attendance policies: k = 3, N = 1,421, d = 0.21 on average grades.
- **Plant, Ericsson, Hill & Asberg (2005).** Why study time does not predict grade point average across college students. *Contemporary Educational Psychology*, 30, 96–116. DOI 10.1016/j.cedpsych.2004.06.001. ERIC EJ731976. **ABSTRACT ONLY** (one-line ERIC description): amount of study predicted cumulative GPA only once the quality of study and previously attained performance were taken into account. No numbers seen. SECONDARY (a 2015 conference paper citing Credé & Kuncel): mean correlation of study time with first-year GPA about r = .19; not checked.
- **Richardson, Abraham & Bond (2012).** Psychological correlates of university students' academic performance: a systematic review and meta-analysis. *Psychological Bulletin*, 138(2), 353–387. DOI 10.1037/a0026838. PMID 22352812. **ABSTRACT ONLY.** 13 years of research (1997–2010), 7,167 articles found, 241 data sets, 50 correlates, 1,105 independent correlations; 41 of 50 measures correlated significantly with GPA. Demographic and psychosocial contextual factors: small. Medium: high-school GPA, SAT, ACT, A-level points, and three non-intellective constructs: academic self-efficacy, grade goal, effort regulation. Large: performance self-efficacy (the strongest). The r values in the brief (.32, .59) were NOT seen on any page I opened.

**Longitudinal?** These are correlations, mostly within a term or a degree. None is an experiment. Attendance and effort regulation may partly reflect the kind of student who attends.

**Verdict.** Attendance HELD UP as the strongest single behavioural correlate. Raw study hours: WEAK. Effort regulation and self-efficacy: HELD UP as correlates.

**Game.** No clean paradigm. A "guess the correlation" slider station (hours studied vs attendance vs prior grades) is possible, but use only the numbers above that were seen.

---

## 10. Sleep and studying

### 10.1 Sleep after learning helps memory

- **Berres & Erdfelder (2021).** The sleep benefit in episodic memory: an integrative review and a meta-analysis. *Psychological Bulletin*, 147(12), 1309–1353. DOI 10.1037/bul0000350. PMID 35404637. **ABSTRACT ONLY.** 823 effect sizes, 271 independent samples, 177 articles (1967–2019). Sleep vs wake after learning: g = 0.44; after correcting for selective reporting, g = 0.28. Larger with repeated study and in free recall (two of four moderator findings listed).
- **Cordi & Rasch (2021).** How robust are sleep-mediated memory benefits? *Current Opinion in Neurobiology*, 67, 1–7. DOI 10.1016/j.conb.2020.06.002. PMID 32711356. **ABSTRACT ONLY**, no numbers. Several key findings in the sleep-and-memory field failed to replicate or hold only under narrow conditions; effects may be smaller, more task-specific and less robust than assumed.

**Verdict.** HELD UP IN PART: real, but about a third smaller after bias correction, and not uniform across tasks.

### 10.2 Sleep loss

- **Newbury, Crowley, Rastle & Tamminen (2021).** Sleep deprivation and memory: meta-analytic reviews of studies on sleep deprivation before and after learning. *Psychological Bulletin*, 147(11), 1215–1240. DOI 10.1037/bul0000348. PMCID PMC8893218. **ABSTRACT ONLY.** A full night without sleep after learning: g = 0.277, 95% CI [0.177, 0.377]. A full night without sleep before learning: g = 0.621, 95% CI [0.473, 0.769]. The authors note publication bias and low power.
- **Pilcher & Walters (1997).** How sleep deprivation affects psychological variables related to college students' cognitive performance. *Journal of American College Health*, 46(3), 121–126. DOI 10.1080/07448489709595597. PMID 9394089. **ABSTRACT ONLY.** 44 students, 24 hours awake vs about 8 hours of sleep. The sleep-deprived did worse on the cognitive task but rated their concentration, effort and estimated performance HIGHER than the rested group. One small study; I did not find a replication.
- **Thacher (2008).** University students and the "all nighter". *Behavioral Sleep Medicine*, 6(1), 16–31. DOI 10.1080/15402000701796114. PMID 18412035. **ABSTRACT ONLY.** 120 students; 60% had pulled at least one all-nighter since starting college; doing so went with later bedtimes, evening preference and lower GPA. Correlational.

**Verdict.** "Losing a night's sleep before learning harms it": HELD UP (meta-analysis). "All-nighter students don't notice the damage": one small study, NOT REPLICATED that I saw. "All-nighters go with lower GPA": correlational.

### 10.3 Sleep across a term and grades

- **Okano, Kaczmarzyk, Dave, Gabrieli & Grossman (2019).** Sleep quality, duration, and consistency are associated with better academic performance in college students. *npj Science of Learning*, 4, 16. DOI 10.1038/s41539-019-0055-z. PMCID PMC6773696. **ABSTRACT ONLY.** 100 students in an MIT introductory chemistry class given activity trackers for the semester; 88 finished. Longer, better and more consistent sleep went with better grades. Sleep on the single night before a test was NOT related to test performance; sleep over the month and week before was. Sleep measures accounted for nearly 25% of the variance in performance. Correlational. No r values seen.
- **Phillips et al. (2017).** Irregular sleep/wake patterns are associated with poorer academic performance and delayed circadian and sleep/wake timing. *Scientific Reports*, 7, 3216. DOI 10.1038/s41598-017-03171-4. PMCID PMC5468315. **ABSTRACT ONLY.** 61 undergraduates, 30 days of sleep diaries. Sleep regularity correlated with academic performance, r = 0.37, p < 0.004. Correlational.
- **Scullin (2019).** The eight hour sleep challenge during final exams week. *Teaching of Psychology*, 46(1), 55–63. ERIC EJ1200101. **ABSTRACT ONLY.** Two courses, N = 34 enrolled; 24 opted in to sleep 8 hours a night for extra credit; they averaged 8.5 hours; 17 succeeded. Short-sleep nights (6.9 h or less): 11% during finals week vs 51% at early-semester baseline and 65% in the comparison group. Those who slept at least 8 hours did better on the final than those who did not, controlling for pre-final grades. Small, self-selected; not an RCT.

**Verdict.** HELD UP IN PART. Two independent tracker or diary studies agree that regular sleep over weeks goes with grades; both are small and correlational. The "night before does not matter, the month before does" result is from one class of 88.

### 10.4 Claims that failed or shrank

- **Sleep "enhances" motor skills overnight.** Pan & Rickard (2015). Sleep and motor learning: is there room for consolidation? *Psychological Bulletin*, 141(4), 812–834. DOI 10.1037/bul0000009. PMID 25822130. **ABSTRACT ONLY.** 34 articles, 88 groups, 1,296 subjects. Once four confounds (and elderly status) were controlled, no evidence that sleep enhances motor learning; stabilisation could not be ruled in or out. Reply to critics: Rickard & Pan (2017), *Psychological Bulletin*, 143, DOI 10.1037/bul0000094, PMID 28301203, **ABSTRACT ONLY**: meta-regression shows no behavioural evidence for a sleep-specific mechanism. Verdict: FAILED / CONTESTED.
- **Targeted memory reactivation (replaying cues during sleep).** Hu, Cheng, Chiu & Paller (2020). Promoting memory consolidation during sleep: a meta-analysis of targeted memory reactivation. *Psychological Bulletin*, 146(3), 218–244. DOI 10.1037/bul0000223. PMCID PMC7144680. **ABSTRACT ONLY.** 91 experiments, 212 effect sizes, N = 2,004: overall g = 0.29, 95% CI [0.21, 0.38]; works in NREM stage 2 (g = 0.32) and slow-wave sleep (g = 0.27), not in REM or wake. So the meta-analysis says small and real; Cordi & Rasch 2021 say some individual TMR findings did not replicate. I did not open the individual failed replications. Verdict: HELD UP IN PART, small; not something a student can use.

**Game.** No sleep manipulation in a browser. A prediction station is possible: "Which mattered for the chemistry grade: sleep the night before the test, or sleep over the month before?" then show Okano's answer. A second visit next morning could show overnight retention, but without a wake control it proves nothing.

---

## 11. Phones and multitasking while studying

### 11.1 How long students stay on task

**Rosen, Carrier & Cheever (2013).** Facebook and texting made me do it: media-induced task-switching while studying. *Computers in Human Behavior*, 29(3), 948–958. DOI 10.1016/j.chb.2012.12.001. **SECONDARY** (search-result summary of the abstract; publisher page not opened). 263 middle-school, high-school and university students observed studying at home for 15 minutes, minute by minute; they averaged less than six minutes on task before switching, most often because of technology; those who went on Facebook had lower GPAs; those who used study strategies stayed on task longer. Observational, one study; I did not find a replication.

**Verdict.** NOT REPLICATED that I saw. Use as an illustration, not a law.

### 11.2 Texting during a lecture

- **Kuznekoff & Titsworth (2013).** The impact of mobile phone usage on student learning. *Communication Education*, 62(3), 233–252. DOI 10.1080/03634523.2013.767917. **NOT OPENED** (abstract withheld). The figures in the brief (62% more notes, a grade and a half) were NOT confirmed.
- **Kuznekoff, Munz & Titsworth (2015).** Mobile phones in the classroom: examining the effects of texting, Twitter, and message content on student learning. *Communication Education*, 64(3), 344–365. ERIC EJ1072883. **ABSTRACT ONLY.** A replication and extension with 8 experimental groups plus a control. Students who did not use the phone, or who sent messages about the lecture, earned a 10–17% higher letter grade, scored 70% higher on recall and 50% higher on note-taking than students who tweeted or answered messages unrelated to the lecture. Lecture-related messaging did not hurt significantly.

**Verdict.** HELD UP (original plus the authors' own replication). The harm comes from off-topic messaging.

### 11.3 Phone use and grades (meta-analyses)

- **Kates, Wu & Coryn (2018).** The effects of mobile phone use on academic performance: a meta-analysis. *Computers & Education*, 127, 107–112. **SECONDARY** (search summary of later papers): small negative relation, r = −0.12; a 2024 meta-analysis criticised it for resting on few effect sizes (k = 7 for one subgroup). The DOI I tried returned a different article, so this paper is effectively NOT OPENED.
- **Sunday, Adesope & Maarhuis (2021).** The effects of smartphone addiction on learning: a meta-analysis. *Computers in Human Behavior Reports*, 4, 100114. **SECONDARY** (search summary and the authors' university repository listing): 44 studies (45 effects), r = −0.12; a thesis version reports 95% CI −0.169 to −0.076.

**Verdict.** HELD UP IN PART: a small negative correlation, about −0.1, reported by two syntheses that I saw only second-hand. Correlational.

### 11.4 "Brain drain": the phone that is merely present

- **Ward, Duke, Gneezy & Bos (2017).** Brain drain: the mere presence of one's own smartphone reduces available cognitive capacity. *Journal of the Association for Consumer Research*, 2(2), 140–154. DOI 10.1086/691462. **SECONDARY** (search summary; abstract withheld by the index). Two experiments, nearly 800 smartphone users; phone on the desk vs in pocket or bag vs in another room; lower working-memory and fluid-intelligence scores when the phone was nearer; stronger for people more dependent on their phones.
- **Ruiz Pardo & Minda (2022).** Reexamining the "brain drain" effect: a replication of Ward et al. (2017). *Acta Psychologica*, 230, 103717. DOI 10.1016/j.actpsy.2022.103717. PMID 36007374. **ABSTRACT ONLY.** Preregistered direct replication, six conditions (three locations × power on or off): no difference on the OSpan or go/no-go tasks. Did not replicate.
- **Parry (2023).** Does the mere presence of a smartphone impact cognitive performance? A meta-analysis of the "brain drain effect". *Media Psychology*. **ABSTRACT ONLY** (PsyArXiv preprint record, DOI 10.31234/osf.io/tnyda; journal version not opened). 56 studies, n = 7,093, six meta-analyses: only working-memory capacity showed a significant negative pooled effect; the other five cognitive functions were null. Smaller than theorised; low power and method concerns.
- **Böttger, Poschik & Zierer (2023).** Does the brain drain effect really exist? A meta-analysis. *Behavioral Sciences*, 13(9), 751. DOI 10.3390/bs13090751. PMCID PMC10525686. **MAIN TEXT, NO FIGURES** (MDPI page through the reader). 22 studies, 43 effects. Overall g = −0.14, 95% CI [−0.24, −0.03]; I² = 61.84%. Memory g = −0.23 [−0.36, −0.10]; attention g = −0.07 [−0.21, 0.06], not significant; general cognitive performance g = 0.10 [−0.52, 0.72], not significant. By region: Asia −0.39, Europe −0.20 (n.s.), North America −0.03 (n.s.). Publication bias checked only by eye on a funnel plot. Note that this paper pools "use and presence".

**Verdict.** FAILED as a direct replication; at best a small effect on working memory. CONTESTED overall. Do not teach it as fact. It makes a good "claim that did not hold up" exhibit.

**Game.** (a) Dual-task, within-person, 3 minutes: read a short passage and answer questions while pop-up messages demand a reply, vs the same with no pop-ups. Shows the real cost of off-task messaging (11.2). (b) For brain drain, a prediction-then-reveal card: "Will a silent phone on the desk lower your score?" then the replication result.

---

## 12. Check, and probably exclude or show as failed or contested

### 12.1 Learning styles
- **Pashler, McDaniel, Rohrer & Bjork (2008).** Learning styles: concepts and evidence. *Psychological Science in the Public Interest*, 9(3), 105–119. DOI 10.1111/j.1539-6053.2009.01038.x. PMID 26162104. **ABSTRACT ONLY.** To validate style-matched teaching you need a crossover interaction: style A learners do best with method A, style B learners with method B. Almost no studies used that design; of those that did, several contradicted the matching idea. No adequate evidence base to justify using learning-style assessments in education.
- **Nancekivell, Shah & Gelman (2020).** Maybe they're born with it, or maybe it's experience: toward a deeper understanding of the learning style myth. *Journal of Educational Psychology*, 112(2). ERIC EJ1241016. **ABSTRACT ONLY.** Two experiments on what people believe: belief is common; believers split into an "essentialist" group (styles are inborn and fixed) and a non-essentialist group; educators did not differ from others, though those teaching younger children were more essentialist. The percentage believing was not in the abstract.

**Verdict.** FAILED (the matching hypothesis has no adequate support). **Game.** Possible and instructive: a 6-item "what is your style?" quiz, then learn 12 items as pictures and 12 as words, test both; nearly everyone does better with pictures whatever their stated style. This is the game's own demonstration, not a replication of a named study; label it so.

### 12.2 Growth-mindset interventions
- **Sisk, Burgoyne, Sun, Butler & Macnamara (2018).** To what extent and under which circumstances are growth mind-sets important to academic achievement? Two meta-analyses. *Psychological Science*, 29(4), 549–571. DOI 10.1177/0956797617739704. PMID 29505339. **ABSTRACT ONLY.** Meta-analysis 1 (mindset–achievement relation): k = 273, N = 365,915. Meta-analysis 2 (interventions): k = 43, N = 57,155. Overall effects weak in both; some support for benefit to low-SES or academically at-risk students. Effect sizes not in the abstract as read.
- **Macnamara & Burgoyne (2023).** Do growth mindset interventions impact students' academic achievement? A systematic review and meta-analysis with recommendations for best practices. *Psychological Bulletin*, 149(3–4), 133–173. DOI 10.1037/bul0000352. PMID 36326645. **ABSTRACT ONLY.** 63 studies, N = 97,672: d = 0.05, 95% CI [0.02, 0.09], not significant after correcting for publication bias. In the 13 studies (N = 18,355) that showed the intervention changed mindsets: d = 0.04 [−0.01, 0.10]. In the 6 highest-quality studies (N = 13,571): d = 0.02 [−0.06, 0.10].
- **Burnette et al. (2023).** A systematic review and meta-analysis of growth mindset interventions: for whom, how, and why might such interventions work? *Psychological Bulletin*, 149. DOI 10.1037/bul0000368. PMID 36227318. **ABSTRACT ONLY.** 53 independent samples. Academic achievement in targeted, high-fidelity subsamples: d = 0.14, 95% CI [0.06, 0.22], prediction interval −0.08 to 0.35.
- **Yeager et al. (2019).** A national experiment reveals where a growth mindset improves achievement. *Nature*, 573, 364–369. DOI 10.1038/s41586-019-1466-y. PMCID PMC6786290. **ABSTRACT ONLY.** Online intervention of under one hour, nationally representative sample of US secondary schools: improved grades among lower-achieving students and raised enrolment in advanced maths; effects held where peer norms matched the message. **SECONDARY** (Education Week report via search): about 12,500 ninth-graders; about 0.10 grade points on a 4-point scale. The exact sample, school count and effect sizes in the brief were not seen in the paper.

**Longitudinal.** Yeager: grades over the ninth-grade year, course choice in tenth.

**Verdict.** CONTESTED. Both camps agree the average effect is very small (d between 0.02 and 0.14). They disagree on whether the small effect for lower-achieving students in supportive schools is real and worth it. Exclude as a study technique; if shown, show as contested with both numbers.

### 12.3 Grit
**Credé, Tynan & Harms (2017).** Much ado about grit: a meta-analytic synthesis of the grit literature. *Journal of Personality and Social Psychology*, 113(3), 492–511. DOI 10.1037/pspp0000102. PMID 27845531. **ABSTRACT ONLY.** 584 effect sizes, 88 samples, 66,807 people. The two-facet higher-order structure was not confirmed; grit is only moderately related to performance and retention and very strongly related to conscientiousness; the perseverance facet predicts better than the consistency facet; interventions likely to have weak effects. Coefficients not in the abstract as read.
**Verdict.** CONTESTED (largely a relabelling of conscientiousness). Exclude.

### 12.4 Ego depletion
- **Hagger et al. (2016).** A multilab preregistered replication of the ego-depletion effect. *Perspectives on Psychological Science*, 11(4), 546–573. DOI 10.1177/1745691616652873. PMID 27474142. **ABSTRACT ONLY.** 23 labs, N = 2,141: d = 0.04, 95% CI [−0.07, 0.15].
- **Vohs et al. (2021).** A multisite preregistered paradigmatic test of the ego-depletion effect. *Psychological Science*, 32(10), 1566–1581. DOI 10.1177/0956797621989733. PMID 34520296. **ABSTRACT ONLY.** 36 labs, N = 3,531: d = 0.06, not significant; data about 4 times more likely under the null; exploratory full-sample d = 0.08.

**Verdict.** FAILED. Good "failed" exhibit: students do a hard attention task then a persistence task and see that the famous effect is about zero in 59 labs.

### 12.5 Learning pyramid ("we remember 10% of what we read … 90% of what we teach")
- **Letrud (2012).** A rebuttal of NTL Institute's learning pyramid. *Education*, 133(1), 117–124. ERIC EJ996977. **ABSTRACT ONLY.** Criticises it on historical and methodological grounds; asks NTL to retract.
- **Letrud & Hernes (2018).** Excavating the origins of the learning pyramid myths. *Cogent Education*, 5(1). ERIC EJ1205960. **ABSTRACT ONLY.** Versions have circulated for more than 160 years; they did not come from empirical research and do not fit what cognitive psychology knows about memory.

**Verdict.** NO EXPERIMENTS. Exclude, or show as a myth.

### 12.6 Mozart effect and music while studying
- **Pietschnig, Voracek & Formann (2010).** Mozart effect–Shmozart effect: a meta-analysis. *Intelligence*, 38(3), 314–323. DOI 10.1016/j.intell.2010.03.001. **SECONDARY** (University of Vienna press material via search): 39 studies, about 3,100 people; no specific enhancement from Mozart; studies from the original authors' labs showed effects more than three times larger than others. No effect size confirmed.
- **Vasilev, Kirkby & Angele (2018).** Auditory distraction during reading: a Bayesian meta-analysis of a continuing controversy. *Perspectives on Psychological Science*, 13(5), 567–597. DOI 10.1177/1745691617747398. PMCID PMC6139986. **ABSTRACT ONLY.** 65 studies. Background noise, speech and music each have a small but reliable harmful effect on reading; intelligible speech and music with lyrics are worst; instrumental music and unintelligible speech are milder. No effect sizes in the abstract as read.

**Verdict.** Mozart effect FAILED (secondary source only). Music with lyrics while reading: small reliable harm, HELD UP by meta-analysis.
**Game.** Good fit: read two matched passages, one in silence and one with speech or lyrics playing, answer comprehension questions. Within-person, 4 minutes. Expect a small effect; with one student the difference may not show, so display the class average.

### 12.7 Brain training
**Simons, Boot, Charness, Gathercole, Chabris, Hambrick & Stine-Morrow (2016).** Do "brain-training" programs work? *Psychological Science in the Public Interest*, 17(3), 103–186. DOI 10.1177/1529100616661983. PMID 27697851. **ABSTRACT ONLY.** Extensive evidence that training improves the trained tasks; less for closely related tasks; little for distantly related tasks or everyday cognition. Many studies had design flaws; none met all best-practice standards.
**Verdict.** Far transfer FAILED. Exclude, or show as failed.

### 12.8 "10,000 hours"
See section 8. FAILED as stated.

### 12.9 Implementation intentions and mental contrasting (MCII / WOOP) for study
- **Gollwitzer & Sheeran (2006).** Implementation intentions and goal achievement: a meta-analysis of effects and processes. *Advances in Experimental Social Psychology*, 38, 69–119. DOI 10.1016/S0065-2601(06)38002-1. **SECONDARY** (search-result summary of the abstract): 94 independent tests, d = .65 on goal attainment. All goals, not study goals.
- **Duckworth, Grant, Loew, Oettingen & Gollwitzer (2011).** Self-regulation strategies improve self-discipline in adolescents: benefits of mental contrasting and implementation intentions. *Educational Psychology*, 31(1), 17–26. ERIC EJ911106. **ABSTRACT ONLY.** 66 second-year high-school students; a 30-minute writing exercise; the MCII group completed more than 60% more practice questions for a high-stakes exam than the placebo group. Small single study.
- **Wang, Wang & Gai (2021).** A meta-analysis of the effects of mental contrasting with implementation intentions on goal attainment. *Frontiers in Psychology*, 12, 565202. DOI 10.3389/fpsyg.2021.565202. PMID 34054628. **ABSTRACT ONLY.** 21 studies, 24 effect sizes, 15,907 participants: g = 0.336; larger with face-to-face delivery (0.465) than document-based (0.277); publication bias may mean the true effect is smaller.
- **Kizilcec et al. (2020).** Scaling up behavioral science interventions in online education. *PNAS*, 117(26), 14900–14905. DOI 10.1073/pnas.1921417117. PMCID PMC7334459. **ABSTRACT ONLY.** Preregistered-scale test over 2.5 years, about a quarter of a million students, 247 online courses from Harvard, MIT and Stanford. Plan-making and other self-regulation interventions raised engagement in the first weeks but not final completion. Average effects were about an order of magnitude smaller than earlier studies had suggested.
- Recent mixed single studies seen in the same search (ABSTRACT ONLY): an online MCII for physical activity with null results in two RCTs (Kędra & Łaguna 2026); a small study where MCII reduced academic procrastination measures (Zhou et al. 2026, N = 81).

**Longitudinal.** Kizilcec: 2.5 years across courses.

**Verdict.** HELD UP IN PART in small supervised studies; the effect on real study outcomes at scale is close to zero. Replication status in education: weak. If used, present "if X happens, I will do Y" plans as a reasonable habit with a modest, unproven benefit for grades.

### 12.10 Testing effect on transfer
See 2.2 (Pan & Rickard 2018). HELD UP IN PART.

### 12.11 Exercise breaks
**NO SOURCES OPENED.** My one search for a meta-analysis of physical-activity breaks and learning returned nothing relevant. I make no claim. This item is still open.

### 12.12 Pomodoro
**Biwer, Wiradhany, oude Egbrink & de Bruin (2023).** Understanding effort regulation: comparing "Pomodoro" breaks and self-regulated breaks. *British Journal of Educational Psychology*, 93(S2), 353–367. DOI 10.1111/bjep.12593. PMID 36859717. **ABSTRACT ONLY.** 87 students over one real study session: self-regulated breaks (n = 35), 24 min work + 6 min break (n = 25), 12 min work + 3 min break (n = 27). Self-regulated students took longer study blocks and longer breaks and reported more fatigue and distraction and less concentration and motivation. Mental effort and task completion did not differ. No learning outcome measured.
**Verdict.** NO REPLICATED EVIDENCE. One small study on mood and time use; nothing on learning. Do not present Pomodoro as research-backed for learning; "fixed short breaks felt better and cost nothing in tasks completed, in one study of 87" is the fair sentence.

### 12.13 Highlighting and rereading
- Dunlosky 2013 (ABSTRACT): both rated low utility.
- **Ponce, Mayer & Méndez (2022).** Effects of learner-generated highlighting and instructor-provided highlighting on learning from text: a meta-analysis. *Educational Psychology Review*, 34. ERIC EJ1334669. **ABSTRACT ONLY.** 36 articles (1938–2019), 85 effect sizes. Learner-generated highlighting: memory 0.36, comprehension 0.20 (the abstract treats the comprehension effect as not reliable); college students 0.39, school students 0.24 (not reliable). Instructor-provided highlighting: memory 0.44, comprehension 0.44.
- **Callender & McDaniel (2009).** The limited benefits of rereading educational texts. *Contemporary Educational Psychology*, 34(1), 30–41. ERIC EJ819481. **ABSTRACT ONLY.** Four experiments: immediate rereading of textbook chapters generally did not improve test performance over a single reading, whatever the student's reading ability. No numbers in the abstract.
- Roediger & Karpicke 2006 (FULL TEXT): rereading helps at 5 minutes and loses at 1 week.
- Karpicke et al. 2009 (FULL TEXT, citing Rawson & Kintsch 2005): spaced rereading does help.

**Verdict.** Low utility HELD UP, with nuance: highlighting gives a modest memory gain for college students and none for comprehension; massed rereading adds little; rereading after a gap adds something.
**Game.** Read a passage with free highlighting vs read it plain, then answer inference questions: expect little or no difference. Small effect; needs class-level data.

### 12.14 Longhand vs laptop notes (added; often taught as settled)
**Urry et al. (2021).** Don't ditch the laptop just yet: a direct replication of Mueller and Oppenheimer's (2014) Study 1 plus mini meta-analyses across similar studies. *Psychological Science*, 32(3), 326–339. DOI 10.1177/0956797620965541. PMID 33539228. **ABSTRACT ONLY.** Laptop n = 74, longhand n = 68. Laptop users wrote more words and more verbatim overlap but did not score lower on the quiz; mini meta-analyses over eight similar studies showed the same.
**Verdict.** "Longhand notes produce better learning" FAILED direct replication. Do not teach it as fact.

---

## 13. Which findings make the best 2–5 minute within-person games

| Rank | Game | Two conditions | Source read as | Expect to see the effect in one student? |
|---|---|---|---|---|
| 1 | Paintings: blocked vs interleaved, then "which helped more?" | 6 artists in a row vs mixed | FULL TEXT (Kornell & Bjork 2008) | Yes, d about 1 |
| 2 | Delayed vs immediate confidence ratings | rate right away vs rate later with answer hidden | ABSTRACT (Rhodes & Tauber, g = 0.93) | Yes |
| 3 | Predict your score and rank, then take the quiz; compare with random-number plot | prediction vs result | ABSTRACT (Hacker; Gignac) | Class level |
| 4 | Study-strategy survey with Karpicke's two questions | your answer vs 177 students | FULL TEXT | n/a |
| 5 | Reread vs recall, two visits 2–7 days apart | reread passage vs free recall | FULL TEXT (Roediger & Karpicke) | Yes at delay; reverse at 5 min |
| 6 | Massed vs spaced repetitions inside one list | back-to-back vs spread out | ABSTRACT (Cepeda 2006) | Usually |
| 7 | Messages during reading | pop-ups to answer vs none | ABSTRACT (Kuznekoff 2015) | Usually |
| 8 | Silence vs lyrics while reading | two matched passages | ABSTRACT (Vasilev 2018) | Class level; small |
| 9 | Foresight bias | forward vs backward associated pairs, confidence vs recall | ABSTRACT (Koriat & Bjork) | Probably; replication not checked |
| 10 | Drop after one correct vs keep recalling | 1 vs 3 correct recalls | SECONDARY for the numbers | Needs delay |

"Failed claim" exhibits that work as predict-then-reveal cards: brain drain (section 11.4), ego depletion, learning styles, Mozart, the learning pyramid, expanding intervals, longhand notes, 10,000 hours.

---

## 14. Numbers in the brief that I could NOT confirm on a page I opened

Do not use these until someone checks the original.

| Item | Status |
|---|---|
| Rowland 2014 overall g = 0.50 | Secondary only (search summary of a citing review) |
| Adesope 2017 effect sizes (0.61; 0.51 vs restudy) | Not confirmed; one secondary source says g = 0.70 |
| Cepeda 2006 effect sizes | Abstract has counts only |
| Sobel 2011; Kapler 2015; McDaniel 2013 | Not opened |
| Rawson 2013 exact exam and retention percentages | Secondary only ("more than 10%") |
| Rohrer 2020 "preregistered", number of schools, students | Not visible in ERIC abstract; PDF downloaded but unreadable with my tools |
| Hartwig & Dunlosky 2012 coefficients | Abstract paraphrase only |
| Nelson & Dunlosky 1991 | Not opened; Dunlosky & Nelson 1992 and Rhodes & Tauber 2011 stand in |
| Deslauriers 2019 raw means | In figures, not visible |
| Ericsson 1993 | Not opened |
| Macnamara & Maitra 2019: 26% vs 48% of variance; hours by group | Not confirmed; "about 11,000 hours for both best and good" is from press coverage |
| Macnamara 2014 post-corrigendum values | Corrigendum content not opened |
| Credé & Kuncel 2008 coefficients; Richardson 2012 r values (.32, .59); Plant 2005 numbers | Not in the abstracts I read |
| Okano 2019 r values and exact variance | Abstract says "nearly 25%" only |
| Yeager 2019 sample size, number of schools, standardised effects | Abstract has none; 0.10 grade points is from Education Week |
| Rosen 2013 | Secondary (search summary of abstract) |
| Kuznekoff & Titsworth 2013 numbers | Not opened |
| Kates 2018; Sunday 2021 | Secondary only (r = −0.12 for both) |
| Ward 2017 numbers | Secondary only |
| Parry 2023 journal version | Preprint abstract only |
| Pietschnig 2010 effect size | Secondary only (study counts from press material) |
| Gollwitzer & Sheeran 2006 d = .65 | Secondary (search summary of abstract) |
| Sisk 2018 effect sizes; Credé 2017 grit coefficients; Nancekivell 2020 percentage of believers | Not in abstracts as read |
| Exercise breaks | Nothing opened |
| Koriat & Bjork 2005 replications; Pilcher & Walters 1997 replications; Rosen 2013 replications | Not searched to completion |

## 15. Source access log (what worked)

- NCBI E-utilities `efetch` (PubMed abstracts as text): worked.
- Europe PMC REST search (abstracts by title): worked. Europe PMC full-text XML: HTTP 500 every time.
- ERIC API (api.ies.ed.gov): worked for education journals.
- Semantic Scholar API by DOI: worked for metadata; most abstracts "elided by publisher".
- Author-hosted PDFs of up to 10 pages (Purdue learning lab, Bjork lab, gwern.net mirror of the two Bahrick papers): downloaded and read in full.
- Frontiers and MDPI HTML: worked. PMC HTML: worked once (Deslauriers), then reCAPTCHA.
- Sage, APA, Wiley, Springer, Nature, Royal Society, PubMed web pages: blocked.
