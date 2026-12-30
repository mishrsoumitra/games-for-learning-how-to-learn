# Research audit: how to read a research paper and a technical document

Date of audit: 31 December 2026.

## 0. How this file is laid out, and one thing left undone

This file is the top of the report: the method, the limits, every verdict in one table, the failed findings, the advice with no experiments, the corrections to the brief, and the game shortlist.

The finding-by-finding entries (claim, sources with read tags, design, numbers with the URL each was seen on, replication status, verdict, game note) are in four files in the same folder:

| File | Sections | Topics |
|---|---|---|
| `part-1.md` | A1, A2, A3 | How experts read papers; advice papers; CREATE, Figure Facts, journal clubs |
| `part-2.md` | A4, A5, A6 | Sourcing and lateral reading; graphs and error bars; statistical traps |
| `part-3.md` | B7, B8, B9 | Minimal manual; reading to do; procedural instructions, worked examples, subgoals, expertise reversal |
| `part-4.md` | B10, B11, B12 | Reading code and API docs; skimming and the F-pattern; reading proofs |

The four parts follow this top section in this same file.

## 1. How the audit was done, and how far to trust it

- Four parallel researchers, one per part, each with the same rules: open the source, tag how it was read, report a number only if it came back inside a quoted sentence from a page that was opened, give the URL.
- Read tags used throughout: **full text**, **abstract only**, **secondary summary (named)**, **not opened**.
- **Access was poor, and this limits the audit.** Most publisher pages (SAGE, Taylor & Francis, Science, ASM, APA PsycNet, ACM in part) returned 403. PubMed Central served a robot check on many pages. No PDF could be read, because text extraction needs the shell. So most sources are **abstract only**, read through ERIC, Europe PMC, OpenAlex, Springer and repository records.
- Full texts actually read (the firmest ground in the audit): Hubbard & Dunbar 2017; Nelms & Segura-Totten 2019; van Lacum et al. 2014; Hoskins et al. 2007, 2011; Gottesman & Hoskins 2013; Stevens & Hoskins 2014; Kenyon et al. 2016; Segura-Totten & Dalman 2013; Round & Campbell 2013; Raimondi et al. 2020; Goudsouzian & Hsu 2023 (first 58%); Carey et al. 2020; Tenopir & King 2008; Braasch et al. 2012; Brodsky et al. 2021; Axelsson et al. 2021; Aslett et al. 2024 (first part); Newman & Scholl 2012; Hoekstra et al. 2014; Lyu et al. 2020; Correll, Bertini & Franconeri 2020; Badenes-Ribera et al. 2016; Weber, Binder & Krauss 2018; Chiu, Grundy & Bero 2017; Weisberg, Taylor & Hopkins 2015; Michael et al. 2013; Eriksson 2012; Carroll et al. 1987; Tetzlaff et al. 2025; van Loggem 2014; Busjahn et al. 2015; Peitek, Siegmund & Apel 2020; Lister, Fidge & Teague 2009; Hodds, Alcock & Inglis 2014; the NN/g web articles (1997, 2006, 2017).
- Several long full texts were read only up to the fetch tool's 100,000-character limit; the unread tails are mostly references and tables.
- A "HELD UP" verdict that rests on an abstract is a verdict on what the abstract says. Before a number goes on a game's results screen, open the paper and check it.

## 2. The blunt summary

1. **There is no experiment showing that reading a paper in the "expert order" (abstract, figures, conclusion, then the rest) makes a novice understand it better.** The evidence that experts read selectively is small interview and think-aloud studies (n = 7; n = 6 vs 11; 33 interviews) and one single-university survey. In that survey only 28 of 88 researchers advised any fixed order and only 6 said figures first. No eye-tracking study of experts vs novices on whole papers was found.
2. **Keshav's three-pass method, Pain 2016, "Ten simple rules", Raff's guide and SQ3R-for-papers are advice.** No test of any of them was found.
3. **The teaching interventions for paper-reading are weak evidence.** Goudsouzian & Hsu 2023 counted 74 approaches; all but one were assessed at a single institution, and many had no assessment data. CREATE's gains come almost entirely from its developer's group, shrink away from her own classroom, and the one independent head-to-head comparison found no significant advantage over ordinary paper discussion. What does repeat across four independent groups: students' confidence in reading papers rises more than their measured skill.
4. **The strong, replicated material is about reading the data and the statistics, not about reading order:** truncated y-axis, within-the-bar bias, natural frequencies, p-value misreadings, worked examples, expertise reversal, screen vs paper. These are also the ones that fit a 2–5 minute within-person game.
5. **For manuals and documentation the experimental base is old and thin.** The minimal manual's "40% less learning time" is real but comes from 19 people; one randomised replication exists (n = 64, seen only as a snippet); no meta-analysis. "Nobody reads the manual" is false as stated: self-report surveys give 58.9% to 99% using manuals; people do not read them first.
6. **For code, "code is read less linearly than prose" held up; "experts read code less linearly than novices" did not replicate cleanly.** API-documentation research is surveys and observation, not experiments. Rubber-duck debugging has no experiment at all.
7. **The F-pattern is an industry report with heat maps and no statistics**, and its own authors limit it to unformatted text.

## 3. Every verdict in one table

Verdict labels: HELD UP / HELD UP IN PART / CONTESTED / FAILED / ADVICE ONLY, NO EXPERIMENTS / NOT VERIFIED (nothing could be opened, so no verdict is given).

### A. Research papers

| # | Finding | Verdict | Basis and main limit |
|---|---|---|---|
| A1.1 | Experts read selectively, by purpose (Bazerman 1985) | HELD UP IN PART | Description only; 7 physicists interviewed; abstract only |
| A1.2 | Evolutionists read "Spandrels" rhetorically (Charney 1993) | NOT VERIFIED | Book chapter, not opened |
| A1.3 | Sourcing, corroboration, contextualisation (Wineburg 1991) | HELD UP IN PART | Original 8 vs 8; teachable (Nokes 2007 cluster-randomised; Fendt 2025 meta-analysis); not universal (Rouet 1997 found no difference in study strategies; Shanahan 2011: differs by discipline). All abstracts |
| A1.4 | Section preferences change with career stage (Hubbard & Dunbar 2017) | HELD UP IN PART | Self-report, one university, n = 260; no single expert order |
| A1.5 | Experts evaluate and reread; novices accept (Nelms & Segura-Totten 2019) | HELD UP IN PART | 6 faculty vs 11 students, one article; does not report reading order |
| A1.6 | Novices read straight through and lean on the authors' story (van Lacum 2014; Lennox 2020) | HELD UP IN PART | 87% said they read sequentially; one cohort, self-report |
| A1.7 | Scientists read more articles, less time each (Tenopir & King) | HELD UP IN PART | One group's repeated surveys; nothing on section order |
| A1.8 | Eye-tracking of experts vs novices on whole papers | NOT VERIFIED | Effectively no evidence; one n = 3 pilot |
| A1.9 | Reading in the "expert order" improves comprehension | ADVICE ONLY, NO EXPERIMENTS | Searched; no controlled study found |
| A2.1 | Keshav three-pass method | ADVICE ONLY, NO EXPERIMENTS | Two-page essay; never tested |
| A2.2 | Pain 2016 (Science Careers) | ADVICE ONLY, NO EXPERIMENTS | Scientists' opinions, and they disagree |
| A2.3 | Carey et al. 2020, ten simple rules | ADVICE ONLY, NO EXPERIMENTS | The paper itself says no order is correct |
| A2.4 | Raff guide; SQ3R applied to papers | ADVICE ONLY, NO EXPERIMENTS | No study found |
| A3.1 | CREATE | CONTESTED | Effect sizes 0.97 and 0.91 in the developer's own course, 0.29–0.34 at community colleges; independent head-to-head (Segura-Totten & Dalman 2013, 91 students) not significant; one independent historical-control study positive |
| A3.2 | Confidence rises more than measured skill | HELD UP | Same direction in four independent groups; a pattern, not a pooled effect |
| A3.3 | Figure Facts (Round & Campbell 2013) | HELD UP IN PART | One instructor, n about 15; not reproduced |
| A3.4 | Repeated literature module in labs (Sato 2014) | CONTESTED | Raimondi 2020 largely null at another site |
| A3.5 | Teaching rhetorical moves (van Lacum 2014) | HELD UP IN PART | Uncontrolled pre/post; labelling accuracy only |
| A3.6 | Annotated papers (Science in the Classroom) | HELD UP IN PART at best | Engagement time and one uncontrolled pre/post; no annotated-vs-plain test found |
| A3.7 | Journal clubs | HELD UP IN PART | Confidence yes; appraisal skill "not clear" (Harris 2011); medicine only |
| A3.8 | State of the field (Goudsouzian & Hsu 2023) | HELD UP | 74 approaches, all but one single-site |
| A4.1 | Documents model (Perfetti, Rouet, Britt) | ADVICE ONLY (a theory) | Not an experiment |
| A4.2 | Disagreeing sources are remembered better (Braasch 2012) | HELD UP IN PART | d = 0.73, N = 24; repeats come from one connected group of labs |
| A4.3 | Contrasting-cases sourcing lesson (Braasch 2013) | HELD UP IN PART | Single study; no numbers seen |
| A4.4 | Sourcer's Apprentice (Britt & Aglinskas 2002) | HELD UP IN PART | Abstract only; no numbers seen |
| A4.5 | Sourcing interventions overall | HELD UP IN PART | Fendt 2025: 64 studies, g = 0.42, prediction interval −0.33 to 1.17 (see note in section 6) |
| A4.6 | Fact checkers read laterally; students do not | HELD UP IN PART | Student part strong (3,446 students); expert part is 10 + 10 people, paper not opened |
| A4.7 | Lateral reading can be taught | HELD UP IN PART | Short-term gains in three countries; gone at two weeks in a randomised study of 2,666 adults (Oswald 2026). Searching the headline of a false story raises belief in it (Aslett 2024) |
| A5.1 | Shah & Hoeffner 2002 review | ADVICE ONLY (narrative review) | Abstract only |
| A5.2 | x–y trend easy, third variable hard (Shah & Carpenter 1995) | HELD UP IN PART | Search summary only; no numbers |
| A5.3 | Bars invite comparisons, lines invite trends (Zacks & Tversky 1999) | HELD UP IN PART | Three experiments in one paper; no independent direct replication found, no failure found |
| A5.4 | Within-the-bar bias (Newman & Scholl 2012) | HELD UP | At least three independent groups; in the within-person study 73% rated the points equal, so a minority carries it |
| A5.5 | Error bars and confidence intervals misread | HELD UP IN PART | Repeated across countries; the "almost everyone is wrong" figure depends on an all-false questionnaire and is disputed |
| A5.6 | Truncated y-axis exaggerates differences | HELD UP | Three independent groups; 83.5% showed it (Yang 2021); warnings did not remove it |
| A6.1 | p-values misread by students and researchers | HELD UP | 89% made at least one error (Lyu 2020, N = 1,479); the percentage varies a lot by item and sample |
| A6.2 | Natural frequencies beat percentages | HELD UP | Meta-analysis of 35 articles; 24% vs 4% correct, so most still fail |
| A6.3a | Spin is common in abstracts | HELD UP | 58.3% of abstract conclusions (Boutron 2010); 35 reports in Chiu 2017 |
| A6.3b | Spin changes expert readers' conclusions | CONTESTED | SPIIN: 0.71 on a 0–10 scale, CI 0.07 to 1.35; later trials inconclusive or partial |
| A6.3c | Spin in news stories changes patients' conclusions | HELD UP IN PART | Three trials, one group |
| A6.4 | Seductive allure of neuroscience text | HELD UP IN PART | Small: g = 0.25 over 60 experiments; mostly novices. The wider "reductive allure" FAILED three preregistered tests (Wilson 2025) |
| A6.5 | Brain images persuade (McCabe & Castel 2008) | FAILED | Ten replications, 1,971 people: 0.07 (CI 0.00 to 0.14) against the original 0.26 |
| A6.6 | Nonsense math effect (Eriksson 2012) | CONTESTED, unreplicated | One study, 200 people, 4.7 points of 100; no replication of any kind found |
| A6.7 | Trivial graphs and formulas persuade (Tal & Wansink 2016) | FAILED | Four direct replications failed (Dragicevic & Jansen 2018) |

### B. Technical documents and code

| # | Finding | Verdict | Basis and main limit |
|---|---|---|---|
| B7.1 | Minimal manual beats a standard manual (Carroll et al. 1987) | HELD UP IN PART | 40% less learning time, but 19 people; Exp 2 (n = 32) 58% more subtasks; one randomised replication (n = 64) seen by snippet only; no meta-analysis |
| B7.2 | Error information in manuals helps | HELD UP IN PART | One group; not significant in Carroll's own data |
| B7.3 | Minimalist principles and heuristics (van der Meij & Carroll 1995) | ADVICE ONLY, NO EXPERIMENTS | As a list |
| B8.1 | Reading to do differs from reading to learn | HELD UP IN PART | Interviews, surveys, one correlational study (n = 42); the often-quoted percentages not verified |
| B8.2 | Read a chunk of steps, then act (Duggan & Payne 2001) | HELD UP IN PART | Three experiments, one lab; abstract only |
| B8.3 | "Nobody reads the manual" | CONTESTED (false as stated) | Surveys give 58.9% to 99% using manuals; true only as "not read first, consulted when stuck"; no experiments |
| B8.4 | Specific instructions help doing, general ones help learning (Eiriksdottir & Catrambone 2011) | HELD UP IN PART | Narrative review; no effect size |
| B9.1 | Action-first step sentences (Dixon 1982, 1987, 1988) | NOT VERIFIED | Nothing could be opened |
| B9.2 | People follow the example over the text (LeFevre & Dixon 1986) | HELD UP IN PART | Six experiments in one paper; snippet only; no numbers seen; no independent replication found |
| B9.3 | Worked examples help novices | HELD UP | Barbieri 2023: 55 studies, g = 0.48 (maths; abstract only) |
| B9.4 | Self-explanation helps | HELD UP IN PART | Bisra 2018: g = .55 over 69 effect sizes; but prompts added to worked examples gave a negative moderation in Barbieri 2023 |
| B9.5 | Expertise reversal | HELD UP | Tetzlaff 2025, full text: 60 studies, d = 0.505 for novices with high assistance, d = −0.428 for experts; I² about 90%; expert side weaker |
| B9.6 | Subgoal labels (Catrambone; Margulieux) | HELD UP IN PART | One research group; the 2020 classroom study (265 students) improved quizzes, not exams |
| B9.7 | Pictures vs text in assembly instructions | NOT EXAMINED | Marked optional in the brief; not searched |
| B10.1 | Code is read less linearly than prose | HELD UP IN PART | Prose vs code held up (Busjahn 2015; Peachock 2017; Peitek 2020). Expert vs novice difference CONTESTED: not replicated by Peachock, only partly by Peitek |
| B10.2 | Scan the whole code first (Uwano 2006; Sharif 2012) | HELD UP IN PART | A correlation seen twice; original had 5 subjects; cause never tested |
| B10.3 | Beacons, plans, rules of discourse | CONTESTED | No numbers seen for Soloway & Ehrlich; conflicting results on the fMRI beacon effect and with Gilmore & Green |
| B10.4 | Word names beat single letters | HELD UP IN PART | 19% faster (Hofmeister, 72 developers); 14% faster (Schankin, 88), not for less experienced developers; abbreviations conflict |
| B10.5 | camelCase vs under_score | CONTESTED | Sharif & Maletic's replication reversed Binkley's speed result |
| B10.6 | API documentation obstacles | HELD UP IN PART as self-report | Surveys, interviews, mining. Advice on how to read docs: ADVICE ONLY, NO EXPERIMENTS |
| B10.7 | Tracing and explaining go with writing code | HELD UP IN PART | Correlation replicated (Lister 2009, n = 146; Fowler 2022, 600+). The strict trace → explain → write order is CONTESTED. Correlation, not cause |
| B10.8 | Rubber-duck debugging | ADVICE ONLY, NO EXPERIMENTS | An anecdote from a book; general self-explanation prompts do hold up (B9.4) |
| B11.1 | Concise, scannable, objective web text (the "124%") | HELD UP IN PART | One in-house study, 51 users over 5 versions; never independently replicated |
| B11.2 | F-shaped reading pattern | HELD UP IN PART | Industry report, heat maps, no statistics; peer-reviewed work supports only a top-of-page and start-of-line bias |
| B11.3 | Skimming under time pressure (Duggan & Payne 2009, 2011) | HELD UP IN PART | One lab; main ideas gained, details not; free skimming no better than reading half of each paragraph |
| B11.4 | Information foraging and scent (Pirolli & Card) | NOT VERIFIED | Nothing opened |
| B11.5 | Hypertext vs linear text (Chen & Rada 1996) | HELD UP IN PART | Old meta-analysis; abstract only |
| B11.6 | Screen reading is slightly worse than paper | HELD UP | Delgado 2018 g = −0.21; Clinton 2019 g = −0.25 (expository −0.32) |
| B12.1 | Self-explanation training for proofs (Hodds, Alcock & Inglis 2014) | HELD UP IN PART | Full text; three experiments, one lab: d = 0.95 lab, 0.41 class, 0.35 after 20 days; no independent replication found |
| B12.2 | Experts read proofs differently; do they skim first? | CONTESTED on skimming | Weber & Mejía-Ramos vs Inglis & Alcock on the same data; no numbers seen |
| B12.3 | e-Proofs | FAILED as an intervention | Similar at the immediate test, poorer retention |
| B12.4 | Why and how mathematicians read proofs (Weber & Mejía-Ramos 2011) | NOT VERIFIED | Nothing opened |

## 4. Findings to exclude or to show as failed

| Finding | Status | What replaced it |
|---|---|---|
| Brain images make an article more convincing (McCabe & Castel 2008) | FAILED | Michael et al. 2013: ten replications, effect 0.07; Hook & Farah 2013; Schweitzer et al. 2013 |
| Trivial graphs and formulas persuade (Tal & Wansink 2016) | FAILED | Dragicevic & Jansen 2018, four direct replications |
| "Reductive allure" (Hopkins et al. 2016) | FAILED | Wilson et al. 2025, three preregistered tests |
| e-Proofs improve proof comprehension | FAILED | Roy, Inglis & Alcock: poorer retention |
| Experts read code less linearly than novices | CONTESTED | Peachock 2017 did not replicate; Peitek 2020: code structure matters more than experience |
| camelCase is read better than under_score | CONTESTED | Sharif & Maletic 2010 reversed the speed result |
| CREATE beats ordinary paper discussion | CONTESTED | Segura-Totten & Dalman 2013: no significant difference |
| Spin changes experts' conclusions | CONTESTED | Later trials inconclusive |
| Nonsense math effect | Unreplicated single study | No replication found; original found nothing in maths/science/technology readers (−1.3 points) |
| "Nobody reads the manual" | False as stated | van Loggem 2014: 58.9% to 99% report using manuals |
| The "124% better usability" figure | Single in-house study | Never independently replicated |
| Lasting effect of lateral-reading lessons | Not shown | Oswald et al. 2026: gone at two weeks |

## 5. Popular advice with no experiment behind it

- Read the abstract, then the figures, then the conclusion (any fixed "expert order").
- Keshav's three passes, and the time budgets quoted for each pass.
- Pain 2016; "Ten simple rules for reading a scientific paper"; Raff's guide; SQ3R applied to papers.
- "Eye-tracking shows experts go to the figures first." No such study was found.
- Rubber-duck debugging.
- "Read the docs top to bottom first" and its opposite, "just search the docs": the API research describes what developers do and complain about; nobody compared reading strategies.
- The F-pattern as a law of reading.
- The minimalist heuristics as a list (the manual built from them was tested; the list was not).

## 6. Corrections to the brief, and numbers not to use

Corrections:
- **Boutron 2019 patient trials are not failures.** All three found that spin in news stories raised patients' ratings (differences 1.7, 1.8, 2.3 on a 0–10 scale). The doubt is about expert readers of abstracts.
- **"Khanpour Ardestani"** as a spin replication could not be found.
- **"Bjorn et al. 2022"** on annotated literature could not be found.
- **Segura-Totten & Dalman 2013 did not use a standardised critical-thinking test.** They used their own critique rubric, exam questions and a survey.
- **Nonsense math effect:** the brief expected reported failed or partial replications. None was found, failed or successful.
- **Nelms & Segura-Totten 2019 does not report reading order**, so it cannot be cited for "experts read non-linearly".
- **"Kang et al. 2021"** may be Kang, Ji, Yun & Han (i-Perception) or Kerns & Wilmer (Journal of Vision); both are in part 2.
- **Inglis & Alcock 2012:** the title in Hodds et al.'s reference list is "Expert and novice approaches to reading mathematical proofs".

Numbers not to use until someone reads the paper:
- "Students who read figures first score 20% higher (University of Michigan)": a blog claim with no traceable source.
- Wineburg 1991's sourcing percentages, and Wineburg & McGrew 2019's task percentages: not seen on any opened page.
- Keshav's pass durations: not seen in a quoted sentence.
- Oakes 1986 and Haller & Krauss 2002 percentages; Gigerenzer 2018's 56%–97% range: seen only in a search summary.
- Sticht and Diehl & Mikulecky's reading-at-work percentages: not verified.
- Fendt et al. 2025, g = 0.42: one researcher saw it on the repository abstract page (printed as "g=042"), the other saw it only in a search snippet. Treat as probable, and check the PDF.
- Segura-Totten & Dalman's critique statistic came back as F = 2.931, p = 0.363, which looks inconsistent; check the PDF.
- SPIIN's "less rigorous" interval (−1.13 to 0.05 with P = .034) looks like a typo in the record.
- Weisberg et al. 2015 sample sizes differ between the abstract and the Method sections as read.
- The "gap of about one bar" rule for SE bars: take it from Cumming & Finch 2005 before using it.
- Uwano 2006's 70%/30% figure was seen only through Busjahn 2015.

## 7. Game shortlist

Each of these is a 2–5 minute within-person design. Full notes are in the parts.

**Replicated effect, clean two-condition game (build these first):**

| Game | Two conditions | Published number to show | Part |
|---|---|---|---|
| Truncated y-axis | Axis from 0 vs axis cut; same two numbers; rate "how different?" | 83.5% of people show it (Yang 2021) | A5.6 |
| Within-the-bar | Point inside vs outside the bar; or bar vs dot plot | 73% say equal; a minority is biased (Newman & Scholl 2012, Exp 5) | A5.4 |
| Natural frequencies | Same problem as percentages vs as counts of people | 4% vs 24% correct (meta-analysis, via Weber 2018) | A6.2 |
| p-value statements | True/false on six statements; mix in true ones | 89% at least one error (Lyu 2020) | A6.1 |
| Error-bar overlap | Drag a mean until "just significant"; bars labelled CI vs SE | Belia 2005 (no percentages seen) | A5.5 |
| Disagreeing sources | Pairs of sources that agree vs contradict; then "who said this?" | 4.88 vs 3.38 sources recalled, d = 0.73 (Braasch 2012) | A4.2 |
| Bars vs lines | Same two points as bars vs as a line; type one sentence | No numbers seen (Zacks & Tversky 1999) | A5.3 |
| Worked example then problem vs problem only | Study a worked step vs solve cold; then a test item | g = 0.48 (Barbieri 2023) | B9.3 |
| Prose vs code reading order | Log the order of lines visited in a paragraph vs a short program | Busjahn 2015 (see part 4 for the figures) | B10.1 |
| Names in code | Find the bug with word names vs single letters | 19% faster with words (Hofmeister 2017) | B10.4 |

**"This one did not replicate" stations:**

| Game | Two conditions | Expect | Part |
|---|---|---|---|
| Brain picture | Same article with vs without a brain scan | No difference (0.07 against the original 0.26) | A6.5 |
| Pointless chart | Same drug text with vs without a chart of numbers already in the text | No difference | A6.7 |
| Neuroscience words | Good and circular explanations, with vs without irrelevant brain talk | A small effect, g about 0.25; may be barely visible in one class | A6.4 |
| Nonsense equation | Abstract with vs without a pasted equation | Label it "one study, not replicated"; the original found nothing in technical readers | A6.6 |

**The lab's own experiments (no published effect to show; say so on the results screen):**
- Reading order: printed order vs abstract → figure → conclusion → rest, then questions on the claim and on the figure (A1.9).
- Three passes vs one pass at equal total time (A2.1).
- Figure first with three prompts vs text first (A3.3).
- Annotated vs plain results paragraph (A3.6).
- Purpose in hand vs no purpose before opening sections (A1.1).

**Mirrors and reveals (one condition; shows the student their own default):**
- Log the order in which a student opens the sections of a mock paper, then show the 87% figure (A1.6).
- Confidence against score on a results paragraph (A3.2); the support is four studies, none on this exact task.
- Lateral reading: judge a polished page with a "check elsewhere" button most will not press (A4.6, A4.7). A before/after version cannot separate the tip from practice; Axelsson's control group improved with no teaching.
- Skimming under a time limit: main ideas vs details (B11.3).
- Read a chunk of steps then act vs one step at a time (B8.2); abstract only, one lab.
- Example vs text in conflict (B9.2); snippet only, no numbers seen.

## 8. What is still open

- Dixon 1982/1987/1988 (action-first steps), Charney 1993, Pirolli & Card 1999, Weber & Mejía-Ramos 2011, Wineburg & McGrew 2019, Oakes 1986, Gigerenzer & Hoffrage 1995 and most of the classic code-comprehension papers (Brooks 1983, Soloway & Ehrlich 1984 beyond its abstract, Wiedenbeck 1986) were not opened. Their entries carry no verdict or a verdict from second-hand evidence.
- Pictures vs text in assembly instructions (B9.7) was not searched.
- Several unread PDFs were saved in the session's tool-results folder (Williams & Farkas, Sticht 1977, Charney, Reder & Kusbit 1990, Inglis & Alcock 2012, Keshav 2007, Fendt 2025 among them). A session with a shell and a PDF text tool could read them and close most of the gaps in section 6.
- Three fetches were denied by the permission system and were not worked around: an archive.org copy of Pain 2016, a variant PMC URL, and a mirror of Pain 2016.
- Hoskins & Kenyon's 2014 reply to Segura-Totten & Dalman was not opened, so the developer's objections to the null result are not reported.
# PART 1 — Reading research papers (sections A1, A2, A3)

How to read this part. Every source carries one read tag: **full text**, **abstract only**, **secondary summary (source named)**, or **not opened**. A number is reported only if it came back in a quoted sentence from a page I opened; the URL is given next to it. Where a number was seen only in a search-engine snippet, I say so and it should be treated as unverified.

Access notes that apply throughout:
- lifescied.org, journals.sagepub.com, science.org, journals.asm.org and tandfonline returned 403. PubMed returned a cookie wall.
- PMC (pmc.ncbi.nlm.nih.gov) worked for some articles and served a browser-check page for others. Where it served the check page I did not get the article.
- PDFs (Keshav, Wineburg scans, Shanahan 2011, Reisman 2012, Fendt 2025) downloaded as binary and could not be text-extracted in this session (Bash refused, no PDF renderer). They count as **not opened**.
- For paywalled papers I used the ERIC API and the Europe PMC search API, which return the publisher abstract. Those are tagged **abstract only**.

The one-paragraph answer to the key question: **Experts say they read papers selectively and often out of order, and small interview studies show them doing it. This is description, not experiment. Every study is small-n interviews or think-alouds, or a self-report survey at one university. I found no experiment in which novices were told to read in the "expert order" and then understood the paper better than novices who read it straight through. The claim "read it like an expert and you will understand more" has no causal evidence behind it.**

---

## A1. How experts actually read papers

### A1.1 Experts read selectively, driven by their own research purpose (Bazerman 1985)

- **Claim:** Working physicists do not read articles front to back; they scan, pick what serves their current research, and read only that part closely.
- **Best sources:**
  - Bazerman, C. (1985). Physicists reading physics: Schema-laden purposes and purpose-laden schema. *Written Communication*, 2(1), 3–23. DOI 10.1177/0741088385002001001 (DOI seen in search result). — **abstract only** (ERIC API: https://api.ies.ed.gov/eric/?search=title%3A%22Physicists%20Reading%20Physics%22&format=json). SAGE page returned 403. The reprint as chapter 8 of *Shaping Written Knowledge* (https://wacclearinghouse.org/docs/books/bazerman_shaping/chapter8.pdf) returned 403 on two tries — **not opened**.
- **Design and sample:** ERIC abstract, quoted: "Reports on the reading processes of seven research physicists" "using data gathered from a series of interviews and observations." So n = 7, interviews plus observation, no comparison group, no outcome measure.
- **Key numbers:** n = 7 (ERIC abstract, URL above). No other numbers seen. Details often repeated about this paper (scanning tables of contents, what fraction of titles get a second look, skipping methods) I saw only in a search-engine summary of the chapter, not in a quoted sentence from a page I opened. I do not report them as verified.
- **Replication status:** Not a finding that can "replicate" in the experimental sense; it is a qualitative description. Later descriptive studies in biology point the same way (A1.4, A1.5). No contradicting study found.
- **Verdict:** HELD UP IN PART — the description (experts read selectively and by purpose) recurs in later small studies. It is n = 7 interviews. It says nothing about whether copying the behaviour helps a novice.
- **Game note:** Not a game paradigm on its own. A possible game: give a one-line research question, show a paper as collapsed section headings, let the student open sections under a time limit and then answer a question that needs only one section. Conditions: "read with a question in hand" vs "read with no question". That tests purpose-driven reading, which is the lab's own design, not Bazerman's.

### A1.2 Scientists read a contested paper rhetorically and argue with it (Charney 1993)

- **Claim:** Evolutionary biologists reading Gould & Lewontin's "Spandrels" paper read it as an argument and reacted to its rhetoric, not just its content.
- **Best sources:**
  - Charney, D. (1993). A study in rhetorical reading: How evolutionists read "The Spandrels of San Marco." In J. Selzer (Ed.), *Understanding Scientific Prose* (pp. 203–231). University of Wisconsin Press. — **not opened**. Book chapter, no open copy found. Citation details seen in reference lists returned by search only.
- **Design and sample:** Could not verify. I could not confirm the number of readers or that it used think-aloud.
- **Key numbers:** None seen.
- **Replication status:** Could not verify.
- **Verdict:** Could not verify. Do not build on it.
- **Game note:** None.

### A1.3 Historians source, corroborate and contextualise; good students do not (Wineburg 1991)

- **Claim:** Historians reading a set of documents look first at who wrote each one (sourcing), check documents against each other (corroboration) and place them in time and place (contextualisation); able high-school students mostly read each document as a carrier of facts.
- **Best sources:**
  - Wineburg, S. S. (1991). Historical problem solving: A study of the cognitive processes used in the evaluation of documentary and pictorial evidence. *Journal of Educational Psychology*, 83(1), 73–87. — **abstract only** (abstract reproduced at https://www.thenhier.ca/en/node/493.html). APA PsycNet page did not load. Two scanned PDFs downloaded but could not be read.
  - Wineburg, S. S. (1991). On the reading of historical texts: Notes on the breach between school and academy. *American Educational Research Journal*, 28(3), 495–519. — **not opened** (scanned PDF, only the first two sentences were readable).
- **Design and sample:** Abstract, quoted: "by asking eight historians and eight high school seniors to think aloud" "while reviewing written and pictorial documents about the Battle of Lexington." n = 8 + 8, think-aloud, one topic.
- **Key numbers:** n = 8 historians, 8 students (URL above). The often-quoted percentages for how often each group used the sourcing heuristic — I did not see them on any page I opened. Not reported.
- **Replication status:**
  - Rouet, Favart, Britt & Perfetti (1997), *Cognition and Instruction*, 15(1), 85–106 — **abstract only** (ERIC API). This is a partial replication with a partial miss. Quoted: "Found that strategies did not differ significantly across the groups of expert and non-expert students." and "However, evaluation of usefulness varied as a function of document type and students' expertise." A search summary gave the sample as 8 history graduate students and 11 psychology graduate students; I did not see that in a quoted sentence. So: study strategies did not differ; how documents were evaluated and used in argument did.
  - Shanahan, Shanahan & Misischia (2011), *Journal of Literacy Research*, 43(4), 393–429 — **abstract only** (ERIC API). Two historians, two chemists, two mathematicians. Quoted: "Differences were evident in sourcing, contextualization, corroboration, close reading and rereading," "critical response to text, and use of text structure or arrangement and graphics." So the heuristics are discipline-specific. The widely repeated detail is that the historians sourced heavily and the mathematicians did not care who the author was; I did not see that sentence, only the abstract.
  - Gottlieb & Wineburg (2012), *Journal of the Learning Sciences* — **abstract only** (ERIC API). "We compared how 8 religious believers (historians and clergy) and 8 skeptics (historians and scientists)" "read a series of documents on 2 topics". Finding: religious historians switched epistemic criteria depending on the document. This qualifies the 1991 picture: expert reading is not one fixed procedure; it shifts with the reader's commitments.
  - Nokes, Dole & Hacker (2007), *Journal of Educational Psychology* — **abstract only** (ERIC API). The strongest design in this line. "Participants for the study were 128 male and 118 female students, ages 16 and 17 years," "Eight history classrooms were randomly assigned to 1 of 4 interventions". Three weeks. Result quoted: "students who read multiple texts scored higher on history content and used sourcing and corroboration more often" "than students who read traditional textbook material." Note what the abstract credits: reading multiple texts, not the explicit heuristic instruction.
  - Britt & Aglinskas (2002), *Cognition and Instruction*, 20(4), 485–522 — **abstract only** (reproduced at https://www.thenhier.ca/en/node/329.html). Three studies; students using the "Sourcer's Apprentice" tutor "improved at sourcing, contextualizing, and corroborating on a transfer test" "and wrote better essays on the topic than the comparison group." No numbers in the abstract.
  - Reisman (2012), *Cognition and Instruction*, 30(1), 86–112 — **secondary summary** (search-engine summary of the Stanford repository record, https://purl.stanford.edu/by786ht6640): quasi-experiment, 236 eleventh-graders, five schools, six months, significant effects on historical thinking, factual knowledge, reasoning and reading comprehension. PDF could not be read. Numbers unverified.
  - Fendt, Muth & Edelsbrunner (2025). Judging a text by its author: A meta-analysis of interventions to foster source credibility assessment. *Learning and Individual Differences*, 124, 102782. DOI 10.1016/j.lindif.2025.102782 — **abstract only** (repository record https://epub.ub.uni-muenchen.de/129131/). 64 controlled experimental studies across historical thinking, multiple-document literacy, sourcing and lateral reading; interventions effective overall, lateral reading largest, considerable heterogeneity. The pooled figure g = 0.42 with a prediction interval of −0.33 to 1.17 appeared in a search-engine snippet of that record, not in a sentence quoted back from the page. Treat the number as unverified until someone reads the PDF.
  - A 2021 *Cognition and Instruction* study that reran the Lexington task with ten students from a school that teaches historical thinking (DOI 10.1080/07370008.2021.1880410, seen in search results) — **not opened**.
- **Verdict:** HELD UP IN PART. Held up: the three heuristics exist, experts use them, and they can be taught with measurable gains (one cluster-randomised study, several controlled studies, one meta-analysis I could only read as an abstract). Not held up as a universal: Rouet 1997 found no difference in study strategies between history and psychology graduate students, and Shanahan 2011 found the heuristics differ by discipline. The original is n = 8 vs 8 on one topic. Transfer to reading a science or engineering paper is an assumption; nobody in this list tested it.
- **Game note:** Yes, and it is the best candidate in A1. Show four short conflicting snippets about one technical claim, each with a source line (vendor blog, peer-reviewed paper, forum post, standard). Condition A: source line shown first, in large type, before the text. Condition B: source line hidden until after reading. Measure which claim the student trusts and whether they can say who said what. Within-person, 3–4 minutes. This is the sourcing paradigm, not Wineburg's exact task.

### A1.4 What sections readers value, and what order they advise, changes with career stage (Hubbard & Dunbar 2017)

- **Claim:** Undergraduates treat the abstract as the most important section and avoid methods and figures; researchers rate figures and tables as most important; most researchers recommend selective reading.
- **Best sources:**
  - Hubbard, K. E., & Dunbar, S. D. (2017). Perceptions of scientific research literature and strategies for reading papers depend on academic career stage. *PLOS ONE*, 12(12), e0189753. https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0189753 — **full text**.
  - Hubbard, Dunbar, Peasland, Poon & Solly (2022). How do readers at different career stages approach reading a scientific research paper? A case study in the biological sciences. *International Journal of Science Education, Part B*. DOI 10.1080/21548455.2022.2078010 (seen in search result) — **abstract only** (ERIC API).
- **Design and sample:** 2017: self-report survey, one university. Quoted: "we conducted a survey of 260 undergraduate students and researchers"; "the survey was administered at the University of Cambridge (UK)". 2022: "In semi-structured interviews, we explore how 33 biologists including undergraduates, postgraduates and researchers" "approach reading an unfamiliar scientific paper."
- **Key numbers (all from the PLOS ONE page above):**
  - "Fewer than half of undergraduates described the Materials and Methods section as being easy to read" (the page gives 29% for 2nd years and 24% for 3rd years).
  - Figures and tables: "61% of academics described these as being 'Very Easy' to understand, compared with only 9% of PostDoctoral researchers."
  - "The Abstract was seen as the most important section by undergraduates"; "the Figures and Tables were ranked as most important to postgraduate researchers"; "the methods section was rated as the least important by undergraduates".
  - Advice from researchers (free text, 88 who answered): "60 of the 88 participants recommended selective reading, with 28 researchers advising reading the paper in a specific order."; "starting with the abstract (n = 16) and figures (n = 6) were the most common suggestions"; "the most common of which was to read the paper multiple times (n = 18)".
  - 2022 abstract: "There was a bias towards undergraduates adopting the narrative-centric approach" "and researchers adopting the data-centric approach." and "All postdoctoral researchers and academics prioritised critical interpretation of the data".
- **Replication status:** The direction (novices lean on the authors' words; experts go to the data) is matched by Nelms & Segura-Totten 2019 (A1.5), Lennox et al. 2020 and van Lacum et al. 2014 (A1.6). All are single-site and small or self-report. No contradiction found. Note the weak point for the "expert order" claim: only 28 of 88 researchers advised any specific order, and only 6 said "figures first". There is no single expert order in these data.
- **Verdict:** HELD UP IN PART. Held up as description: experts value figures and read selectively; novices value the abstract and read for the story. It is self-report from one department, plus 33 interviews. Not evidence that a given order improves comprehension.
- **Game note:** A prediction game works: before the reveal, ask the student to rank which section they think a professor rates most important, then show the published ranking. That is a survey reveal, not an experiment. A real two-condition game (figure first vs abstract first, then a question about what the data show) is possible in 3–5 minutes, but it would be the lab's own experiment. No published effect exists to compare against.

### A1.5 Experts evaluate and reread; novices accept (Nelms & Segura-Totten 2019)

- **Claim:** Biology faculty reading a paper aloud evaluate the argument, summarise and reread far more than undergraduates do.
- **Best sources:**
  - Nelms, A. A., & Segura-Totten, M. (2019). Expert–novice comparison reveals pedagogical implications for students' analysis of primary literature. *CBE—Life Sciences Education*, 18(4), ar56. DOI 10.1187/cbe.18-05-0077 (seen in search result). https://pmc.ncbi.nlm.nih.gov/articles/PMC6829068/ — **full text** (the fetch covered the first 100,000 of 113,934 characters; the tail, mostly references, was not read).
- **Design and sample:** Quoted: "We conducted think-aloud interviews of six biology faculty and 11 undergraduate students while they read a research article". One article ("Fatal Attraction in Rats infected with Toxoplasma gondii"). Authors' own label: "Because our study contains 17 participants (11 students and six faculty), it is considered a small-N study." Faculty were not specialists in the article's topic: "they are not experts in the topic of the research study for the article they read."
- **Key numbers (PMC page above):**
  - "All faculty evaluated a scientific argument while reading the article, compared with only 18% of students".
  - "faculty reread the text on average three times as often as students" (the page gives 33 rereading instances for faculty against 10 for students).
  - "Rereading was the tool most often employed, and all faculty and student participants reread text during the interview."
  - Prior knowledge activated by 100% of faculty and 55% of students; note-taking by 67% of faculty and 45% of students (reported by the fetch as figures from the page, not as a quoted sentence).
  - **Reading order: the paper does not report it.** I asked directly. The fetch found nothing on section order, skipping, or whether anyone looked at figures or the abstract first.
- **Replication status:** Consistent with Hubbard et al. 2022 (data-centric experts) and Bazerman 1985. No independent repeat of this protocol found. No contradiction found.
- **Verdict:** HELD UP IN PART. The pattern "experts argue with the paper, novices accept it" recurs across three small qualitative studies from different groups. n = 6 vs 11, one article, one site.
- **Game note:** The rereading and evaluating counts need a think-aloud; they do not port to a browser game. The related idea that does port: plant one overclaim in a short results paragraph (the conclusion says more than the figure shows) and see whether the student catches it. Conditions: "read and summarise" vs "read and find what the authors have not shown". That is the lab's own design.

### A1.6 Left alone, undergraduates read papers straight through and lean on the authors' own interpretation (van Lacum 2014; Lennox 2020)

- **Claim:** Most first-year students read a research article from start to finish, and students in general rely on text where the authors have already interpreted the data.
- **Best sources:**
  - van Lacum, E. B., Ossevoort, M. A., & Goedhart, M. J. (2014). A teaching strategy with a focus on argumentation to improve undergraduate students' ability to read research articles. *CBE—Life Sciences Education*, 13(2), 253–264. DOI 10.1187/cbe.13-06-0110 (seen in search result). https://pmc.ncbi.nlm.nih.gov/articles/PMC4041503 — **full text**.
  - Lennox, R., Hepburn, K., Leaman, E., & van Houten, N. (2020). 'I'm probably just gonna skim': An assessment of undergraduate students' primary scientific literature reading approaches. *International Journal of Science Education*. DOI 10.1080/09500693.2020.1765044 (seen in search result) — **abstract only** (ERIC API).
  - van Lacum, Ossevoort, Buikema & Goedhart (2012). First experiences with reading primary literature by undergraduate life science students. *International Journal of Science Education* — **not opened** (repository page 403).
- **Design and sample:** van Lacum 2014: first-year life-science students, one university, pretest and posttest, no control. Quoted: "we only analyzed data for 108 students (group A: 66 students; group B: 42 students)"; "a so-called pre-experimental design with one group for pretest and posttest"; "not possible to conduct true experiments using control groups". Lennox 2020: "Self-report surveys and think-aloud reading interviews"; sample size not in the abstract.
- **Key numbers:**
  - "87% of the students (n = 96) said they had read the article during the pretest in a sequential way" (PMC4041503).
  - After the teaching unit: "the students' ability to identify the moves significantly improved (p < 0.001)" "except the identification of the counterargument (p = 0.587)". No effect sizes reported. Different articles were used at pretest and posttest ("different articles were used in generating the pretest and posttest data").
  - Lennox 2020 abstract: "many use pre-interpreted text to make meaning of PSL" and "Data also indicate a misalignment between students' self-reported and actual reading approaches," "with students generally over-confident in their abilities."
- **Replication status:** The "novices lean on the narrative" part is matched by Hubbard et al. 2022. The 87% linear-reading figure is one cohort, self-report. No contradiction found.
- **Verdict:** HELD UP IN PART. Novices default to linear, narrative-led reading — seen in three groups' data, all descriptive. That linear reading is *worse* for them is assumed, not shown.
- **Game note:** Good as a "what do you do by default?" opener: log the order in which a student opens the sections of a mock paper, then show them the 87% figure. One condition only; it is a mirror, not an experiment.

### A1.7 How much and how fast scientists read (Tenopir & King surveys)

- **Claim:** Scientists report reading more articles and spending less time on each than they did in the 1970s.
- **Best sources:**
  - Tenopir, C., & King, D. W. (2008). Electronic journals and changes in scholarly article seeking and reading patterns. *D-Lib Magazine*, 14(11/12). https://dlib.org/dlib/november08/tenopir/11tenopir.html — **full text**.
- **Design and sample:** Repeated self-report surveys. Quoted: "the authors have conducted surveys of thousands of scientists"; "All of these surveys applied the same questionnaire (with modest modifications to reflect technological changes)". Respondents describe their most recent reading (the "critical incident" approach).
- **Key numbers:** "In the 2005 surveys, scientists reported spending an average of 31 minutes per reading, down from 48 minutes in 1977." "University faculty in 2005 report nearly twice as many readings as they did thirty years ago." (URL above.) Later figures (about 22 articles a month in 2012) I saw only in a search summary of news coverage — unverified.
- **Replication status:** The same team repeated the survey across decades and countries; that is repetition by one group, not independent replication. I did not find an independent team's survey to set beside it.
- **Verdict:** HELD UP IN PART — a repeated self-report trend from one research group. It says scientists spend about half an hour per article on average, which implies most articles are not read word for word. This D-Lib article has **no data on which sections are read or in what order**; I checked.
- **Game note:** A guess-the-number reveal only ("how many minutes does a scientist spend on one paper?"). No conditions.

### A1.8 Eye-tracking of people reading research papers

- **Claim:** Eye-tracking shows which sections of a paper readers dwell on.
- **Best sources:** One Old Dominion University pilot, seen only as a search-engine summary of a poster record (https://digitalcommons.odu.edu/gradposters2021_sciences/2) — **secondary summary (search-engine summary of the ODU repository record)**. Three participants, all novice researchers, who fixated most on the methodology section. I did not open the record.
- **Design and sample:** n = 3, no expert group.
- **Key numbers:** None verified.
- **Replication status:** I found no eye-tracking study that compares experts and novices across the sections of a full research article. Eye-tracking expert–novice work exists for graphs and physics diagrams, not for whole papers.
- **Verdict:** Could not verify; effectively no evidence. Anyone who says "eye-tracking shows experts go to the figures first" should be asked for the paper.
- **Game note:** None.

### A1.9 The causal claim: does reading in the expert order make novices understand more?

- **Claim (popular):** Read the abstract, then the figures, then the conclusion, and only then the rest; you will understand the paper better and faster.
- **Best sources:** None. I ran three targeted searches (reading order experiment; figures first randomised; three-pass method evaluation). I found no randomised or controlled study that assigns readers to a reading order and measures comprehension of a research paper.
- **Design and sample:** —
- **Key numbers:** One student-facing blog (takemybiologyclass.us, seen in search results, not opened) states that students who read figures before the text score 20% higher and credits "the University of Michigan". I could find no primary source. **Treat that number as made up until someone produces the study.**
- **Replication status:** Nothing to replicate. The nearest tested thing is Figure Facts (A3.3), which pushes students to the figures and has one small single-instructor study with a non-equivalent control.
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS.
- **Game note:** This is the obvious game, and it would be new data, not a replication. Two short mock papers per student. Paper 1: sections unlocked in printed order. Paper 2: abstract, then figure, then conclusion, then the rest. Fixed time. Then four questions, two on the main claim and two on what the figure actually shows. Counterbalance which paper gets which order. Say on the results screen that there is no published effect to compare with.

---

## A2. Advice with no experiment behind it

### A2.1 Keshav's three-pass method

- **Claim:** Read a paper in up to three passes — a quick scan to decide if it is worth reading, a second pass for content without the proofs, a third to rebuild the work in your head.
- **Best sources:**
  - Keshav, S. (2007). How to read a paper. *ACM SIGCOMM Computer Communication Review*, 37(3), 83–84. DOI 10.1145/1273445.1273458 (seen on the Semantic Scholar API record). — **secondary summary (search-engine summaries of course-hosted copies, e.g. https://www.cs.princeton.edu/courses/archive/fall18/cos561/papers/HowToRead05.pdf)**. Two PDF copies downloaded as binary and could not be read. The Semantic Scholar record confirms title, author, year and gives no abstract.
- **Design and sample:** None. It is a two-page essay from one researcher's own practice. The search summaries describe it as guidance the author says he has used for many years; no participants, no comparison, no outcome.
- **Key numbers:** The pass durations people quote (minutes for pass one, about an hour for pass two, hours for pass three) I did not see in a quoted sentence from a page I opened. Not reported.
- **Replication status:** I searched for any experimental or quasi-experimental test of the three-pass method and found none. The nearest item is an experience report on a diagramming technique for software-engineering papers (https://arxiv.org/pdf/2405.02734, seen in search results, **not opened**), which criticises the three-pass method as staying at the level of the text and, as far as the search summary shows, has no comparison group either.
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS. Widely assigned in computer-science courses; never tested.
- **Game note:** Could be run as the lab's own experiment (one pass under a time limit vs a 30-second skim plus a second pass with the same total time; then comprehension questions). No published data to show beside it.

### A2.2 Pain (2016), "How to (seriously) read a scientific paper" (Science Careers)

- **Claim:** Working scientists describe how they read papers.
- **Best sources:** Pain, E. (2016). How to (seriously) read a scientific paper. *Science* (Careers). — **secondary summary (search-engine summary of mirrored copies, e.g. https://wac.gmu.edu/elisabeth-pain-how-to-seriously-read-a-scientific-paper/)**. science.org returned 403.
- **Design and sample:** A journalist's collection of written answers from about a dozen scientists (count not verified). No data.
- **Key numbers:** None.
- **Replication status:** Not applicable. Worth noting from the summary: the scientists do not agree with each other. Some start with the abstract and go to the figures, some read the figures as the most trustworthy part, some do a fast first read and a slow second read. That disagreement is itself the useful point: there is no single expert order.
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS.
- **Game note:** None.

### A2.3 Carey, Steiner & Petri (2020), "Ten simple rules for reading a scientific paper"

- **Claim:** Ten rules: pick your reading goal; understand the author's goal; ask six questions; unpack each figure and table; understand the formatting intentions; be critical; be kind; be ready to go the extra mile; talk about it; build on it.
- **Best sources:** Carey, M. A., Steiner, K. L., & Petri, W. A. (2020). *PLOS Computational Biology*. https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1008032 — **full text**.
- **Design and sample:** None. The authors say the rules come from "our experience as readers and as mentors of undergraduate and graduate researchers."
- **Key numbers:** None.
- **Replication status:** Not applicable. On reading order the paper itself declines to prescribe one. Quoted: "Some people like to scrutinize the figures and tables (including legends) before reading any of the "main text"" … "Others prefer to read through the results section while sequentially examining the figures and tables" … "There is no correct or incorrect approach: Try both to see what works best for you." The only empirical citations are for side points (expectancy effects for "be critical"; learning-by-teaching studies for "talk about it").
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS. Honest about it.
- **Game note:** None directly. "Pick your reading goal" matches the purpose-driven design in A1.1.

### A2.4 Raff, "How to read and understand a scientific paper"; SQ3R applied to papers

- **Claim:** Step-by-step guides for non-scientists (Raff) and the Survey–Question–Read–Recite–Review routine applied to papers.
- **Best sources:** Raff, J. (2013/2016), blog guide — **not opened**. SQ3R applied to research papers — I found no study of SQ3R on research papers; **not opened** / none found. (The evidence on SQ3R for textbooks belongs to another part of the audit.)
- **Design and sample:** None found.
- **Key numbers:** None.
- **Replication status:** None found.
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS.
- **Game note:** None.

---

## A3. Interventions with outcome data

### A3.1 CREATE (Consider, Read, Elucidate hypotheses, Analyze and interpret data, think of the next Experiment)

- **Claim:** A semester of structured work on a series of papers (concept maps, "cartooning" the methods, annotating figures, proposing the next experiment) improves students' critical thinking, experimental design ability, confidence and views of science.
- **Best sources (developer's group):**
  - Hoskins, Stevens & Nehm (2007). Selective use of the primary literature transforms the classroom into a virtual laboratory. *Genetics*, 176(3), 1381–1389. DOI 10.1534/genetics.107.071183 (Europe PMC record). https://pmc.ncbi.nlm.nih.gov/articles/PMC1931557 — **full text**.
  - Hoskins, Lopatto & Stevens (2011). *CBE—Life Sciences Education*, 10, 368–378. https://pmc.ncbi.nlm.nih.gov/articles/PMC3228655/ — **full text** (first 100,000 of 107,987 characters).
  - Gottesman & Hoskins (2013). CREATE Cornerstone. *CBE—Life Sciences Education*, 12(1), 59–72. https://pmc.ncbi.nlm.nih.gov/articles/PMC3587857/ — **full text** (first 100,000 of 118,747 characters).
  - Stevens & Hoskins (2014). *CBE—Life Sciences Education*, 13(2), 224–242. https://pmc.ncbi.nlm.nih.gov/articles/PMC4041501/ — **full text** (first 100,000 of 136,622 characters).
  - Kenyon, Onorato, Gottesman, Hoque & Hoskins (2016). *CBE—Life Sciences Education*, 15(1), ar8. https://pmc.ncbi.nlm.nih.gov/articles/PMC4803097/ — **full text** (first 100,000 of 136,528 characters).
  - Krufka, Kenyon & Hoskins (2020). *Journal of Microbiology & Biology Education*, 21(1). DOI 10.1128/jmbe.v21i1.1905 — **abstract only** (Europe PMC API).
- **Design and sample:**
  - 2007: three classes, one instructor, pre/post, no control. "the class size ranged from 12 to 25 students in the three separate classes (51 students overall)"; "with a single instructor (S. G. Hoskins)".
  - 2011: seven iterations at City College of New York, anonymous Likert survey first and last day. "Class size averaged 27 students (range: 19–32)." No control: "We did not measure presemester/postsemester epistemological beliefs in an independent control group" … "as no such control group was available."
  - 2013: first-year course, two classes ("18 and 13 participating students, respectively"), same instructor ("The CREATE classes were taught by the same instructor (S.G.H.)"), comparison group not matched ("This group was not a matched-control population (students were not freshmen).").
  - 2014: "Seven CREATE implementers (CIs) carried out implementations on five separate campuses." "One hundred and eight students participated in the study in the seven implementations." Faculty were trained by the developer. Comparison: "a comparison group of CCNY students in a semester-long physiology course with lab that was not taught using CREATE". Students self-selected.
  - 2016: community colleges; "Thirty-three community college faculty from 12 states participated in the June 2012 and 2013 CREATE faculty workshops."; results from seven implementations; "While no comparison groups were examined in this study,".
  - 2020: sections with a short CREATE module vs sections without.
- **Key numbers:**
  - 2007: critical-thinking test items improved pre to post at P < 0.05 to P < 0.001 by paired t-test (figure legend, PMC1931557). No scores or effect sizes in the text.
  - 2011: all six survey factors gained at p < 0.001 (table, as reported by the fetch); "The magnitude of the change, estimated as standard deviations" "is medium to large." No number in a sentence. All self-report.
  - 2013: "CAT scores improved significantly postcourse versus precourse, with a large effect size (0.97)" (PMC3587857). Experimental Design Ability Test: effect size 0.91, p < 0.01, from a table, not a quoted sentence. "Fifteen students took both tests." The authors: "While these findings must be interpreted with caution due to the small sample size".
  - 2014: "The implementers' students, taken as a whole, made significant gains on the numbers of logical statements"; "ESs were large or moderate for private campuses and large, moderate, or small for public universities." Numbers are in tables I did not get quoted. The comparison class: "those students did not self-assess as having made any significant gains". Scoring was not blind as far as the text shows: "Initially, 20 CTT responses were scored independently by a research assistant and one of the authors (S.G.H.)."
  - 2016: "We found significant gains on the EDAT, with an ES of 0.29 and 0.34 for the pool and the Bio pool, respectively"; "Two of the six individual campuses showed significant EDAT gains"; "We found small significant gains on the CTT." (PMC4803097.)
  - 2020 abstract: "students in CREATE sections made significant gains" "in self-efficacy but did not gain transferable data analysis skills."
- **Replication status:**
  - **Contradicting — Segura-Totten & Dalman (2013).** The CREATE method does not result in greater gains in critical thinking than a more traditional method of analyzing the primary literature. *Journal of Microbiology & Biology Education*, 14(2), 166–175. https://pmc.ncbi.nlm.nih.gov/articles/PMC3867753 — **full text**. This is the only head-to-head comparison by a group independent of the developer that I could read in full. Checked carefully:
    - Design: "This study followed a quasi-experimental approach". "Four sections of required course BIOL 3240 (Cell Biology; 91 students) participated in this study". Instructor confound handled by crossover: "Instructors involved in the study taught using the traditional approach one semester and CREATE the other." Not randomised.
    - Comparison: "Traditional students took a more passive approach by answering instructor-generated questions". Both groups read primary literature all semester.
    - Measures: an article critique scored with the authors' own rubric ("CREATE, n = 41; Traditional, n = 43"), exam questions at analysis/synthesis/evaluation level, and the SALG survey. **It did not use a standardised critical-thinking test.** The fetch found no mention of the CCTST. Any summary that says it did is wrong.
    - Results: "Students in the CREATE group showed a 65% increase in performance while traditional students showed a 40% increase" and "this gain is not significant (F = 2.887, p = 0.093)" for the exam; critique "did not show a significant difference in scores between CREATE and traditional groups" (reported with F = 2.931, p = 0.363 — that F and p look inconsistent with each other and should be checked against the PDF). Interest: "In the traditional group, 83% of students gave positive comments about their current interest in the subject" against "In the CREATE group, 61% of students gave positive comments regarding their level of interest".
    - Conclusion: "the CREATE method does not lead to higher learning gains than a less structured way of reading primary literature".
    - Limits the authors state: "it is possible that our adaptation of CREATE dampened development of critical thinking"; "the practice effect inherent in the repeated measures design for critiques"; "It is worth noting that Hoskins and colleagues (2007) used a different assessment of critical thinking from the one we used."
    - My reading: with about 40 a group, the study cannot rule out a moderate advantage for CREATE; the point estimate on the exam favoured CREATE (65% vs 40%) and missed significance. What it does show is that **both** groups improved, so the pre/post gains in the developer's studies cannot be credited to CREATE's specific tools rather than to a semester of reading papers.
  - Hoskins & Kenyon (2014), letter to the editor replying to the above, *JMBE*, 15(1), 3–4, DOI 10.1128/jmbe.v15i1.725 — **not opened** (PMC browser check). I cannot report their objections.
  - **Supporting, independent — Goodwin, Shapiro, Freise, Toven-Lindsey & Moberg Parker (2023).** A modified "CREATE(S)" for journal clubs. *JMBE*, 24(2), e00055-23. DOI 10.1128/jmbe.00055-23 — **abstract only** (Europe PMC API). UCLA / Arizona State authors, none from the developer's group. "We tested this hypothesis using a retrospective quasi-experimental study design in upper-division undergraduate courses." "We compared learning outcomes for CREATES intervention students to those for students who took the same courses" "before CREATES was introduced." "Rubric-guided, direct evidence assessments". Result: intervention students "demonstrated improved ability" "to interpret and communicate primary literature, especially in the methods, hypotheses, and narrative synthesis" categories. Historical comparison group; a modified method; no numbers in the abstract.
  - Goudsouzian & Hsu (2023) review (A3.5): "We identified only one approach—the CREATE method—that has led to a number of publications".
- **Verdict:** CONTESTED. Pre/post gains have been reported repeatedly, including at other campuses, but almost always by the developer's group, with developer-trained faculty, self-selected students, weak or no comparison groups, and heavy use of self-report. Effect sizes shrink as the studies move away from the developer's own classroom (0.97 and 0.91 in her own first-year course; 0.29–0.34 at community colleges). The one independent head-to-head test found no significant advantage over ordinary paper discussion. One independent quasi-experiment with a historical control found gains for a modified version. The honest statement is: a semester of guided work on papers improves paper-reading; that CREATE's specific steps add anything over plain guided discussion is not established.
- **Game note:** CREATE is a semester course, not a paradigm. One piece could be a short game: before the results are shown, the student predicts what the next experiment should be, then sees what the authors did. Conditions: predict-then-read vs read only, followed by a question on the logic of the study. That is a prediction/pretesting design; CREATE's papers give no effect size for that piece alone.

### A3.2 Self-rated confidence in reading papers rises more than measured skill

- **Claim:** After a literature course, students' confidence in reading papers goes up reliably; measured ability goes up less, in fewer areas, or not at all.
- **Best sources:**
  - Abdullah, Parris, Lie, Guzdar & Tour (2015). *CBE—Life Sciences Education*, 14(3), ar34. DOI 10.1187/cbe.14-10-0180 — **abstract only** (Europe PMC API).
  - Raimondi, Marsh & Guenther (2020). Does repetition matter? Analysis of biology majors' ability to comprehend journal articles across a major. *JMBE*, 21(1). https://pmc.ncbi.nlm.nih.gov/articles/PMC7198228 — **full text**.
  - Krufka, Kenyon & Hoskins (2020) — **abstract only** (as above).
  - Lennox et al. (2020) — **abstract only** (as above).
  - Sato et al. (2014) — **abstract only** (see A3.4).
- **Design and sample:** Four independent groups, different designs. Abdullah: master's course at one university, pre/post self-efficacy plus the authors' science-process skills test. Raimondi: "Students in six upper-level biology electives, taught by the authors"; pre/post reading task, 30 minutes, scored blind with a rubric; 92 students. Krufka: CREATE sections vs non-CREATE sections. Lennox: surveys plus think-aloud interviews.
- **Key numbers:** Mostly qualitative statements; no pooled effect.
  - Abdullah abstract: "We report a significant increase in students' self-efficacy in analyzing data from research papers," … "No statistically significant changes were observed in questions that tested the skills of interpretation," "inference, and evaluation." (Gains were seen in proposing an experiment, interpreting controls and quantitative analysis.)
  - Raimondi (PMC7198228): "However, as we have previously shown, student perception of their ability to read journal articles does not necessarily correlate with ability." "Surprisingly, no other course showed significant learning gains in any area"; "Significant growth was primarily seen among sophomore students and no other group".
  - Krufka abstract: gains "in self-efficacy but did not gain transferable data analysis skills."
  - Lennox abstract: "a misalignment between students' self-reported and actual reading approaches," "with students generally over-confident in their abilities."
  - Stevens & Hoskins 2014 concede the general point: "Student self-assessment data must be interpreted carefully, as students tend to overestimate learning gains".
- **Replication status:** Four groups, same direction. Sato et al. 2014 examined whether exam performance correlated with "self-reported confidence in understanding of the article" among other factors; the abstract does not give the result, so I cannot count it either way. No contradicting study found.
- **Verdict:** HELD UP (as a pattern across independent groups, not as a pooled effect size). It is also the main reason to distrust most of the intervention literature in A3, which leans on self-report.
- **Game note:** Yes, and it fits the course well. Student reads a short results paragraph with one figure, rates "how well did you understand this?" from 0 to 100, then answers four questions on what the figure shows. Show confidence beside score. Two conditions if wanted: rate confidence before the questions vs after. 3 minutes, within-person. This is a calibration game; the published support is the four studies above, none of which is this exact task.

### A3.3 Figure Facts (figures before text)

- **Claim:** A one-page template that makes students work through each figure panel before class shifts their reading time from text to data and improves data interpretation.
- **Best sources:** Round, J. E., & Campbell, A. M. (2013). Figure Facts: Encouraging undergraduates to take a data-centered approach to reading primary literature. *CBE—Life Sciences Education*, 12(1), 39–46. DOI 10.1187/cbe.11-07-0057 (seen in search result). https://pmc.ncbi.nlm.nih.gov/articles/PMC3587854 — **full text**.
- **Design and sample:** One instructor, one small college, two course runs: "which included 14 biology and neuroscience majors in Spring 2011 and 16 students of a similar demographic in Spring 2012". Developer taught: "The lead author (J.E.R.) developed and used Figure Facts". A control group took the skills test: "We also administered the skills tests to a control group of 15 Davidson students". Measures: self-recorded time per section, counts of margin notes on figure panels, a 30-minute data-interpretation test, anonymous surveys.
- **Key numbers (PMC3587854):**
  - "students spent only 60% of their time reading the text, and doubled their time examining data to 40%" (self-recorded).
  - "students marked 38% of the figure panels".
  - Skills test: "the average score improved significantly (t(14) = 4.22, p < 0.001) to +1" — this is a within-group pre/post result for one cohort; I did not get the control group's change quoted.
  - "only 12% of students agreed that reading research papers was a stressful experience and only 19% reported feeling frustrated".
  - Authors' own limits: "it was performed with small, highly selected samples of students who had close interaction with a single instructor"; "should also be regarded as preliminary, due to the small scale of the assessment"; "Student and instructor motivation may influence positive assessment gains and student attitudes to some degree".
- **Replication status:** I found no independent study that tests Figure Facts against a comparison group. Goudsouzian & Hsu (2023) report that "all but one of the approaches were only assessed with students at one institution". Adoption reports exist; outcome replications I did not find.
- **Verdict:** ADVICE WITH ONE SMALL STUDY — closest fixed label: HELD UP IN PART (only the within-cohort gain and the shift in self-recorded time; n about 15; developer taught; not reproduced by another group). This is the nearest thing in the literature to a test of "go to the figures", and it is not a test of reading order.
- **Game note:** The template itself ports well: for each panel, fill in "what was measured / what was compared / what it shows" before any text is unlocked. Conditions: figure-first with the three prompts vs text-first, then questions on what the data show. Same caveat as A1.9: it would be new data.

### A3.4 A repeated primary-literature module in lab courses (Sato et al. 2014)

- **Claim:** Students who had a paper-dissection module in an earlier lab course score higher on a paper-comprehension exam in later lab courses than students whose earlier labs had no such module.
- **Best sources:** Sato, Kadandale, He, Murata, Latif & Warschauer (2014). Practice makes pretty good: Assessment of primary literature reading abilities across multiple large-enrollment biology laboratory courses. *CBE—Life Sciences Education*, 13(4), 677–686. DOI 10.1187/cbe.14-02-0025 (seen in search result) — **abstract only** (ERIC API). PMC served a browser check.
- **Design and sample:** One university (UC Irvine), three large upper-division lab courses, an assessment exam, comparison with students from other labs that lacked the module. Not randomised as far as the abstract shows. Sample size not in the abstract.
- **Key numbers:** None in the abstract. Quoted: "we found that our module resulted in longitudinal gains" "including increased comprehension and critical-thinking abilities in subsequent lab courses." "These learning gains were specific to courses utilizing our module," "as no longitudinal gains were seen in students who had taken other upper-division labs" "that lacked extensive primary literature discussion."
- **Replication status:** Partly contradicted by Raimondi, Marsh & Guenther (2020, **full text**, above), who looked for the same thing across six electives and found "Surprisingly, no other course showed significant learning gains in any area" beyond one course, with growth "primarily seen among sophomore students and no other group". They note students "only had 30 minutes to read the article and answer questions, which likely impacted scores." Different institution, different test.
- **Verdict:** CONTESTED. One positive multi-course study with a comparison group at one site; one null-leaning study at another site. Practice with papers probably helps; the size and durability are not pinned down.
- **Game note:** Not a short-game paradigm (the effect is across courses).

### A3.5 Teaching the argument structure of a paper (van Lacum et al. 2014)

- **Claim:** Teaching first-year students to find seven rhetorical moves in a paper (motive, objective, support, counterargument, refutation, main conclusion, implication) improves their ability to identify them.
- **Best sources:** van Lacum, Ossevoort & Goedhart (2014) — **full text** (as in A1.6).
- **Design and sample:** 108 students analysed, pretest/posttest, no control, different articles at pre and post.
- **Key numbers:** "the students' ability to identify the moves significantly improved (p < 0.001)" "except the identification of the counterargument (p = 0.587)". "We found no difference in the amount of supports the students indicated in the pretest versus the posttest". Interrater agreement (Krippendorff's alpha) "was 0.98". No effect sizes.
- **Replication status:** I found no independent replication with a control group.
- **Verdict:** HELD UP IN PART — a single uncontrolled pre/post study; students got better at labelling the moves they were taught to label. Not shown: better comprehension.
- **Game note:** Ports well as a labelling game (drag "motive / objective / main conclusion / support" onto sentences of a short abstract). Conditions: with the seven-move list visible vs without. Within-person, 3 minutes. Outcome is labelling accuracy only.

### A3.6 Annotated papers ("Science in the Classroom")

- **Claim:** Papers with built-in annotations (glossary, figure help, methods notes) make primary literature readable for early undergraduates and raise scientific literacy.
- **Best sources:**
  - Kararo, M., & McCartney, M. (2019). Annotated primary scientific literature: A pedagogical tool for undergraduate courses. *PLOS Biology*, 17(1), e3000103. https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.3000103 — **full text**.
  - Washburn, Shanks, McCartney, Robertson & Segura-Totten (2023). Discussion of annotated research articles results in increases in scientific literacy within a cell biology course. *JMBE*, 24(1), e00154-22. https://pmc.ncbi.nlm.nih.gov/articles/PMC10117138/ — **full text**.
  - "Bjorn et al. 2022" named in the task: I could not find this paper. **not opened**; could not verify that it exists under that name.
  - Lee et al. (2023), *JMBE*, on annotated literature and reading strategies — seen in search results only, **not opened**.
- **Design and sample:** Kararo & McCartney: a pilot; one session per class; no control; no learning test. "In this pilot study, we had a goal of developing an implementation protocol"; "Future studies are being designed to examine students' scientific literacy." Total N not stated in the text. Washburn: pre/post in one required course, two years, no control group; Test of Scientific Literacy Skills (28 items), N = 75.
- **Key numbers:**
  - Kararo & McCartney: "We measured an average time spent on annotated primary scientific literature of 13 minutes."; after instructors introduced the article, "the average time students engaged with the annotated article, as measured by Adobe Analytics, increased to 19 minutes". That is engagement time, not learning.
  - Washburn: "there was a significant increase in student scores at the end of the semester." (P = 0.001, F = 11.5, as reported from the page.) Quiz items on data interpretation were answered better than items on experimental design (article 3: 91% against 65%; article 4: 92% against 61% — figures reported from the page, not in a quoted sentence).
- **Replication status:** No study I could open compares annotated against unannotated versions of the same paper with a comprehension test. Developers (McCartney) are authors on both papers above.
- **Verdict:** HELD UP IN PART at best — students use and like the annotations, and one uncontrolled pre/post study shows a literacy gain over a semester. That annotation *causes* better comprehension is untested in what I could read.
- **Game note:** Easy two-condition game: same short results paragraph with hover glossary and figure hints vs plain; then four questions. Within-person on two matched passages. New data; no published effect to show.

### A3.7 Journal clubs

- **Claim:** Regular journal clubs improve critical appraisal of papers.
- **Best sources:**
  - Harris, Kearley, Heneghan, Meats, Roberts, Perera & Kearley-Shiers (2011). Are journal clubs effective in supporting evidence-based decision making? A systematic review. BEME Guide No. 16. *Medical Teacher*, 33(1), 9–23. DOI 10.3109/0142159X.2011.530321 — **abstract only** (Europe PMC API).
  - Deenadayalan, Grimmer-Somers, Prior & Kumar (2008). How to run an effective journal club: a systematic review. *Journal of Evaluation in Clinical Practice*, 14(5), 898–911. DOI 10.1111/j.1365-2753.2008.01050.x — **abstract only** (Europe PMC API).
  - Ebbert, Montori & Schultz (2001). The journal club in postgraduate medical education: a systematic review. *Medical Teacher*, 23(5), 455–461. DOI 10.1080/01421590120075670 — **abstract only** (Europe PMC API).
  - Horsley, Hyde, Santesso, Parkes, Milne & Stewart (2011). Teaching critical appraisal skills in healthcare settings. *Cochrane Database of Systematic Reviews*, CD001270. DOI 10.1002/14651858.cd001270.pub2 — **abstract only** (Europe PMC API). Added by me; it is the strictest review of the underlying skill.
  - Bello & Grant (2023), systematic review of journal clubs in undergraduate medicine, *Canadian Medical Education Journal*, DOI 10.36834/cmej.72758 (seen in search result) — **not opened** (403).
- **Design and sample:** Systematic reviews, almost all in medicine and allied health, mostly residents and practising clinicians. None is a meta-analysis with a pooled effect that I could see.
- **Key numbers:**
  - Harris 2011: "Eighteen studies were included." "Studies reported improvements in reading behaviour (N = 5/11), confidence in critical appraisal (N = 7/7)" "critical appraisal test scores (N = 5/7) and ability to use findings (N = 5/7)." "Sixteen studies used self-reported measures, but only four studies used validated tests." "No studies reported on patient outcomes." Conclusion: "The effectiveness of JCs in supporting evidence-based decision making is not clear."
  - Deenadayalan 2008: "We identified 101 articles, of which 21 comprised the body of evidence." "Of these, 12 described journal club effectiveness." "Over 80% papers reported that journal club intervention was effective in improving knowledge and critical appraisal skills."
  - Ebbert 2001: "One randomized controlled trial found an improvement in knowledge of clinical epidemiology and biostaristics" [sic]; "Six less methodologically rigorous studies found possible improvement in critical appraisal skills."
  - Horsley 2011 (Cochrane): "We included three studies involving 272 people in this review." "We did not consider studies involving students." "Low-intensity critical appraisal teaching interventions in healthcare populations may result in modest gains." Risk of bias "unclear". No effect size in the abstract.
- **Replication status:** Three reviews over twenty years reach the same cautious position: knowledge and confidence go up; the evidence that appraisal *skill* improves rests on few, weak studies; mostly self-report (confidence improved in 7 of 7 studies, test scores in 5 of 7). Note the contrast between Deenadayalan's "over 80%" (a count of papers claiming success) and Harris's "not clear" (after looking at how success was measured).
- **Verdict:** HELD UP IN PART — journal clubs reliably raise confidence and probably raise knowledge of research methods; the effect on appraisal skill is modest and uncertain. All in medicine; no evidence I found for engineering undergraduates.
- **Game note:** Not a short-game paradigm. The structured checklist piece could be one: appraise a 150-word mock abstract with a five-item checklist vs with no checklist, then count planted flaws found (no control group, tiny sample, outcome switched, self-report only). 4 minutes, within-person. The reviews name "structured review instruments" as a feature of successful clubs but give no effect size for the checklist alone.

### A3.8 The state of the whole field (Goudsouzian & Hsu 2023 review)

- **Claim:** Many ways to teach paper-reading have been published; few have good evidence.
- **Best sources:** Goudsouzian, L. K., & Hsu, J. L. (2023). Reading primary scientific literature: Approaches for teaching students in the undergraduate STEM classroom. *CBE—Life Sciences Education*. DOI 10.1187/cbe.22-10-0211 (seen in search result). https://pmc.ncbi.nlm.nih.gov/articles/PMC10424225 — **full text** (first 100,000 of 171,604 characters; the rest is largely the table and references, not read).
- **Design and sample:** Systematic search and narrative review; no meta-analysis.
- **Key numbers and quotes (PMC10424225):** "We identified a total of 74 approaches for teaching PSL (Supplemental Table S1)." "many papers that described instructional strategies for teaching PSL did not have any assessment data"; "We also observe that many of the studies we examined reported instructor perceptions" "or selected narrative comments from student evaluations of teaching"; "all but one of the approaches were only assessed with students at one institution"; "Very few of these published pedagogical approaches investigated changes in students' approaches to reading PSL"; "We identified only one approach—the CREATE method—that has led to a number of publications". (A search summary said "nearly 100" approaches; the paper's own sentence says 74.)
- **Replication status:** This is the field's own audit, and it agrees with mine. In the portion I read it did not discuss Segura-Totten & Dalman 2013.
- **Verdict:** HELD UP — as a statement about the evidence: 74 approaches, almost all tested at one site, many with no assessment data at all.
- **Game note:** None. Useful as a slide: "74 methods, one tested at more than one college."

---

## Summary table

| Finding | Verdict | How well I could read the sources |
|---|---|---|
| A1.1 Experts read selectively, by purpose (Bazerman 1985) | HELD UP IN PART (description only, n = 7) | Abstract only; chapter reprint blocked |
| A1.2 Evolutionists read "Spandrels" rhetorically (Charney 1993) | Could not verify | Not opened |
| A1.3 Sourcing, corroboration, contextualisation (Wineburg 1991 and follow-ups) | HELD UP IN PART (heuristics real and teachable; not universal across disciplines; Rouet 1997 found no difference in study strategies) | Abstracts only for all; meta-analysis number unverified; Reisman 2012 and the 2021 rerun not opened |
| A1.4 Section preferences and advice by career stage (Hubbard & Dunbar 2017; Hubbard et al. 2022) | HELD UP IN PART (self-report, one university) | 2017 full text; 2022 abstract only |
| A1.5 Experts evaluate and reread, novices accept (Nelms & Segura-Totten 2019) | HELD UP IN PART (n = 6 vs 11) | Full text |
| A1.6 Novices read linearly and lean on the authors' narrative (van Lacum 2014; Lennox 2020) | HELD UP IN PART (descriptive) | van Lacum full text; Lennox abstract only; van Lacum 2012 not opened |
| A1.7 Scientists read more articles, less time each (Tenopir & King) | HELD UP IN PART (one group's repeated self-report surveys) | Full text of one D-Lib article |
| A1.8 Eye-tracking of experts vs novices on whole papers | Could not verify; effectively no evidence | Search summary of one n = 3 pilot |
| A1.9 Reading in the "expert order" improves novice comprehension | ADVICE ONLY, NO EXPERIMENTS | Searched; nothing found |
| A2.1 Keshav three-pass method | ADVICE ONLY, NO EXPERIMENTS | Secondary summary; PDFs unreadable |
| A2.2 Pain 2016 | ADVICE ONLY, NO EXPERIMENTS | Secondary summary; site blocked |
| A2.3 Carey et al. 2020 ten rules | ADVICE ONLY, NO EXPERIMENTS | Full text |
| A2.4 Raff guide; SQ3R on papers | ADVICE ONLY, NO EXPERIMENTS | Not opened; no study found |
| A3.1 CREATE | CONTESTED (developer's pre/post gains repeat; one independent head-to-head found no significant advantage; one independent historical-control study positive) | Five developer papers and Segura-Totten & Dalman full text; Goodwin 2023 and Krufka 2020 abstract only; Hoskins & Kenyon reply not opened |
| A3.2 Confidence rises more than measured skill | HELD UP (pattern across four groups) | One full text, three abstracts |
| A3.3 Figure Facts | HELD UP IN PART (one small single-instructor study; not reproduced) | Full text |
| A3.4 Repeated literature module in labs (Sato 2014) | CONTESTED (Raimondi 2020 largely null) | Sato abstract only; Raimondi full text |
| A3.5 Teaching rhetorical moves (van Lacum 2014) | HELD UP IN PART (uncontrolled pre/post; labelling only) | Full text |
| A3.6 Annotated papers (Science in the Classroom) | HELD UP IN PART at best (engagement and uncontrolled pre/post only) | Two full texts; "Bjorn 2022" not found |
| A3.7 Journal clubs | HELD UP IN PART (confidence and knowledge yes; skill uncertain; medicine only) | Four review abstracts; Bello & Grant not opened |
| A3.8 State of the field (Goudsouzian & Hsu 2023) | HELD UP (74 approaches, nearly all single-site) | Full text (first 58%) |

## What this means for building games

1. There is no published experiment to replicate for "read the paper in this order". Any reading-order game is the lab's own experiment and must say so on the results screen.
2. The two paradigms with real experimental backing that can run in a few minutes are **sourcing** (A1.3) and **confidence against score** (A3.2).
3. The honest framing for expert reading is "this is what experts say and are seen to do", shown as a reveal, not "this is proven to work".
4. Three numbers in circulation should not be used: the "20% higher if you read figures first" blog figure (no source), the Wineburg sourcing percentages (not seen by me), and the three-pass time budgets presented as if measured.
# PART 2 — A4, A5, A6 (research papers)

How to read the tags: **full text** = the article body was on the page I opened; **abstract only** = I saw only the abstract or a repository record; **secondary summary** = I saw it described on another page (named); **not opened** = I never saw it and nothing below about it is verified. Every number below was seen on the URL given next to it. Where a page was fetched through the summarising tool, I asked for the phrase that holds each number and report only numbers that came back inside such a phrase.

Access notes that matter for trust: PubMed Central pages returned a robot check for every request, so no PMC page was read. Springer pages opened after a cookie redirect. PDFs could not be read at all (the tool returned raw bytes), so any paper that exists only as a PDF is "not opened" unless an HTML page was found.

---

## A4. Multiple-document comprehension and sourcing

### A4.1 The documents model (Perfetti, Rouet & Britt)
- **Claim:** A good reader of several documents builds two things: a picture of the situation, and a map of who said what and how the sources relate ("source–content links").
- **Best sources:** Perfetti, Rouet & Britt 1999, "Toward a theory of documents representation" (book chapter) — **not opened**. Britt, Perfetti, Sandak & Rouet 1999 — **not opened**. Described in the introduction of Braasch et al. 2012 (https://link.springer.com/article/10.3758/s13421-011-0160-6) — **secondary summary**.
- **Design and sample:** It is a theory, not an experiment.
- **Key numbers:** None.
- **Replication status:** A framework cannot replicate or fail. Its testable predictions are the findings below (A4.2 to A4.5).
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS (as a model). Use it as the organising idea, not as a result.
- **Game note:** Not a game on its own.

### A4.2 Discrepancy makes readers notice and remember the source (D-ISC)
- **Claim:** When two sources say opposite things, readers look at the sources more and remember who said what better than when the sources agree.
- **Best sources:**
  - Braasch, Rouet, Vibert & Britt 2012, Memory & Cognition 40, 450–465, DOI 10.3758/s13421-011-0160-6 — **full text** (https://link.springer.com/article/10.3758/s13421-011-0160-6; the page text was cut after the General Discussion).
  - Rouet, Le Bigot, de Pereyra & Britt 2016, Reading and Writing 29, 1549–1570, DOI 10.1007/s11145-016-9625-0 — **abstract only** (https://link.springer.com/article/10.1007/s11145-016-9625-0).
  - Saux, Britt, Le Bigot, Vibert, Burin & Rouet 2017, Memory & Cognition 45(1), 151–167, DOI 10.3758/s13421-016-0644-5 — **secondary summary** (web-search result summary of the abstract; the article page was not opened).
  - Braasch & Bråten 2017, Educational Psychologist (the D-ISC model paper) — **not opened**.
- **Design and sample:** Braasch 2012: French psychology undergraduates read short two-sentence news reports in which two sources either agreed or contradicted each other. Exp 1: 25 recruited, 24 analysed, with eye tracking. Exp 2: 56 recruited, 55 analysed, no eye tracking. Within-person: each reader saw both kinds of story.
- **Key numbers (all from the Springer full-text page of Braasch 2012):**
  - Exp 1 cued recall of sources: discrepant M = 4.88 (SD 2.15) vs consistent M = 3.38 (SD 1.97), t1(23) = 3.12, p < .01, d = 0.73.
  - Exp 1 eye movements: more fixations on the first source in discrepant stories, t1(23) = 4.62, d = 0.67; longer gaze on it, t1(23) = 5.00, d = 0.74. The effect showed up in re-reading, not first-pass reading, and the by-items tests on gaze time were not significant.
  - Exp 2 sources recalled: discrepant M = 2.56 vs consistent M = 2.14, p < .05.
- **Replication status:** Rouet et al. 2016 abstract: "Experiment 3 replicated Braasch et al.'s finding" on source recall, with American and French students in Exps 1–2 (abstract only; no numbers seen). Saux et al. 2017: discrepancies improved source memory in both experiments (secondary summary). **All of these share authors (Rouet, Britt) with the original.** I found no fully independent direct replication and no registered report. I found no published failure either.
- **Verdict:** HELD UP IN PART. The basic effect (better source memory when sources disagree) has been repeated several times, but by one connected group of labs, with short artificial texts and small samples. Whether it holds for real papers or long documents is not shown.
- **Game note:** Yes, a clean 3–4 minute within-person game. Show 8 two-line "reports" (Source A says X, Source B says Y). Half agree, half contradict. Then a surprise test: "who said this?" Two conditions: agreeing pairs vs contradicting pairs. Expect better source memory for contradicting pairs.

### A4.3 Teaching sourcing with contrasting cases (Braasch et al. 2013)
- **Claim:** Students who compare a good and a poor example of how someone evaluated documents later pay more attention to source features than students taught as usual.
- **Best sources:** Braasch, Bråten, Strømsø, Anmarkrud & Ferguson 2013, Contemporary Educational Psychology 38(3), 180–195, DOI 10.1016/j.cedpsych.2013.03.003 — **secondary summary** (web-search result summary of the abstract; the two pages I tried returned a robot check; ERIC had no record).
- **Design and sample:** Secondary school students; a classroom activity comparing two student "protocols" vs usual teaching. Sample size not seen.
- **Key numbers:** None seen. Could not verify any.
- **Replication status:** I found no direct replication. It is one of the 18 studies in Brante & Strømsø's review and one of the studies behind the meta-analysis in A4.5.
- **Verdict:** HELD UP IN PART — a single classroom study whose direction agrees with the pooled evidence in A4.5; the specific "contrasting cases" method has not been separately replicated as far as I could find.
- **Game note:** Possible but slow: show two short think-aloud transcripts (one checks author and date, one does not) and ask which is better and why; then a transfer task. Hard to fit in 5 minutes with a control condition.

### A4.4 Sourcer's Apprentice (Britt & Aglinskas 2002)
- **Claim:** Students do not attend to source information on their own, and a computer tutor that drills sourcing and corroboration improves it more than normal class work.
- **Best sources:** Britt & Aglinskas 2002, Cognition and Instruction 20(4), 485–522 — **abstract only** (ERIC record EJ665019, https://api.ies.ed.gov/eric/ ; the tool paraphrased the abstract rather than quoting it).
- **Design and sample:** Three studies with high school and college students reading history documents. Exps 2A and 2B compared the tutor with regular classroom activity; Exp 3 compared it with a textbook-style version of the same content (this split is from a web-search summary of the abstract).
- **Key numbers:** None seen.
- **Replication status:** Internal replication across the paper's own studies. Later sourcing interventions by other groups point the same way (A4.5). No direct replication of the tutor itself found.
- **Verdict:** HELD UP IN PART — the general claim (sourcing can be taught, and is not spontaneous) is supported by the pooled evidence; this tool's own numbers I could not check.
- **Game note:** The tutor's core task can be a game: given a short document header, fill in "who wrote it, when, what kind of document, why" before you may read the body. Conditions: prompted-to-source vs read-freely, then a "which document said this?" test.

### A4.5 Do sourcing interventions work overall? (review and meta-analysis)
- **Claim:** Teaching students to evaluate sources improves their sourcing on the tests used, with a moderate average effect that varies a lot from study to study.
- **Best sources:**
  - Brante & Strømsø 2018, Educational Psychology Review 30, 773–799, DOI 10.1007/s10648-017-9421-7 — **abstract only** (https://link.springer.com/article/10.1007/s10648-017-9421-7).
  - Fendt, Muth & Edelsbrunner 2025, "Judging a text by its author: A meta-analysis of interventions to foster source credibility assessment", Learning and Individual Differences 124, 102782, DOI 10.1016/j.lindif.2025.102782 — **abstract only** (repository record https://epub.ub.uni-muenchen.de/129131/; the PDF itself could not be read).
- **Design and sample:** Brante & Strømsø: narrative review of "18 intervention studies in educational settings"; no pooled effect size is given in the abstract. Fendt et al.: meta-analysis of "64 controlled experimental studies" covering four kinds of training (historical thinking, multiple-document literacy, sourcing, lateral reading).
- **Key numbers (Fendt et al., from the repository abstract):** overall g = 0.42, p < .001 (the page prints "g=042", which I read as 0.42); 95% prediction interval [−0.33, 1.17]. Lateral reading had the largest effects (no number in the abstract). Brante & Strømsø abstract: "None of the studies measured how students search for source features or specifically which features they attend to."
- **Replication status:** This is the pooled evidence. The wide prediction interval means a new study could find anything from a small negative to a large positive effect. I could not see the publication-bias analysis or follow-up results (full text not readable).
- **Verdict:** HELD UP IN PART — on average training helps on the measured tasks; durability and transfer to real behaviour are not established (see A4.7 for one large study where the gain was gone after two weeks).
- **Game note:** Not a single paradigm.

### A4.6 Experts read laterally; students and even historians read vertically (Wineburg & McGrew 2019)
- **Claim:** Professional fact checkers judge an unfamiliar website by leaving it and checking what others say about it; historians and students stay on the page and are fooled by its looks.
- **Best sources:** Wineburg & McGrew 2019, Teachers College Record 121(11), DOI 10.1177/016146811912101102 — **secondary summary** (web-search result summary of the abstract and of the Stanford news story; the Sage page, the Stanford news page and SSRN all refused the request, and the PDF copy could not be read). The Stanford repository record (https://purl.stanford.edu/yk133ht8603) was opened and shows only the first line of the abstract.
- **Design and sample:** Think-aloud observation of 45 people: 10 PhD historians, 10 professional fact checkers, 25 Stanford undergraduates, evaluating live websites (numbers from the search-result summary of the abstract, not from a page I opened).
- **Key numbers:** None verified. The well-known percentages for each task are in the paper and I did not see them.
- **Replication status:** This is a small descriptive expert–novice study, not an experiment. It has not been directly replicated with new fact checkers as far as I could find. The claim that students rarely read laterally is backed by much larger data: Breakstone et al. 2021 (Educational Researcher 50(8), 505–515, DOI 10.3102/0013189X211017495 — **abstract only**, https://purl.stanford.edu/cz440cm8408): 3,446 US high school students, six tasks on the live internet; "96% never learned" about a climate site's ties to the fossil fuel industry; "Two-thirds were unable to distinguish" news stories from ads; "Over half believed" an anonymous Facebook video was strong evidence of voter fraud. Brodsky et al. 2021 (below) found only 7.0% of first-year college students scored the top lateral-reading mark on at least one pretest problem.
- **Verdict:** HELD UP IN PART. "Students almost never read laterally" is well supported by large samples. "Fact checkers beat historians" rests on one study of 10 + 10 people.
- **Game note:** Yes, as a demonstration: show a polished-looking page from an invented organisation with a "search the web about this organisation" button that most players will not press. Conditions: page-only judgement vs judgement after the one-click lateral check.

### A4.7 Lateral reading can be taught (field studies and replications)
- **Claim:** A few lessons on lateral reading make students more likely to check a source elsewhere and to judge it correctly, at least on a test given soon after.
- **Best sources:**
  - Wineburg, Breakstone, McGrew, Smith & Ortega 2022, Journal of Educational Psychology, "Lateral reading on the open Internet: A district-wide field study in high school government classes" — **abstract only** (https://cor.inquirygroup.org/research/lateral-reading-on-the-open-internet) plus **secondary summary** (Stanford GSE news, https://ed.stanford.edu/news/it-doesn-t-take-long-learn-how-spot-misinformation-online-stanford-study-finds). SSRN copy refused.
  - Brodsky et al. 2021, Cognitive Research: Principles and Implications 6, 23, DOI 10.1186/s41235-021-00291-4 — **full text** (https://link.springer.com/article/10.1186/s41235-021-00291-4; tables 4–9 were not visible, and the last third of the page was not read).
  - Axelsson, Guath & Nygren 2021, Future Internet 13(3), 60, DOI 10.3390/fi13030060 — **full text** (https://www.mdpi.com/1999-5903/13/3/60/htm).
  - McGrew, Smith, Breakstone, Ortega & Wineburg 2019, British Journal of Educational Psychology, "Improving university students' web savvy" — **secondary summary** (web-search summary of the abstract: n = 67, four course sections, two 75-minute lessons, treatment group more likely to gain).
  - Breakstone et al. 2021, HKS Misinformation Review, DOI 10.37016/mr-2020-56 (online course) — **not opened** (PDF unreadable).
  - McGrew et al. 2018 (Theory & Research in Social Education); McGrew 2020 (Computers & Education); Kohnen, Mertens & Boehm 2020 (middle schoolers) — **not opened**.
  - Oswald, Kozyreva, Herzog, Nickl & Hertwig 2026, Psychological Science 37(8), 527–539, "Boosting Media Literacy Using Lateral Reading and Online Search Interventions", DOI 10.1177/09567976261453813 — **abstract only** (Europe PMC record, https://www.ebi.ac.uk/europepmc/webservices/rest/search?query=TITLE%3A%22Boosting%20Media%20Literacy%20Using%20Lateral%20Reading%22&resultType=core&format=json; the journal pages refused the request).
- **Design and sample:**
  - Wineburg 2022: cluster-randomised by classroom, about 500 students in the six high schools of one urban Midwestern district; six 50-minute lessons vs the usual government curriculum (Stanford news page).
  - Brodsky 2021: N = 230 first-year students, 136 in five instructed sections and 94 in four control sections, instructor-matched. **Not randomised.**
  - Axelsson 2021: Swedish upper secondary students, two experiments (stated 90 and 119), a short online tutorial with feedback; Exp 1 randomly assigned.
- **Key numbers:**
  - Wineburg 2022 (Stanford news page): students were "twice as likely to spot questionable websites"; they still earned only about half the possible points. Abstract: students in experimental classrooms "grew significantly". No effect size seen.
  - Brodsky 2021 (Springer full text): pretest mean score 1.21 (instructed) vs 1.22 (control) on a 0–4 scale; posttest 2.22 (SD 0.92) vs 1.15 (SD 0.30). At posttest "83 or 61.0% of students in DPI sections" scored the top mark on at least one problem; at pretest it was 5.9% (instructed) and 8.5% (control). Self-reported lateral reading barely differed (3.45 vs 3.25 on 1–5): students "overestimate the extent to which they actually engaged in lateral reading".
  - Axelsson 2021 (MDPI full text): Exp 1 — the gain from pretest to posttest did NOT differ between groups (t(85.51) = 0.30, p = 0.77), because the control group also improved just by taking the test; posttest scores did differ (t(82.87) = 2.76, p = 0.007; d = 0.58). Exp 2 — posttest difference t(112.6) = 3.59, p < 0.001; d = 0.65. The transfer item showed no group difference in Exp 1. "Four out of six items were false", so a sceptical guesser could score well.
  - Meta-analysis (Fendt et al. 2025, A4.5): lateral reading was the most effective of four kinds of source training (abstract only, no separate number seen).
- **Replication status and criticisms:**
  - Replicated in direction by several groups in several countries (US school district, US college, Sweden), and by a meta-analysis.
  - Durability is the weak point. Oswald et al. 2026 (nationally representative randomised study of German adults, "N = 2,666", abstract): "Both interventions showed small improvements in discernment"; at the two-week follow-up "differences between the intervention and control groups were no longer statistically distinguishable"; "We found no evidence of backfire effects"; "lateral reading reduced trust in untrustworthy sources". Brodsky et al. say in their own limitations that it is unknown "whether improvements in lateral reading are maintained over time".
  - A caution about "just search it": Aslett, Sanderson, Godel, Persily, Nagler & Tucker 2024, Nature 625, 548–556, DOI 10.1038/s41586-023-06883-y — **full text, first part only** (https://www.nature.com/articles/s41586-023-06883-y; the page was cut in the Methods). Five experiments (Study 1: 3,006 US respondents recruited; Study 2: 4,252; Study 3: 4,042; Study 4: 1,130; Study 5: 1,677). Searching online to check a false article raised the probability of rating it true by 0.057 (Study 1, "a 19% increase"), 0.071 (Study 2, "a 22% increase"), 0.066 (Study 3), 0.067 (Study 4) and 0.107 (Study 5). The effect appeared for people whose searches returned low-quality sites; "77% of search queries that used the headline or URL" of the false article returned at least one unreliable link, against 21% of other queries. This is about pasting the claim into a search box, not about checking who is behind a source, so it limits lateral reading rather than contradicting it — and it tells you what to teach: do not search the headline itself.
  - Most outcome tests were written by the same teams that wrote the lessons, and several studies were not randomised.
- **Verdict:** HELD UP IN PART. Short-term gain on source-checking tasks: yes, repeatedly. Lasting change in behaviour: not shown, and one large randomised study found it gone in two weeks.
- **Game note:** Yes. Round 1: rate the trust of 3 pages from the page alone. Then a 30-second tip ("open a new tab; ask who is behind it"). Round 2: rate 3 new pages with a simulated side panel of "what other sites say". Compare accuracy and time before and after. A before/after game cannot separate the tip from practice (Axelsson's control group improved with no teaching at all) — say so on the results screen.

---

## A5. Reading graphs and data figures

### A5.1 Shah & Hoeffner's review: what makes a graph easy or hard
- **Claim:** How well a graph is understood depends on three things: its visual form, the reader's knowledge of graphs, and the reader's knowledge and expectations about the content.
- **Best sources:** Shah & Hoeffner 2002, Educational Psychology Review 14, 47–69, DOI 10.1023/A:1013180410169 — **abstract only** (https://link.springer.com/article/10.1023/A:1013180410169).
- **Design and sample:** Narrative review, no pooled numbers.
- **Key numbers:** None. The abstract names the factors ("format, animation, color, use of legend, size") and says it "provides a set of guidelines for the presentation of graphs to students". I did not see the guidelines themselves.
- **Replication status:** A review; its individual claims are A5.2 and A5.3 below.
- **Verdict:** ADVICE ONLY as a whole (a narrative review, no meta-analysis). Specific findings inside it are judged separately.
- **Game note:** Not a game itself.

### A5.2 In a line graph, readers see the x–y trend and miss the third variable (Shah & Carpenter 1995)
- **Claim:** In a line graph of three variables, people read off the relation between x and y for each line, and find it hard to say how the variable shown by the separate lines (z) relates to y.
- **Best sources:** Shah & Carpenter 1995, Journal of Experimental Psychology: General 124(1), 43–61, DOI 10.1037/0096-3445.124.1.43 — **secondary summary** (web-search result quoting the abstract from a citation database; the DOI was seen only there; APA page not opened; Europe PMC had no record under the title).
- **Design and sample:** Viewers described or interpreted line graphs of three continuous variables and judged whether two successive graphs showed the same data. Sample sizes not seen.
- **Key numbers:** None seen.
- **Replication status:** Follow-on work by Peebles & Ali (Huddersfield) on three-variable bar and line graphs reports that non-experts make more errors with line graphs than bar graphs, and that experts do equally well with both (Frontiers in Psychology 2015, DOI 10.3389/fpsyg.2015.01673) — **secondary summary** (web-search summaries; not opened). That is consistent with lines pulling attention to the x–y pattern. No direct replication and no failure found.
- **Verdict:** HELD UP IN PART — consistent later work from one other lab, but I could not read any of the numbers. Treat as plausible, not proven.
- **Game note:** Yes. Show the same 2×3 data once with variable A on the x-axis and once with variable B on the x-axis. Ask one question about the effect of A and one about the effect of B. Conditions: question matches the x-axis variable vs question is about the legend variable. Measure time and accuracy.

### A5.3 Bars invite comparisons, lines invite trends (Zacks & Tversky 1999)
- **Claim:** Shown the same data, people describe a bar graph as "A is higher than B" and a line graph as "it goes up from A to B", even when a trend makes no sense.
- **Best sources:** Zacks & Tversky 1999, Memory & Cognition 27(6), 1073–1079, DOI 10.3758/BF03201236 — **abstract only** (https://link.springer.com/article/10.3758/BF03201236).
- **Design and sample:** "three experiments—two examining comprehension and one production". Sample sizes not in the abstract.
- **Key numbers:** None seen.
- **Replication status:** Internally replicated across the paper's three experiments. Widely used as a premise by later graph researchers (Peebles & Ali; Shah & Hoeffner cite it). I did not find a direct independent replication or a failure. In Correll, Bertini & Franconeri 2020 (A5.6), bar versus line made no difference to a different judgement (how big the change looks), F(1,38) = 0.5, p = 0.50 — so "bars and lines are read differently" should not be stretched to every judgement.
- **Verdict:** HELD UP IN PART — repeated inside the original paper and never contradicted that I could find, but no independent direct replication located and no numbers read.
- **Game note:** Yes, very easy and fast. Show two data points (for example height of 10-year-olds and 12-year-olds, or of women and men) as bars or as a line; ask the player to type one sentence. Code for trend words ("increases", "goes up") vs comparison words ("more than", "higher"). Conditions: bar vs line. The funny case is the line for a category variable ("the more male a person is, the taller").

### A5.4 Within-the-bar bias (Newman & Scholl 2012)
- **Claim:** When a bar shows a mean, people judge a value that falls inside the bar as more likely than a value the same distance outside it.
- **Best sources:**
  - Newman & Scholl 2012, Psychonomic Bulletin & Review 19, 601–607, DOI 10.3758/s13423-012-0247-5 — **full text** (https://link.springer.com/article/10.3758/s13423-012-0247-5).
  - Pentoney & Berger 2016, The American Statistician 70(2), 215–220, DOI 10.1080/00031305.2016.1141706 — **abstract only** (https://ideas.repec.org/a/taf/amstat/v70y2016i2p215-220.html).
  - Correll & Gleicher 2014, IEEE TVCG 20(12), 2142–2151, DOI 10.1109/TVCG.2014.2346298 — **abstract only** (Europe PMC record).
  - Okan, Garcia-Retamero, Cokely & Maldonado 2018, "Biasing and debiasing health decisions with bar graphs" (QJEP) — **secondary summary** (web-search summary; both PDF copies unreadable).
  - Kang, Ji, Yun & Han 2021, i-Perception 12(1), DOI 10.1177/2041669520987254 — **abstract only** (Europe PMC record).
  - Kerns & Wilmer 2021, Journal of Vision 21(12):17, DOI 10.1167/jov.21.12.17 — **abstract only** (Europe PMC record). Note: the brief's "Kang et al. 2021" may mean either of the last two.
- **Design and sample (Newman & Scholl, full text):** Six studies. A bar shows a mean; rate on a 9-point scale how likely a given value is. Exp 1: 76 undergraduates on paper. Exp 2: 161 adults on a commuter ferry. Exp 3: 236 adults online. Exp 4: 259 online. Exp 5: 201 online, within-person. Exp 6: 270 online, a decision task.
- **Key numbers (Newman & Scholl, Springer full text):**
  - Exp 1: inside the bar M = 5.05 vs outside M = 3.00, t(74) = 3.06, p = .003.
  - Exp 3: for the same value, 7.17 when it lay inside the bar vs 5.68 when outside, t(117) = 2.76; and 6.83 vs 4.42, t(115) = 4.52.
  - Exp 5 (within-person): 7.07 vs 6.35, t(98) = 3.37; 6.78 vs 5.82, t(101) = 3.62. But "73% of the participants did rate the points as equally likely" — the bias is carried by about a quarter of people.
- **Replication status:**
  - Pentoney & Berger abstract: viewers "typically report higher likelihoods for values within a bar"; "bias was eliminated when participants were presented with only a confidence interval and no bar". Replicates and removes it.
  - Correll & Gleicher: crowd-sourced experiments; the abstract says the encoding "significantly changes how viewers make decisions about uncertain data" and recommends gradient and violin plots. The specific within-the-bar result is in the paper body, which I did not read.
  - Okan et al.: the bias "systematically affected" judgements about blood glucose treatments; people with higher graph literacy showed the largest bias; dot plots helped (search summary only).
  - Kang et al. 2021 abstract: starts from the bias and tests fixes; "cumulative bars reduced bias, but the other methods did not"; an instruction to judge from a dot at the bar end reduced it.
  - Kerns & Wilmer 2021 abstract: a related, larger error — treating a mean bar as if the data stop at the bar tip — seen "in about one in five persons".
  - I found no published failure to replicate.
- **Verdict:** HELD UP. Replicated by at least three independent groups in psychology, statistics education and visualisation. The honest size: a modest shift in average ratings, produced by a minority of viewers.
- **Game note:** Yes, ideal. Show one bar with a mean (and error bars). Ask "how likely is a value of X?" for a point just inside and a point equally far outside (slider 1–9). Then repeat with a dot-and-whisker plot. Conditions: bar vs dot plot (or inside vs outside). Class data will show most people answering "equal" and a minority biased, as in Exp 5.

### A5.5 Error bars and confidence intervals are misread, by researchers too
- **Claim:** Many researchers cannot say when two means with error bars differ significantly, mix up standard-error bars and confidence intervals, and endorse wrong statements about what a confidence interval means.
- **Best sources:**
  - Belia, Fidler, Williams & Cumming 2005, Psychological Methods 10(4), 389–396, DOI 10.1037/1082-989x.10.4.389 — **abstract only** (Europe PMC record).
  - Hoekstra, Morey, Rouder & Wagenmakers 2014, Psychonomic Bulletin & Review 21, 1157–1164, DOI 10.3758/s13423-013-0572-3 — **full text** (https://link.springer.com/article/10.3758/s13423-013-0572-3).
  - Cumming & Finch 2005, American Psychologist 60(2), 170–180, DOI 10.1037/0003-066X.60.2.170 — **not opened** (citation seen in a Europe PMC result list). Cumming 2009, Statistics in Medicine 28(2), 205–220, DOI 10.1002/sim.3471 — **abstract only** (Europe PMC).
  - Lyu, Xu, Zhao, Zuo & Hu 2020, Journal of Pacific Rim Psychology 14, e6, DOI 10.1017/prp.2019.28 — **full text** (https://www.cambridge.org/core/product/D1520CFBFEB2C282E93484057D84B6C6/core-reader; table values are images and were not read).
  - García-Pérez & Alcalá-Quintana 2016, Frontiers in Psychology 7, 1042, DOI 10.3389/fpsyg.2016.01042 — **abstract only** (Europe PMC). Miller & Ulrich 2016, Psychonomic Bulletin & Review 23(1), 124–130, DOI 10.3758/s13423-015-0859-7 — **abstract only** (Europe PMC).
- **Design and sample:**
  - Belia: authors of journal articles in psychology, behavioural neuroscience and medicine moved one of two means on a web page until they judged the two "just statistically significantly different (p < .05)"; "473 respondents".
  - Hoekstra: 442 bachelor students, 34 master students, 120 researchers judged six statements about a 95% CI true or false; "all of which were incorrect".
  - Lyu: 1,479 Chinese researchers and students across fields, four statements each on p values and CIs.
- **Key numbers:**
  - Belia (abstract): "many leading researchers have severe misconceptions about how error bars relate to statistical significance, do not adequately distinguish CIs and SE bars". No percentages in the abstract.
  - Hoekstra (full text): mean number of the six false statements endorsed was 3.51 (first-years), 3.24 (master students), 3.45 (researchers). "Only 8 first-year students (2 %), no master students, and 3 postmasters researchers (3 %)" rejected all six.
  - Lyu (full text): "93% of respondents committed at least one error when interpreting CIs"; no difference by degree level.
  - The correct rule of eye (Cumming 2009 abstract): two 95% CIs on independent means that just touch give "p is about 0.01"; they can overlap by about half of one arm before p reaches 0.05.
- **Replication status:** Replicated across countries and fields (Netherlands, China; Spain in García-Pérez). **Contested in its reading:** Miller & Ulrich argue of Hoekstra et al. that "their data do not substantiate this conclusion" and that the paper's own account of the correct interpretation is misleading. García-Pérez & Alcalá-Quintana re-analysed and re-ran the survey with two added correct items and dispute that the misreading is the same across groups ("Master students were distinctively more prone to endorsing correct items"). The dispute is about how to score a true/false survey in which every statement is false, not about whether people struggle.
- **Verdict:** HELD UP IN PART. That readers, including researchers, misjudge error-bar overlap and endorse wrong CI statements is repeated. The headline "97–98% of everyone gets it wrong" depends on an all-false questionnaire and is contested.
- **Game note:** Yes — Belia's task is already a game. Two means with error bars; drag one until they are "just significantly different". Conditions: bars labelled 95% CI vs bars labelled SE. Score against the correct gap (for independent 95% CIs, overlap of about half an arm; for SE bars, a gap of about one bar — take this second figure from Cumming & Finch 2005 before using it; I did not see it on a page). A second mini-game: six true/false statements about a CI — but include some true ones, given the criticism above.

### A5.6 A y-axis that does not start at zero makes differences look bigger
- **Claim:** Cutting the bottom off the y-axis makes people judge the same difference as larger, and warnings or break marks do not remove the effect.
- **Best sources:**
  - Yang, Vargas Restrepo, Stanley & Marsh 2021, Journal of Applied Research in Memory and Cognition 10(2), 298–311, DOI 10.1016/j.jarmac.2020.10.002 — **abstract only** (https://scholars.duke.edu/publication/1474486).
  - Correll, Bertini & Franconeri 2020, CHI 2020, arXiv 1907.02035 — **full text** (https://ar5iv.labs.arxiv.org/html/1907.02035).
  - Pandey, Rall, Satterthwaite, Nov & Bertini 2015, CHI 2015, pp. 1469–1478, DOI 10.1145/2702123.2702608 — **secondary summary** (web-search summary; not opened).
- **Design and sample:** Yang: five studies with online adults and PhD students. Correll: three within-person experiments on Prolific (40, 32 and 25 participants); bar and line charts with the axis starting at 0%, 25% or 50% of the range; rate how severe the change is on a 1–5 scale.
- **Key numbers:**
  - Yang (abstract): "with 83.5% of participants across these 5 studies showing a truncation effect"; it persisted after an explanatory warning; graph literacy did not predict its size; PhD students in quantitative and humanities fields both showed it.
  - Correll (full text): Exp 1 truncation effect F(2,76) = 89, p < 0.0001; no bar-versus-line difference, F(1,38) = 0.5, p = 0.50. Exp 2: broken-axis and gradient-bottom bars did not differ reliably from plain bars, F(2,60) = 3.1, p = 0.05. Exp 3: perceived severity still shifted, F(1,20) = 11, p = 0.003, although people could read the values accurately; 21 of 25 answered a check item on axis truncation correctly.
- **Replication status:** Three independent groups (NYU 2015, Duke 2021, Tableau/Northwestern 2020), different tasks, same direction. No failure found. Correll et al. add a caution on the advice, not the effect: starting at zero is not always right, because it can hide a real change.
- **Verdict:** HELD UP.
- **Game note:** Yes, ideal. Two bars (say 96 and 98). Half the trials start the axis at 0, half at 95. Ask "how different are these?" on a 1–7 slider, same numbers each time. Then show the warning and run it again to show the effect stays.

---

## A6. Statistical reading traps

### A6.1 p values are misread by students and by their teachers
- **Claim:** Most students and a large share of researchers agree with at least one false statement about what a significant p value means (for example "it is the probability that the null hypothesis is true").
- **Best sources:**
  - Lyu, Xu, Zhao, Zuo & Hu 2020, Journal of Pacific Rim Psychology 14, e6, DOI 10.1017/prp.2019.28 — **full text** (Cambridge core reader, URL in A5.5).
  - Badenes-Ribera, Frias-Navarro, Iotti, Bonilla-Campos & Longobardi 2016, Frontiers in Psychology 7:1247, DOI 10.3389/fpsyg.2016.01247 — **full text** (https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2016.01247/full; table values were reported by the tool without a quotable sentence, so I give only the numbers that came with a quoted sentence).
  - Haller & Krauss 2002, Methods of Psychological Research Online 7(1), 1–20 — **abstract only** (https://epub.uni-regensburg.de/34338/; abstract cut short, no numbers).
  - Gigerenzer 2018, "Statistical rituals: The replication delusion and how we got there", Advances in Methods and Practices in Psychological Science, DOI 10.1177/2515245918771329 — **secondary summary** (web-search summary of the abstract; journal and repository pages refused).
  - Oakes 1986 (book, Statistical Inference) — **not opened**. Lyu et al. 2018 (Frontiers in Psychology) — **not opened**.
- **Design and sample:** Lyu 2020: 1,479 Chinese researchers and students (759 saw a significant result, 720 a non-significant one), four true/false statements about a p value. Badenes-Ribera 2016: 164 academic psychologists (134 Italian, 30 Chilean), eight false statements. Haller & Krauss: six false statements given to German psychology students, researchers and statistics instructors.
- **Key numbers:**
  - Lyu 2020 (full text): "89% of respondents had at least one error when interpreting a p value". "The percentage of misinterpretation failed to show differences across educational attainment." Mean confidence in answers was above 3.8 out of 5.
  - Badenes-Ribera 2016 (full text): on the replication item "the majority of the participants (87.80%) correctly evaluated the false statement"; the paper says the same item had "65.3% of correct answers" in Spain and "51% of correct answers" in Haller & Krauss's German sample.
  - Gigerenzer 2018 (search summary of the abstract, not a page I opened): reviews studies with 839 academic psychologists and 991 students; in every study the majority, 56%–97%, showed at least one of the delusions. Treat these as unverified.
  - Haller & Krauss's and Oakes's own percentages: **could not verify**; not on any page I opened.
- **Replication status:** The survey has been repeated in at least five countries (UK, Germany, Spain, Italy/Chile, China) over 30 years with the same qualitative result. The rate varies a lot by item and by sample: the inverse-probability items are the worst; the Italian/Chilean academics did much better than the German students. As with the CI survey (A5.5), most versions use only false statements, which pushes the "at least one error" count up.
- **Verdict:** HELD UP (that the misreadings are common and survive training). The exact percentage is not a stable number.
- **Game note:** Yes. Show "t-test, p = .01" and six statements; mark each true or false. Two conditions are hard here; better: the same question once in the p-value wording and once as a plain-frequency story ("of 100 true-null experiments, how many would give a result this extreme?"), to compare error rates.

### A6.2 Base-rate neglect and natural frequencies
- **Claim:** People solve "what is the chance I have the disease given a positive test" problems far more often when the numbers are given as counts of people (natural frequencies) than as percentages — but most still fail.
- **Best sources:**
  - McDowell & Jacobs 2017, Psychological Bulletin 143(12), 1273–1312, DOI 10.1037/bul0000126 — **abstract only** (Europe PMC record).
  - Weber, Binder & Krauss 2018, Frontiers in Psychology 9:1833, DOI 10.3389/fpsyg.2018.01833 — **full text** (https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2018.01833/full).
  - Gigerenzer & Hoffrage 1995, Psychological Review — **not opened**.
- **Design and sample:** McDowell & Jacobs: meta-analysis, "35 articles representing 226 performance estimates". Weber et al.: N = 180 University of Regensburg students, each solved one problem in probability format and one in natural-frequency format.
- **Key numbers:**
  - Meta-analysis, as reported in the Weber et al. abstract: natural frequencies "increases performance rates to 24% compared to only 4%" for the probability format. (The McDowell & Jacobs abstract itself gives no percentages.)
  - Meta-analysis abstract: short menu formats and visual aids "demonstrated some of the strongest moderation effects, improving performance for both" formats.
  - Weber et al. (full text): 36% correct with natural frequencies vs 20% with probabilities; "almost half of participants (49%) nevertheless chose to apply probabilities for their calculations" even when given frequencies.
- **Replication status:** One of the most replicated effects in judgement research: 35 articles over 20 years, pooled. No failure of the basic direction. What is contested is the explanation (evolved frequency-counting vs making the nested sets visible), and the effect size depends strongly on format, scoring and sample.
- **Verdict:** HELD UP. With the honest caveat in the title of Weber et al.: frequencies help, yet about three in four still get it wrong.
- **Game note:** Yes, ideal within-person game. One problem as "1% have the disease, the test catches 80%, false alarm 9.6%"; a matched problem as "10 of 1,000 have it; 8 of those 10 test positive; 95 of the 990 healthy also test positive". Player types the answer. Conditions: probability format vs natural-frequency format, order balanced. The meta-analysis notes that seeing both formats affects performance, so balance the order and show results by which came first.

### A6.3 Spin in abstracts: common, and its effect on readers is not settled
- **Claim:** (a) Abstracts of trials with non-significant main results often present the treatment as working. (b) Reading the spun abstract makes readers rate the treatment as more beneficial.
- **Best sources:**
  - Boutron, Dutton, Ravaud & Altman 2010, JAMA 303(20), 2058–2064, DOI 10.1001/jama.2010.651 — **abstract only** (Europe PMC).
  - Chiu, Grundy & Bero 2017, PLoS Biology 15(9): e2002173, DOI 10.1371/journal.pbio.2002173 — **full text** (https://journals.plos.org/plosbiology/article?id=10.1371/journal.pbio.2002173; tables are images and were not read).
  - Boutron et al. 2014 (SPIIN), Journal of Clinical Oncology 32(36), 4120–4126, DOI 10.1200/jco.2014.56.7503 — **abstract only** (Europe PMC).
  - Boutron et al. 2019, BMC Medicine 17:105, DOI 10.1186/s12916-019-1330-9 — **abstract only** (Europe PMC).
  - Jankowski, Boutron & Clarke 2022, BMJ Open 12(4), e056503, DOI 10.1136/bmjopen-2021-056503 — **abstract only** (Europe PMC).
  - van Hoesel & Bakker, preprint 2025, DOI 10.31234/osf.io/rh9vg_v2 — **abstract only** (Europe PMC); a web-search result says it was published in Royal Society Open Science 13(1) in January 2026 — the journal page refused the request, so the published version is **not opened**.
  - A trial by Shinohara and colleagues among psychiatrists, said in a search-result summary of the van Hoesel paper to have found no effect — **not opened**; I could not find its record. The brief's "Khanpour Ardestani" paper: **not found, not opened**.
- **Design and sample:**
  - Boutron 2010: 616 reports of RCTs published in December 2006 screened; 72 with a non-significant primary outcome appraised.
  - SPIIN 2014: 300 clinicians randomised, 150 read a real cancer-trial abstract with spin, 150 the same abstract rewritten without it; rate the benefit of the treatment 0–10.
  - Boutron 2019: three trials of 300 patients/caregivers each (900 total), news stories with or without spin.
  - Jankowski 2022: 404 randomised, 297 completed; a made-up trial abstract with p = 0.04 or p = 0.06, with or without spin.
  - van Hoesel & Bakker: 190 clinicians and clinical researchers (99 with spin, 91 without), ten depression-trial abstracts.
- **Key numbers:**
  - Prevalence (Boutron 2010 abstract): spin in the abstract Conclusions of 42 of 72 reports (58.3%; 95% CI 46.1%–69.8%); in the title of 13 (18.0%). "More than 40% of the reports had spin in at least 2" main-text sections.
  - Prevalence across fields (Chiu 2017 full text): 35 reports reviewed; prevalence ranged from "9.7%" in one set of trial abstracts to "all (100%)" in another; industry funding was not associated with spin (risk ratio 1.08, 95% CI 0.87 to 1.34, seven reports covering 1,110 studies).
  - Effect on clinicians (SPIIN abstract): treatment rated more beneficial with spin, "mean difference, 0.71; 95% CI, 0.07 to 1.35; P = .030" on a 0–10 scale. A small effect with a confidence interval that nearly reaches zero.
  - Effect on patients (Boutron 2019 abstract): 7.5 vs 5.8 (difference 1.7 [1.0–2.3]); 7.6 vs 5.8 (1.8 [1.0–2.5]); 7.2 vs 4.9 (2.3 [1.4–3.2]); all p < 0.001. Large, and repeated three times — but these are news stories read by patients, not abstracts read by researchers.
  - Jankowski 2022 (abstract): "Statistical significance appears to have influenced readers' perception whatever the level of spin"; spin mattered only when the result was not significant.
  - van Hoesel & Bakker (preprint abstract): "no convincing support for an effect of spin", "posterior mean = 0.53, SE = 0.27, 95% CI [-0.01, 1.07]", Bayes factor 1.8 — so no convincing support for no effect either.
- **Replication status:** (a) Prevalence of spin: replicated in dozens of fields (35 reports in Chiu's review). (b) Effect on expert readers: one positive trial with a borderline result (SPIIN), one partly positive (Jankowski), one inconclusive (van Hoesel & Bakker), one reported null that I could not open (Shinohara). Effect on lay readers of news stories: three positive trials from the original group. Correction to the brief: Boutron's 2019 trials with patients DID find the effect; they are not a failure.
- **Verdict:** (a) Spin is common: HELD UP. (b) Spin changes what expert readers conclude from an abstract: CONTESTED — small at best. (c) Spin changes what lay readers conclude from news stories: HELD UP IN PART (three trials, one group).
- **Game note:** Yes, but be honest about (b). Two matched abstracts with the same non-significant result; one ends "the treatment is a promising option", one ends "the treatment was not better than control". Each player rates benefit 0–10 for one version of each of two abstracts. Then the better game: "find the spin" — highlight the sentence in the conclusion that the results table does not support.

### A6.4 The seductive allure of neuroscience explanations (text)
- **Claim:** Adding logically irrelevant neuroscience sentences to an explanation of a psychological finding makes people rate the explanation as better, especially bad explanations and especially non-experts.
- **Best sources:**
  - Weisberg, Keil, Goodstein, Rawson & Gray 2008, Journal of Cognitive Neuroscience 20(3), 470–477, DOI 10.1162/jocn.2008.20040 — **abstract only** (Europe PMC).
  - Weisberg, Taylor & Hopkins 2015, Judgment and Decision Making 10(5), 429–441, DOI 10.1017/S193029750000557X — **full text** (Cambridge page, URL: https://www.cambridge.org/core/journals/judgment-and-decision-making/article/deconstructing-the-seductive-allure-of-neuroscience-explanations/568C206CD761E70374975276BBF69737; last third not read).
  - Fernandez-Duque, Evans, Christian & Hodges 2015, Journal of Cognitive Neuroscience 27(5), 926–944, DOI 10.1162/jocn_a_00750 — **abstract only** (Europe PMC).
  - Rhodes, Rodriguez & Shah 2014, JEP: LMC 40(5), 1432–1440, DOI 10.1037/a0036844 — **abstract only** (Europe PMC).
  - Hopkins, Weisberg & Taylor 2016, Cognition 155, 67–76, DOI 10.1016/j.cognition.2016.06.011 — **abstract only** (Europe PMC).
  - Im, Varma & Varma 2017, British Journal of Educational Psychology, DOI 10.1111/bjep.12162 — **abstract only** (Europe PMC).
  - Bennett & McLaughlin 2024, Public Understanding of Science 33(3), DOI 10.1177/09636625231205005 — **abstract only** (Europe PMC records of the article and of its preprint, DOI 10.31234/osf.io/bcgdz).
  - Väth, von Petersdorff, Neumann, Mundry & Fischer 2024, Royal Society Open Science 11(12), 241120, DOI 10.1098/rsos.241120 — **abstract only** (Europe PMC).
  - Wilson, Lonergan, Nagel & Meier 2025, Cognition 254, 105941, DOI 10.1016/j.cognition.2024.105941 — **abstract only** (Europe PMC).
- **Design and sample:** The standard design is 2 (good vs circular explanation) × 2 (with vs without irrelevant neuroscience), rate satisfaction. Fernandez-Duque: 385 college students, four experiments. Weisberg 2015: three studies (abstract gives N = 322, 255, 159; the tool reported different counts from the Method sections, so treat the Ns as approximate). Im 2017: N = 320. Väth 2024: a classroom study plus a preregistered online study of 430.
- **Key numbers:**
  - Meta-analysis (Bennett & McLaughlin, preprint abstract on Europe PMC): 60 experiments, 13,088 participants, "Hedges' g = .25, CI = [0.18, 0.31]"; published abstract: "a mild but highly significant effect, with substantial heterogeneity". A web-search summary of the abstract adds evidence of publication bias, prediction interval [−0.22, 0.72], I² = 87.2%, stronger effects within-person than between, and stronger for text than for brain images — those four items were not on a page I opened.
  - Weisberg 2015 (full text) Study 1: mean rating with neuroscience 0.34 vs without 0.11; longer explanations were also rated higher, but length "does not fully explain" the effect. Study 2: people chose the good explanation on "72.0% of trials" when both had neuroscience, 63.5% when neither had, and only 51.7% when the bad one alone had it. Study 3: "adding technical jargon does not increase subjects' ratings" beyond plain neuroscience wording.
  - Fernandez-Duque (abstract): irrelevant neuroscience "increased the judged quality of the argument for both good and bad explanations"; brain images added nothing beyond the text; "Analytical thinking did not protect against the neuroscience bias."
  - Im 2017 (abstract): the effect appeared only when verbal neuroscience and a brain image were both present.
  - Väth 2024 (abstract): the irrelevant neuroscience lifted ratings "mostly in participants with less expertise"; in the classroom, students "rated good explanations without SNI the highest".
- **Replication status:** Replicated many times by independent groups and confirmed as a small effect by meta-analysis. The 2024 preregistered replication found it only weakly and mainly in novices. The broader "reductive allure" claim (Hopkins et al. 2016 — any more-basic science added to any field) FAILED in three preregistered tests: "we were unable to replicate this reductive allure effect" (Wilson et al. 2025).
- **Verdict:** HELD UP IN PART. Irrelevant neuroscience TEXT gives a small boost (about g = 0.25), strongest in novices and for bad explanations. The generalised "reductive allure" version: FAILED on preregistered replication.
- **Game note:** Yes. Four short explanations of everyday findings: two good, two circular; half with one added sentence of irrelevant brain talk. Rate each −3 to +3. Conditions: with vs without neuroscience. Use the within-person design (the search summary of the meta-analysis says it gives the stronger effect). Expect a small average difference — in a class of 100 it may be barely visible; say so.

### A6.5 Brain IMAGES make research look more convincing (McCabe & Castel 2008) — FAILED
- **Claim:** Putting a brain scan picture next to a science news article makes readers rate its reasoning as better.
- **Best sources:**
  - McCabe & Castel 2008, Cognition 107(1), 343–352, DOI 10.1016/j.cognition.2007.07.017 — **abstract only** (Europe PMC).
  - Michael, Newman, Vuorre, Cumming & Garry 2013, Psychonomic Bulletin & Review 20, 720–725, DOI 10.3758/s13423-013-0391-6 — **full text** (https://link.springer.com/article/10.3758/s13423-013-0391-6).
  - Hook & Farah 2013, Journal of Cognitive Neuroscience 25(9), 1397–1405, DOI 10.1162/jocn_a_00407 — **abstract only** (Europe PMC).
  - Schweitzer, Baker & Risko 2013, Cognition 129(3), 501–511, DOI 10.1016/j.cognition.2013.08.009 — **abstract only** (Europe PMC).
  - Farah & Hook 2013, Perspectives on Psychological Science 8(1), 88–90, DOI 10.1177/1745691612469035 — **abstract only** (Europe PMC).
- **Design and sample:** Michael et al.: ten replication experiments, "a total of 1,971 people", same article with or without a brain image. Hook & Farah: three studies, 988 participants. Schweitzer et al.: five experiments.
- **Key numbers (Michael et al., Springer full text):** meta-analytic "estimated raw effect size of 0.07, 95 % CI [0.00, 0.14]" against the "original raw effect size of 0.26, or 8.7 %". A brain image "exerted little to no influence".
- **Replication status:** Hook & Farah: "little evidence of neuroimaging's seductive allure". Schweitzer et al.: experiments 1–4 "find no evidence of a neuroimage bias"; in experiment 5 a bias "can be observed" only when people compare several kinds of picture side by side. Fernandez-Duque 2015: images added nothing beyond the text. Three independent groups, same answer.
- **Verdict:** FAILED. Show it as a failed finding. The contrast with A6.4 is the teaching point: the words do a little, the picture does almost nothing.
- **Game note:** Yes, as a "this one did not replicate" station: same article with and without a brain scan, rate agreement 1–4; class result should show no difference, next to the published 0.07.

### A6.6 The nonsense math effect (Eriksson 2012) — one study, never replicated
- **Claim:** Adding a meaningless equation to an abstract makes readers without a maths or science background rate the research as better.
- **Best sources:** Eriksson 2012, Judgment and Decision Making 7(6), 746–749 — **full text** (https://jbaron.org/journal/12/12810/jdm12810.html).
- **Design and sample:** 200 US adults on Mechanical Turk with a Master's (88%) or PhD (12%). Each rated two real abstracts 0–100; one of the two, at random, had an extra sentence with an irrelevant equation.
- **Key numbers (full text, Table 1 — rating advantage of the abstract with added maths, in points out of 100):** all participants 4.7 (SD 21.0), F(1,192) = 8.7, p = .004; maths/science/technology (N = 69) −1.3; medicine (N = 16) 3.0; humanities/social science (N = 84) 6.6; other, e.g. education (N = 31) 13.9. The condition × field interaction was not significant (p = .26).
- **Replication status:** I ran three searches for a replication, failed or successful, and found none. Nothing in the results was a replication of this study. The brief says failed or partial replications are reported: **I could not find or verify any.** Related evidence points both ways: technical jargon added no boost in Weisberg et al. 2015 Study 3 (A6.4), and the sister claim about trivial graphs and formulas failed to replicate (A6.7).
- **Verdict:** CONTESTED, leaning unproven: a single online study of 200 people, a 5-point effect on a 100-point scale, a non-significant interaction for the "only non-scientists" claim, no replication found in 14 years. Do not present it as established.
- **Game note:** Easy to build (two abstracts, one with a pasted equation, rate 0–100), and a first-year engineering class is exactly the group in which the original found nothing. Only worth running if labelled "one study, not replicated — let us see".

### A6.7 Trivial graphs and formulas persuade (Tal & Wansink 2016, "Blinded with science") — FAILED
- **Claim:** Adding a simple graph or a chemical formula that carries no new information makes people believe more in a medicine's effectiveness.
- **Best sources:**
  - Tal & Wansink 2016, Public Understanding of Science 25(1), 117–125, DOI 10.1177/0963662514549688 — **abstract only** (Europe PMC).
  - Dragicevic & Jansen 2018, IEEE TVCG 24(1), 781–790, DOI 10.1109/TVCG.2017.2744298 — **abstract only** (Europe PMC). FORRT replication atlas entry (https://forrt.org/flora-replication-atlas/doi/10.1177/0963662514549688/) — opened; "Outcome recorded: failed".
- **Design and sample:** Original: three studies, graphs (Studies 1–2) or a chemical formula (Study 3) added to a text about a medicine. Replication: "a series of four replications conducted on two crowdsourcing platforms"; a web-search summary gives N = 623 overall (not on a page I opened).
- **Key numbers:** None with a quotable sentence beyond the count of four replications. Replication abstract: "we were unable to replicate the original study's findings"; the chart "seems to have indeed promoted understanding, although the effect is likely very small."
- **Replication status:** Failed in four direct replications by an independent group. Separately, a search result (Discover magazine headline) reports that the second author later had other papers retracted; I did not open it and it is not evidence about this paper.
- **Verdict:** FAILED.
- **Game note:** Yes, as a second "did not replicate" station: same drug text with and without a bar chart of the two numbers already in the text; rate "how effective is the drug" 1–9. Expect no difference.

---

## Summary table

| Finding | Verdict | How well I could read the sources |
|---|---|---|
| A4.1 Documents model | ADVICE ONLY (a theory) | Not opened; described second-hand |
| A4.2 Discrepancy improves source memory (D-ISC) | HELD UP IN PART (one connected group of labs) | Original in full text; replications abstract or search summary |
| A4.3 Contrasting-cases sourcing lesson (Braasch 2013) | HELD UP IN PART (single study) | Search summary only; no numbers |
| A4.4 Sourcer's Apprentice (Britt & Aglinskas 2002) | HELD UP IN PART | ERIC abstract only; no numbers |
| A4.5 Sourcing interventions overall | HELD UP IN PART (g = 0.42, very wide spread) | Review and meta-analysis abstracts only |
| A4.6 Fact checkers read laterally; students do not | HELD UP IN PART (student part strong; expert part one small study) | Key paper not opened; national survey abstract |
| A4.7 Lateral reading can be taught | HELD UP IN PART (short term yes; gone at 2 weeks in one large RCT) | Two studies full text; field study abstract + news; RCT abstract |
| A5.1 Shah & Hoeffner review | ADVICE ONLY (narrative review) | Abstract only |
| A5.2 x–y trend easy, z–y hard (Shah & Carpenter) | HELD UP IN PART | Search summary only; no numbers |
| A5.3 Bars → comparisons, lines → trends | HELD UP IN PART (no independent direct replication found) | Abstract only; no numbers |
| A5.4 Within-the-bar bias | HELD UP | Original full text; four replications abstract or summary |
| A5.5 Error bars and CIs misread | HELD UP IN PART (size of the problem contested) | Hoekstra and Lyu full text; Belia and critics abstract |
| A5.6 Truncated y-axis | HELD UP | Correll full text; Yang abstract; Pandey summary |
| A6.1 p-value misreadings | HELD UP (percentage unstable) | Lyu 2020 and Badenes-Ribera full text; Oakes, Haller & Krauss, Gigerenzer numbers not verified |
| A6.2 Natural frequencies | HELD UP (24% vs 4%; most still fail) | Meta-analysis abstract; Weber full text |
| A6.3a Spin is common in abstracts | HELD UP | Boutron 2010 abstract; Chiu review full text |
| A6.3b Spin changes expert readers' conclusions | CONTESTED | All abstracts |
| A6.3c Spin in news changes patients' conclusions | HELD UP IN PART (one group, three trials) | Abstract |
| A6.4 Seductive allure of neuroscience text | HELD UP IN PART (small, g ≈ 0.25; "reductive allure" version FAILED) | One full text; meta-analysis and others abstract |
| A6.5 Brain images persuade (McCabe & Castel) | FAILED | Michael et al. full text; others abstract |
| A6.6 Nonsense math effect | CONTESTED / unreplicated single study | Full text; no replication found |
| A6.7 Trivial graphs and formulas persuade (Tal & Wansink) | FAILED | Abstracts + replication atlas entry |

### Sources I could not open (nothing about them above is verified beyond what is stated)
- Perfetti, Rouet & Britt 1999; Britt et al. 1999 (documents model).
- Braasch & Bråten 2017 (D-ISC model paper); Saux et al. 2017 (search summary only).
- Braasch, Bråten, Strømsø, Anmarkrud & Ferguson 2013 (search summary only).
- Wineburg & McGrew 2019, Teachers College Record (Sage, Stanford news and SSRN refused; PDF unreadable) — its task-by-task percentages are unverified.
- Wineburg et al. 2022 full text (SSRN refused) — effect size unverified.
- McGrew et al. 2018; McGrew et al. 2019 (search summary only); McGrew 2020; Kohnen et al. 2020; Breakstone et al. 2021 Misinformation Review (PDF unreadable).
- Fendt, Muth & Edelsbrunner 2025 full text (PDF unreadable) — publication-bias and follow-up analyses unseen.
- Brante & Strømsø 2018 full text; Rouet et al. 2016 full text; Shah & Hoeffner 2002 full text; Zacks & Tversky 1999 full text (all paywalled; abstracts only).
- Shah & Carpenter 1995 (APA page not reached).
- Okan et al. 2018 (PDFs unreadable); Correll & Gleicher 2014 full text; Pandey et al. 2015; Yang et al. 2021 full text.
- Cumming & Finch 2005; Belia et al. 2005 full text.
- Oakes 1986; Haller & Krauss 2002 full text; Lyu et al. 2018; Gigerenzer 2018 (journal and repository refused) — the classic percentages from these are unverified here.
- Gigerenzer & Hoffrage 1995; McDowell & Jacobs 2017 full text.
- Shinohara et al. trial of spin among psychiatrists (record not found); "Khanpour Ardestani" paper (not found); van Hoesel & Bakker published version in Royal Society Open Science (refused).
- Dragicevic & Jansen 2018 full text (HAL refused, project page certificate expired); Tal & Wansink 2016 full text.
- All PubMed Central pages (robot check) and every PDF-only source.
# PART 3 — Technical documents (B7, B8, B9)

## How to read this part

Read tags used: **full text**, **abstract only**, **secondary summary (source named)**, **not opened**.

Access was poor in this session. Most publisher pages (ScienceDirect, Taylor & Francis, ACM, Wiley, University of Twente, Penn State, IBM, GSU repositories) returned 403. The fetch tool could not read most PDFs. Shell was refused, so downloaded PDFs could not be converted to text. Two PDFs could be read directly page by page: Carroll et al. 1987 and Tetzlaff et al. 2025. Those two are the only sources in this part that I read in full in the original. Everything else is an abstract, a snippet, or not opened, and is marked so. Where I give no number, it is because I did not see one.

Blunt summary of the three sections:

- **B7 (minimal manuals):** one original paper with two small experiments (n = 19 and n = 32), plus a small set of replications that mostly come from one Dutch group. No meta-analysis exists that I could find. The 2008 review by the Dutch group itself says there is little empirical research worldwide. The famous "40% faster" number is real and I saw it in the paper, but it rests on 19 people.
- **B8 (reading to do, "nobody reads the manual"):** almost all survey, interview and observation. No experiments behind "nobody reads documentation". Self-report surveys say the opposite: most people say they do consult manuals. One good experiment exists on how people interleave reading and doing (Duggan & Payne 2001).
- **B9 (procedural instructions):** this is where the real experimental evidence is. Worked examples and the expertise reversal effect have meta-analyses. Self-explanation has a meta-analysis but a second meta-analysis contradicts it for one use. Subgoal labels come from one research group. The older Dixon work on sentence order I could not open at all.

---

## B7. Minimalism in documentation

### B7.1 The Minimal Manual beats a standard self-instruction manual (original study)

- **Claim:** A short, task-first manual with error-recovery information lets novices learn a word processor faster and get more done than the commercial manual.
- **Best sources:**
  - Carroll, Smith-Kerker, Ford & Mazur-Rimetz (1987). The Minimal Manual. *Human-Computer Interaction* 3(2), 123–153. DOI 10.1207/s15327051hci0302_2 — **full text** (PDF from https://davis68.github.io/2016-12-12-ttt-uiuc/files/papers/carroll-minimal-manual-1987.pdf, read page by page).
  - Carroll (1990), *The Nurnberg Funnel* (MIT Press) — **not opened**.
- **Design and sample:**
  - Experiment 1 (IBM Austin): 19 office workers from a temp agency, 10 with the Minimal Manual (MM), 9 with the commercial self-instruction manual (SS). Between-subjects. Up to 3 working days in a simulated office. Eight performance tasks. Learners could ring a help line and help each other; the experimenters stepped in when someone was badly stuck.
  - Experiment 2 (IBM Yorktown): 32 office workers, 2 × 2 between-subjects (manual MM or SS × instruction "learn while doing" or "learn by the book"), 8 per cell, one day, an observer beside each learner. Three people who asked to leave were replaced.
  - The MM was 45 pages, "less than a quarter the length of the commercial training manual". It differed from the SS in several ways at once: real tasks first, far less text, error-recovery information, incomplete steps that force the learner to look at the screen, "On Your Own" exercises.
- **Key numbers (all seen in the paper):**
  - Exp 1: "the MM subjects required 40% less learning [time] than the SS subjects, t(17) = 3.06, p < .01".
  - Exp 1, Figure 5: learning time for basic topics 5.1 h (MM) vs 8.5 h (SS); advanced topics 4.9 h vs 7.9 h. Subtasks completed on all 8 tasks 28.9 vs 10.2 ("2.7 times as many", t(16) = 3.63, p < .01). Basic tasks only: 12.1 vs 8.1 ("by 50%", t(16) = 2.11, p = .05). Efficiency .23 vs .11 subtasks per minute.
  - Exp 2: "MM learners successfully completed 58% more subtasks than did SS learners, F(1, 28) = 5.31, p < .05". 93% more subtasks per unit time on tasks 1–3, F(1, 28) = 6.13, p < .05.
  - Exp 2, the weak part: "MM learners made 20% fewer errors, F(1, 28) = 3.11, n.s". For errors, recovery time, interventions and attention coordination the paper says: "Although all of the mean differences here accord with our predictions, none reached statistical significance." Only the three errors the manual targeted were significantly rarer, F(1, 28) = 5.46, p < .05.
  - Exp 2: learners "spent 145 min — almost half their time — recovering from errors".
  - The authors' own caution: "It may be quite important that we studied office workers learning work-related procedural skills. Our conclusion may not generalize to other areas".
- **Replication status:**
  - Lazonder & van der Meij (1993). The minimal manual: is less really more? *Int. J. Man-Machine Studies* 39(5), 729–752. DOI 10.1006/imms.1993.1081 — **secondary summary** (search-engine rendering of the University of Twente repository record, https://research.utwente.nl/en/publications/f811580e-953a-4312-a1ee-9916b3f98e05; the page itself returned 403). What I saw: 64 first-year Dutch university students randomly assigned to a minimal manual or a standard self-instruction manual for a word processor; minimal-manual users learned faster and better; manual type did not interact with prior computer experience. No percentages seen.
  - Lazonder & van der Meij (1993). Assessment of the minimalist approach to computer user documentation. *Interacting with Computers* 5(4), 355–370 — **secondary summary** (search snippet only). Snippet says minimal-manual users "completed about 50% more tasks successfully on a performance test". I could not tell whether this is the same 64-student experiment.
  - van der Meij & Lazonder (1994). Het ontwerpen van 'minimal manuals'. *Tijdschrift voor Taalbeheersing* 16, 173–182 — **full text** in Dutch at https://dbnl.org/tekst/_tij009199401_01/_tij009199401_01_0018.php, read through the fetch tool. It restates "40% minder leertijd" and "58% meer opdrachten correct" (Carroll's figures).
  - van der Meij, Karreman & Steehouder (2008). Drie decennia computerhandleidingen voor beginners. *Tijdschrift voor Taalbeheersing* 30 — **full text of the Dutch version, partly read** (https://dbnl.org/tekst/_tij009200801_01/_tij009200801_01_0025.php). Quotes seen: "er wereldwijd maar weinig empirisch onderzoek is gedaan naar het minimalisme" (little empirical research on minimalism worldwide) and "Deze studies rapporteren wel allen uitkomsten waaruit de superioriteit van de minimale handleiding naar voren komt" (those studies all report the minimal manual as superior). The English paper, van der Meij, Karreman & Steehouder (2009), *Technical Communication* 56(3), 265–293 — **not opened**.
  - Carroll, Mack, Lewis, Grischkowsky & Robertson (1985), guided exploration cards — **secondary summary** (described in Carroll et al. 1987, which I read): card learners "spent less than half as much time in learning" and on a transfer test "accomplished half again as much in half the time". This is an earlier study by the same lab, not a replication.
  - Black, Carroll & McGuigan (1987), CHI+GI '87, pp. 159–162 — **not opened** (403). Carroll et al. 1987 describes it as showing "the benefit of forcing learners to make inferences".
  - Gong & Elkerton (1990), CHI '90, pp. 99–107, DOI 10.1145/97243.97261 — **not opened** (title and metadata only).
  - Wendel & Frese (1987); Nowaczyk & James; Charney, Reder & Kusbit (1990); Carroll (1990); van der Meij (2003) "Minimalism revisited" — **not opened**.
  - Critiques: Farkas & Williams (1990); Williams & Farkas "Minimalism reconsidered" (https://faculty.washington.edu/farkas/dfpubs/Williams-Farkas-MinimalismReconsidered.pdf); Draper's notes (https://www.psy.gla.ac.uk/~steve/MinMan2.html); Hackos — **not opened** (scanned PDF unreadable; Glasgow site timed out three times). I cannot report what they say.
  - Meta-analysis: none found.
- **Verdict:** **HELD UP IN PART.** The part that held: a minimalist manual beat a 1980s commercial manual for novices learning a word processor, in the original two experiments and in at least one randomized replication at another site (Twente, n = 64). What did not hold or was never tested: (a) which ingredient does the work — brevity, task-first order, error information and inference prompts were changed together; (b) anything outside word processors and novices, as far as I could see; (c) the replications I could trace come from one group that later co-wrote with Carroll; (d) process measures (fewer errors, better attention) were not significant even in the original. "Cut the manual to a quarter and people learn 40% faster" is one study of 19 people.
- **Game note:** Not as a 2–5 minute within-person game in its original form (it took days). A small version is possible: learn two short made-up tool procedures, one from a long explain-everything page and one from a short do-this-first page with "if you see X, press Y" lines; score time and steps correct. It would be the lab's own design, not a replication.

### B7.2 Error information in manuals helps learners detect and fix mistakes

- **Claim:** Putting "if this went wrong, do this" information next to the steps makes novices better at spotting and repairing errors.
- **Best sources:**
  - Lazonder & van der Meij (1995), error-information in tutorial documentation — **not opened**.
  - van der Meij & Lazonder (1994), Dutch overview — **full text** via fetch tool (URL above). It reports, for error information at a ratio of one error message per three actions: "tot 33% snellere herkenning van fouten tijdens training", "28% betere diagnoses" and "73% succesvoller correcties"; and at one per five actions "nog (net) geen significante effecten". It also says users "gemiddeld dertig tot vijftig procent van hun tijd besteden aan de detectie en correctie van fouten". I did not see sample sizes or which experiment each figure comes from.
  - Carroll et al. (1987) — **full text**: error-recovery differences were in the predicted direction but "none reached statistical significance"; only the targeted errors dropped.
- **Design and sample:** Not seen for the Dutch experiments.
- **Key numbers:** As quoted above, from the Dutch overview only.
- **Replication status:** Same group only. No independent replication found. No contradicting study found, but I could not open the primary papers.
- **Verdict:** **HELD UP IN PART** — positive in one group's studies, with a dose condition (enough error information), and weak in Carroll's own data. Thin.
- **Game note:** Possible. Follow a short procedure in a simulated tool where two steps are easy to get wrong. Condition A: steps only. Condition B: steps plus a one-line "if you see … then …". Measure time to notice and fix a planted error.

### B7.3 Minimalist design principles and heuristics

- **Claim:** Four principles (action-oriented approach; anchor the tool in the task domain; support error recognition and recovery; support reading to do, study and locate) make better tutorials.
- **Best sources:** van der Meij & Carroll (1995). Principles and heuristics for designing minimalist instruction. *Technical Communication* (ERIC EJ504916) — **abstract only** (https://eric.ed.gov/?q=van+der+Meij+Carroll+%22principles+and+heuristics%22+minimalist). The abstract says it "Presents an overview of principles and heuristics for designing minimalist instruction". The four principles are listed in the Dutch 1994 paper I read.
- **Design and sample:** None. It is a design guide.
- **Key numbers:** None.
- **Replication status:** Not applicable. The principles as a set have not been tested one at a time, as far as I could find.
- **Verdict:** **ADVICE ONLY, NO EXPERIMENTS** for the principles as a list. The experiments test whole manuals (B7.1), not each principle.
- **Game note:** None directly.

---

## B8. Reading to do versus reading to learn

### B8.1 Most reading at work is "reading to do", and it is a separate skill from reading to learn

- **Claim:** At work people mostly read to get a task done, looking things up and then forgetting them, and skill at this kind of reading is not the same as skill at reading prose to remember it.
- **Best sources:**
  - Sticht et al. (1977). The Role of Reading in the Navy. Final Report. HumRRO. ERIC ED149300 — **abstract only** (https://eric.ed.gov/?id=ED149300). The full-text PDF is a scan that the tools could not read.
  - Sticht (1985) — **not opened**.
  - Diehl & Mikulecky (1980). The nature of reading at work. *Journal of Reading* 24, 221–227 — **not opened**.
  - Mikulecky (1982). Job literacy: the relationship between school preparation and workplace actuality. *Reading Research Quarterly*. ERIC EJ261432 — **abstract only**.
  - Kirsch & Guthrie (1984). Prose comprehension and text search as a function of reading volume. *Reading Research Quarterly*. ERIC EJ296721; technical report ED265510 — **abstract only** (https://eric.ed.gov/?id=ED265510).
- **Design and sample:**
  - Sticht 1977: structured interview. "The Navy Job Reading Task Interview was administered to 178 personnel (68 students, 32 instructors, and 78 job performers)."
  - Kirsch & Guthrie: "Information regarding frequently occurring reading tasks was gathered from 42 adults in both work and leisure settings by means of questionnaires, interviews, and observations"; the same adults then did "38 reading tasks".
  - Mikulecky 1982: comparison of students and workers; sample not seen.
- **Key numbers:**
  - Sticht 1977: the abstract gives no percentages for reading to do versus reading to learn. **I could not verify the often-quoted split.**
  - Kirsch & Guthrie (ERIC abstract): "Results showed that text search and prose comprehension were uncorrelated, and that the amount of time adults spent engaged in each type of reading significantly predicted their performance in these domains."
  - Mikulecky 1982 (ERIC abstract): "Suggests that students read less often in school than most workers do on the job, that they read less competently, and that they face easier material which they read to less depth."
  - Diehl & Mikulecky 1980: no number seen on a page I opened. Search snippets attribute "100 workers" and "over 80%" of workplace reading being task-directed to this line of work. **Unverified; do not use.**
- **Replication status:**
  - Spencer (1987), doctoral thesis, Texas A&M — **abstract only** (https://www.osti.gov/biblio/6414959). Used the "Diehl-Mikulecky Job Literacy Survey" with "81 employees" to see "if Diehl's (1980) findings regarding occupational literacy would generalize"; "mean work reading time for the sample of 91 minutes per day". The abstract does not say plainly whether the earlier result replicated.
  - Duffy & Doren (1982), Navy experiments comparing reading-to-do and reading-to-learn tasks — **not opened** (search snippet only).
  - No contradicting study found.
- **Kind of evidence:** interviews, questionnaires, workplace observation, and one correlational test battery (n = 42). No randomized experiment.
- **Verdict:** **HELD UP IN PART.** The description (work reading is mostly look-up-and-act) is repeated across several surveys by a small circle of authors. The claim that it is a separate skill rests on one correlational study of 42 adults. The specific percentages that get quoted I could not see.
- **Game note:** Yes for the Kirsch & Guthrie idea. Same short document, two tasks: (A) find three facts as fast as possible, with the page open; (B) read it, page closes, answer comprehension questions. Show the student that their two scores do not track each other. This is a demonstration, not a replication.

### B8.2 Reading several steps and then doing them is remembered better than reading and doing one step at a time

- **Claim:** If you read three or four steps and then carry them out, you can later do the procedure without the instructions better than if you alternate one step at a time.
- **Best sources:** Duggan & Payne (2001). Interleaving reading and acting while following procedural instructions. *JEP: Applied* 7(4), 297–307. DOI 10.1037/1076-898x.7.4.297, PMID 11838892 — **abstract only** (Europe PMC record).
- **Design and sample:** Three experiments. Sample sizes not in the abstract. Experiments 1 and 2 compared "chunked instruction-following, in which 3 or 4 steps are read then performed" with single-step conditions. In Experiment 3 participants managed the interleaving themselves and a small cost was added to switching.
- **Key numbers:** None in the abstract. Quoted findings: "In both experiments, enforced chunking improved subsequent unaided performance of the procedure." In Experiment 3, "a small behavioral cost (a single mouse point-and-click operation) on the switch between instructions and device encouraged more chunking and better subsequent test performance."
- **Replication status:** Replicated inside the paper (three experiments). I did not find an independent replication or a failure. Not searched exhaustively.
- **Kind of evidence:** laboratory experiment.
- **Verdict:** **HELD UP IN PART** — consistent across three experiments in one lab; no outside replication found.
- **Game note:** Yes, a very good fit. Operate a small simulated device (8–12 steps). Condition A: instructions show one step at a time. Condition B: three or four steps at a time. Then do it again from memory. Within-person with two different devices, order balanced.

### B8.3 "Nobody reads the manual"

- **Claim:** Users do not read documentation.
- **Best sources:**
  - Rettig (1991). Nobody reads documentation. *Communications of the ACM* — **not opened**. van Loggem (2014) describes it as "a short article aimed at a professional audience of programmers". It is a practitioner column, not a study.
  - Carroll & Rosson (1987). Paradox of the active user. In *Interfacing Thought* (MIT Press) — **not opened**. Described in **secondary summary** (Ko, *User Interface Software and Technology*, help chapter, https://faculty.washington.edu/ajko/books/user-interface-software-and-technology/help): "users need to learn interfaces to succeed at their goal, but users often view learning as a distraction from their goal." The underlying observations are restated in Carroll et al. 1987, which I read: learners "just ignored steps and sections of the training that seemed irrelevant" and "New users are not inclined to read training material."
  - Novick & Ward (2006). Why don't people read the manual? SIGDOC '06. DOI 10.1145/1166324.1166329 — **abstract only** (UTEP repository record, https://scholarworks.utep.edu/cs_papers/14/; the PDF returned 403).
  - Blackler, Gomez, Popovic & Thompson (2016). Life is too short to RTFM. *Interacting with Computers* 28(1), 27–46. DOI 10.1093/iwc/iwu023 — **abstract only** (BibBase record; the QUT repository copy timed out).
  - van Loggem (2014). 'Nobody reads the documentation': true or not? *Information Research* 19(4), ISIC paper — **full text** (https://informationr.net/ir/19-4/isic/isic03.html, read through the fetch tool).
- **Design and sample:**
  - Novick & Ward: interviews. The repository abstract, as relayed by the fetch tool, says in-depth interviews with 25 users; the one sentence returned verbatim was "Few users have paper manuals for the most heavily used applications." Treat "25" as seen in a paraphrase, not a quotation.
  - Blackler et al.: per the abstract as relayed, a questionnaire series with 170 people over 7 years and two 6-month diary-and-interview studies with 15 participants. Findings as relayed: most people do not read manuals; most do not use all features; men, older people and less-educated people report reading more. **I saw no percentage.** A "25%" figure circulates on a vendor blog; unverified, do not use.
  - van Loggem: two questionnaires, "the 69 students who attended class on the first day of an introductory course" and "30 professionals".
- **Key numbers (van Loggem 2014, full text):**
  - Her table of earlier self-report surveys of manual use: Wright, Creighton & Threlfall 1982, 82.9% (N = 44); Schriver 1997, 96% (N = 201); Smart et al. 1998/2001, printed word-processor manual 99%, online help 65% (N = 400); Vromen & Overduin 2000, 95.5% (N = 224); Mehlenbacher et al. 2002, car manual 58.9% (N = 365); Jansen & Balijon 2002, 92% (N = 201); Martin et al. 2005, printed software manual 59%, online help 57% (N = 107); Tsai, Rogers & Lee 2012, 91.2% (N = 70 older adults). These are as relayed from her table; I did not open the original surveys.
  - Her own data: of students' information-seeking choices "only 248 (26%) were allocated to documentation"; professionals "190 (40%)"; "85% consult the instructions or the Help" at least sometimes (students); "For the professionals this percentage is 100."
  - Her conclusion: "Software users are quite willing to use documentation as and when required." and "Depending on what exactly is counted, the numbers vary between 26% and 80% of information-seeking behaviours."
- **Replication status:** The surveys contradict the slogan. The observational studies (Carroll's lab, Novick & Ward) agree with each other that people do not read a manual through before starting and prefer to try things or ask someone. These are different questions: "ever consults" versus "reads first".
- **Kind of evidence:** opinion column (Rettig); think-aloud observation of small samples (Carroll & Rosson); interviews (Novick & Ward); questionnaires and diaries (Blackler); questionnaires (van Loggem and the surveys she lists). No experiment anywhere. All the percentages are self-report.
- **Verdict:** **CONTESTED.** "Nobody reads documentation" is false as stated: in self-report surveys 59% to 99% say they use manuals. What is supported, by observation only, is narrower: people do not read manuals from start to finish before acting, and they consult them when stuck.
- **Game note:** No experiment to replicate. A class poll would be honest ("when did you last open a manual, and when: before starting or when stuck?") and can be shown beside the survey table. Not a game.

### B8.4 Detailed step-by-step instructions help you do the task now but not learn it; more general instructions do the reverse

- **Claim:** There is a trade-off: specific instructions give good first performance, general ones that need problem solving give better learning and transfer.
- **Best sources:** Eiriksdottir & Catrambone (2011). Procedural instructions, principles, and examples. *Human Factors* 53(6). DOI 10.1177/0018720811419154, PMID 22235535 — **abstract only** (Europe PMC). Ganier (2004) — **not opened**.
- **Design and sample:** Narrative literature review. Not a meta-analysis. No pooled numbers.
- **Key numbers:** None. Quoted: "The results suggest a trade-off between usability and learnability. Specific instructions help initial performance, whereas more general instructions, requiring problem solving, help learning and transfer." And: "Learning from instructions takes cognitive effort, and research suggests that learners typically opt for low effort."
- **Replication status:** A review of many experiments, so the pattern is seen repeatedly, but it is the reviewers' reading, with no effect size. It fits the expertise reversal meta-analysis (B9.5) only loosely. Duggan & Payne (B8.2) is one concrete instance.
- **Kind of evidence:** narrative review of experiments.
- **Verdict:** **HELD UP IN PART** — a repeated pattern in a narrative review; no quantitative synthesis.
- **Game note:** Yes. Two procedures. A: exact keystroke-level steps. B: a general rule plus one example. Test each twice: on the same task right away, and on a changed task. Expect A better on the first, B on the second.

---

## B9. Procedural instructions

### B9.1 Step sentences are read faster when the action comes first (Dixon)

- **Claim:** "Press the button when the light turns red" is read faster than "When the light turns red, press the button."
- **Best sources:**
  - Dixon (1982). Plans and written directions for complex tasks. *J. Verbal Learning and Verbal Behavior* 21(1), 70–84. DOI 10.1016/s0022-5371(82)90456-x — **not opened** (ScienceDirect 403; Crossref and Semantic Scholar hold no abstract).
  - Dixon (1987), organizational and component step information; Dixon, Faries & Gabrys (1988), *J. Memory and Language* 27(6), 649–667 — **not opened**.
- **Design and sample:** Not seen.
- **Key numbers:** None seen.
- **Replication status:** Could not check.
- **Verdict:** **Could not verify.** I opened nothing but bibliographic records. I will not give a verdict from memory. Until someone reads the papers, treat "put the action first" as unverified here.
- **Game note:** The paradigm would suit a browser well (self-paced reading time for action-first versus condition-first sentences, then carry out the step), but the direction and size of the effect must be taken from the paper first.

### B9.2 When an example and the written instructions disagree, people follow the example

- **Claim:** Given instructions that describe one procedure and an example that shows another, most people do what the example shows.
- **Best sources:** LeFevre & Dixon (1986). Do written instructions need examples? *Cognition and Instruction* 3(1), 1–30. DOI 10.1207/s1532690xci0301_1 — **secondary summary** (search-engine rendering of the abstract held at Scilit, https://scilit.com/publications/9768473c59fb048f3aa2cc1f0513ff97; the page itself was blocked).
- **Design and sample:** Six experiments. A conflict was set up: the instructions described one procedure and the example another. Sample sizes not seen.
- **Key numbers:** None seen. The abstract as relayed: most subjects "consistently used the example information and disregarded the instructions"; the effect was not due to order or to the kind of information; when the instructions were stressed as very important the effect "was attenuated but not eliminated".
- **Replication status:** Six experiments in one paper. I did not find an independent replication or a failure; Charney, Reder & Kusbit (1990) and Catrambone's later work bear on it but were **not opened**.
- **Verdict:** **HELD UP IN PART** — consistent inside one paper; outside replication not found by me; no numbers seen.
- **Game note:** Yes, a strong candidate. Give a short rule for a made-up task with a worked example that quietly uses a different rule. Count how many items the student solves by the example. Second condition: no conflict, or a line saying "the text is what counts". Two to three minutes.

### B9.3 Studying worked examples beats solving the same problems (for novices)

- **Claim:** Novices who study worked solutions learn more than novices who solve the same problems unaided.
- **Best sources:**
  - Barbieri, Miller-Cotto, Clerjuste & Chawla (2023). A meta-analysis of the worked examples effect on mathematics performance. *Educational Psychology Review*. DOI 10.1007/s10648-023-09745-1. ERIC EJ1364058 — **abstract only** (https://eric.ed.gov/?id=EJ1364058).
  - Sweller & Cooper (1985); Atkinson, Derry, Renkl & Wortham (2000); Renkl (2014) — **not opened**.
  - Crissman (2006), doctoral meta-analysis, University of Nebraska–Lincoln — **not opened** (search snippet only; effect sizes quoted in snippets not verified).
- **Design and sample:** Barbieri: "Exclusionary coding was conducted on 8033 abstracts from published and grey literature"; "This search yielded 43 articles reporting on 55 studies and 181 effect sizes." Experimental and quasi-experimental studies, elementary to postsecondary, mathematics only.
- **Key numbers (Barbieri abstract):** "the average effect size of worked examples on mathematics performance outcomes was medium with g = 0.48 and p = 0.01." "Worked examples studies that used correct examples alone yielded larger effect sizes than those that used incorrect examples alone or correct examples in combination with incorrect examples." The effect holds "whether used for practice or initial skill acquisition." A University of Delaware poster reportedly gives g = 0.43; I did not open it, so use 0.48 from the published abstract.
- **Replication status:** Many studies across labs, pooled. Boundary: the expertise reversal effect (B9.5) — the benefit shrinks or reverses as knowledge grows. Publication bias results not in the abstract.
- **Verdict:** **HELD UP** (for mathematics and for novices). Outside mathematics I did not verify a meta-analysis.
- **Game note:** Yes. Teach two matched mini-procedures (for example two unfamiliar number-code rules). A: study three worked examples. B: solve three problems with only right/wrong feedback. Then test both. Within-person, about four minutes.

### B9.4 Prompting yourself to explain each step (self-explanation) improves learning

- **Claim:** Learners who are prompted to explain the material to themselves learn more than those who are not.
- **Best sources:**
  - Bisra, Liu, Nesbit, Salimi & Winne (2018). Inducing self-explanation: a meta-analysis. *Educational Psychology Review*. DOI 10.1007/s10648-018-9434-x — **abstract only** (Springer article page; body is paywalled).
  - Chi, Bassok, Lewis, Reimann & Glaser (1989); Pirolli & Recker (1994, Lisp); Renkl (1997) — **not opened**.
- **Design and sample:** Bisra: the meta-analysis "identified 69 effect sizes (from 64 research reports)"; 20 moderators coded.
- **Key numbers:** Overall weighted mean effect g = .55 under a random-effects model (as relayed from the abstract by the fetch tool; the sentence fragment returned was "The overall weighted mean effect size using a random effects model was" with the value given separately). Confidence interval, heterogeneity and publication-bias results were not on the page.
- **Replication status:**
  - Supported by the Bisra pooling of 64 reports.
  - **Contradicted in one use** by Barbieri et al. (2023) — **abstract only**: "The inclusion of self-explanation prompts significantly moderated the effect of examples yielding a negative effect in comparison to worked examples conditions that did not include self-explanation prompts." And: "pairing examples with self-explanation prompts may not be a fruitful design modification."
  - The original observational finding (Chi 1989: better students explain more) and its Lisp replication (Pirolli & Recker 1994) I could not open.
- **Verdict:** **HELD UP IN PART.** Prompted self-explanation beats no prompt on average (g about .55). Adding self-explanation prompts on top of worked examples in mathematics did not help and looked worse in the newer meta-analysis. So "always explain each step to yourself while studying an example" is **CONTESTED**.
- **Game note:** Yes. Study a worked procedure. A: after each step, type why the step is done. B: just read each step for the same time. Then solve a near and a far problem. Be ready to show a null or reversed result; that is what the 2023 meta-analysis predicts for examples.

### B9.5 Help that suits a beginner hurts someone who already knows the material (expertise reversal)

- **Claim:** High-assistance instruction (worked steps, integrated explanations) helps learners with low prior knowledge and is worse than low assistance for learners with high prior knowledge.
- **Best sources:**
  - Tetzlaff, Simonsmeier, Peters & Brod (2025). A cornerstone of adaptivity – a meta-analysis of the expertise reversal effect. *Learning and Instruction* 98, 102142. DOI 10.1016/j.learninstruc.2025.102142 — **full text** (open-access PDF at https://d-nb.info/1398457086/34, read page by page).
  - Kalyuga (2007), *Educational Psychology Review* 19(4), 509–539 — **secondary summary** (as described in Tetzlaff et al. 2025).
  - Kalyuga, Ayres, Chandler & Sweller (2003), *Educational Psychologist* 38(1), 23–31 — **not opened**.
- **Design and sample:** "Of 1590 identified studies, 176 effect sizes from 60 experimental studies and a total of 5924 participants were finally included in the meta-analysis." Only studies with random assignment to assistance level and a measure of domain-specific prior knowledge. "Sample sizes ranged from 17 to 357 with a median of 73." PsycINFO and ERIC only; no call for unpublished studies.
- **Key numbers (all from the paper):**
  - Low prior knowledge: better under high assistance, "d = 0.505, 95 % CI [0.260, 0.750], k = 88, j = 60", I² = 90.87%.
  - High prior knowledge: worse under high assistance, "d = -0.428, 95 % CI [-0.647, −0.209], k = 88, j = 60", I² = 87.55%.
  - Difference of the two: "d = 0.971, 95 % CI [0.631, 1.312]".
  - Publication bias: "The Egger's regression tests for both effects were not significant (z = 0.568 p = .57; z = 0.299 p = .77)".
  - Not symmetrical: "providing novices with instructional assistance has a more pronounced beneficial impact on learning outcomes than preventing redundant assistance for experts." Practical line: "rather provide assistance than to withhold it when in doubt."
  - Moderators: the effect for novices was strong in higher education (estimate 0.99 relative to the primary-school reference, p = .003) and absent in the two primary-school studies (−0.29, CI −0.84 to 0.27); weaker in humanities and language. For experts, the penalty was largest when expertise was defined by grade level (−0.95) and much smaller when expertise was measured within one sample or induced by a short intervention (Table 3 coefficients +0.74 and +0.75 relative to −0.95; by my own arithmetic that is about −0.2).
  - Kalyuga's 2007 narrative review, as reported here: 26 studies, d = 0.45–2.99, average 1.72. Tetzlaff et al. call their own estimate "considerably lower" and attribute that to weighting and more studies.
  - Authors' limits: several moderator levels "had only a few degrees of freedom"; knowledge and assistance were split into two groups in most studies, which they name as the most likely cause of the large heterogeneity.
- **Replication status:** 60 experiments from many labs, 1992–2024. The paper notes opposite results in some studies ("but see Amadieu, van Gog, et al., 2009 or Richter & Scheiter, 2019 for opposite effects"; neither opened by me).
- **Verdict:** **HELD UP**, with two cautions: very high heterogeneity, and the "experts are harmed" half is the weaker half, small when expertise is measured rather than assumed from grade level.
- **Game note:** Hard to do within one person in five minutes, because the person's knowledge has to differ. A workable version: make the student an "expert" in one tiny procedure by practice, leave a matched one new, then give both with full worked steps or with a bare problem. Expect the big effect only on the new procedure. Expect a small or zero cost of extra help on the practised one, which is what Table 3 implies for short interventions.

### B9.6 Labelling the subgoals in a worked example helps people solve new problems

- **Claim:** Grouping the steps of an example under named subgoals improves later problem solving, including in introductory programming.
- **Best sources:**
  - Catrambone (1998). The subgoal learning model. *JEP: General* 127(4), 355 — **not opened**.
  - Margulieux, Guzdial & Catrambone (2012), ICER '12, pp. 71–78 — **not opened** (described in search snippets and Wikipedia only).
  - Morrison, Margulieux & Guzdial (2015), ICER '15 — **not opened**.
  - Margulieux, Morrison & Decker (2020). Reducing withdrawal and failure rates in introductory programming with subgoal labeled worked examples. *Int. J. STEM Education* 7, 19. DOI 10.1186/s40594-020-00222-7 — **secondary summary** (search-engine summary of the abstract; the open-access page redirected to a cookie wall and the repository copies returned 403).
- **Design and sample (2020, as summarised):** a semester-long introductory programming course; 265 students in multiple sections; half got subgoal-labelled instruction, half the usual instruction. Whether assignment was random, and how many institutions took part, I could not see.
- **Key numbers:** None seen in quoted form. As summarised: the subgoal group did better on quizzes given within a week of learning a procedure, not on exams; exam scores had lower variance; fewer students dropped or failed. No percentages seen.
- **Replication status:** Several studies, all from Catrambone, Margulieux and co-authors. **"Replication across institutions": could not verify.** I found no independent-lab replication and no failed replication, and did not see a meta-analysis that isolates subgoal labels (Crissman 2006 is said to include subgoals; not opened).
- **Verdict:** **HELD UP IN PART** — repeated by one group, including one classroom study; classroom gains were on quizzes, not exams; no independent replication found; my reading is second-hand.
- **Game note:** Yes. Worked example of a multi-step procedure (for example building a loop). A: steps in a flat numbered list. B: same steps under three short labels ("set up the counter", "state when to stop", "say what repeats"). Then solve a new problem. About four minutes.

### B9.7 Pictures versus text in assembly instructions (optional item)

- Not searched. No time left after the access problems. Nothing to report. **Not opened.**

---

## Findings the task list did not name

- **Self-explanation prompts added to worked examples reduce the benefit in mathematics** (Barbieri et al. 2023, abstract only). Covered in B9.4. It is the one clear contradiction inside B9 and worth a game that can honestly show a null.
- **Self-report surveys of manual use, 58.9% to 99%** (van Loggem 2014 table, full text). Covered in B8.3. This is the best counter to the "nobody reads documentation" slogan.
- **Guided exploration cards** (Carroll et al. 1985), the precursor to the Minimal Manual, described in B7.1 from Carroll et al. 1987. Same lab; learners themselves asked for a manual instead of cards.

---

## Summary table

| Finding | Verdict | How well I could read the sources |
|---|---|---|
| B7.1 Minimal manual beats standard manual | HELD UP IN PART (word processors, novices, few small studies, one research circle; no meta-analysis) | Original paper in full. Replication by snippet only. Dutch overviews in full via fetch tool. Critiques not opened. |
| B7.2 Error information in manuals | HELD UP IN PART (one group; not significant in Carroll's own data) | Dutch overview only; primary paper not opened. |
| B7.3 Minimalist principles and heuristics | ADVICE ONLY, NO EXPERIMENTS (as a list) | ERIC abstract; principles seen in Dutch paper. |
| B8.1 Reading to do vs reading to learn | HELD UP IN PART (surveys and one correlational study, n = 42; quoted percentages unverified) | ERIC abstracts only; Diehl & Mikulecky 1980 not opened. |
| B8.2 Read a chunk of steps, then act (Duggan & Payne) | HELD UP IN PART (three experiments, one lab) | Abstract only. |
| B8.3 "Nobody reads the manual" | CONTESTED (false as stated; surveys 59–99% say they use manuals; observation says not read first) | van Loggem in full via fetch tool; Novick & Ward and Blackler abstracts; Rettig, Carroll & Rosson not opened. |
| B8.4 Specific instructions help doing, general help learning | HELD UP IN PART (narrative review, no effect size) | Abstract only. |
| B9.1 Action-first step sentences (Dixon) | Could not verify | Nothing opened. |
| B9.2 People follow the example over the text (LeFevre & Dixon) | HELD UP IN PART (six experiments, one paper; no numbers seen) | Abstract by search snippet only. |
| B9.3 Worked examples | HELD UP (maths, novices; g = 0.48) | Meta-analysis abstract only; classic papers not opened. |
| B9.4 Self-explanation | HELD UP IN PART (g = .55 overall; contradicted when added to worked examples in maths) | Two meta-analysis abstracts; classic papers not opened. |
| B9.5 Expertise reversal | HELD UP (d = 0.505 novices, −0.428 experts; very high heterogeneity; expert side weaker) | Meta-analysis in full. |
| B9.6 Subgoal labels | HELD UP IN PART (one research group; quizzes not exams; no outside replication found) | Second-hand summary only. |
| B9.7 Pictures vs text in assembly | Not examined | Not opened. |
# PART 4 — B10 (code and documentation), B11 (web and skim reading), B12 (mathematics and proofs)

Read tags used: **full text**, **abstract only**, **secondary summary (source named)**, **not opened**.
Every number below was seen on a page that was opened; the place is given next to it.

---

## B10. How programmers read code and documentation

### B10.1 Code is not read in a straight line, top to bottom, the way prose is

- **Claim:** People read source code less linearly than prose, and more experienced programmers read it less linearly than beginners.
- **Best sources:**
  - Busjahn, Bednarik, Begel, Crosby, Paterson, Schulte, Sharif & Tamm (2015), "Eye movements in code reading: relaxing the linear order", ICPC 2015, pp. 255–265, DOI 10.1109/ICPC.2015.36 — **full text** (PDF at https://huang.isis.vanderbilt.edu/cs8395-f23/paper/linear-order-eye.pdf).
  - Peitek, Siegmund & Apel (2020), "What drives the reading order of programmers? An eye tracking study", ICPC 2020, DOI 10.1145/3387904.3389279 — **full text** (https://www.se.cs.uni-saarland.de/publications/docs/PSA20.pdf).
  - Peachock, Iovino & Sharif (2017), "Investigating eye movements in natural language and C++ source code — a replication experiment", Augmented Cognition (Springer), DOI 10.1007/978-3-319-58628-1_17 — **secondary summary** (Peitek et al. 2020, section 2.2, same URL as above; the Springer page redirected to a login). Abstract sentences also seen in a search-result snippet.
- **Design and sample:**
  - Busjahn 2015: 14 novices in a Java beginners' course in Berlin (followed over six modules) and 6 professional programmers. Eye tracker at 120 Hz. Novices also read three short English passages. 17 trials of novices on prose, 101 trials of novices on code, 21 trials of experts on code. Novices and experts mostly read *different* programs (only two shared). The prose-vs-code test (Wilcoxon) rests on 6 matched pairs.
  - Peachock 2017 (as described by Peitek): 33 students (18 male, 15 female), seven short C++ programs and three prose texts; "non-novices" were advanced undergraduates, not professionals.
  - Peitek 2020: 12 novices and 19 intermediate programmers (advanced master's / PhD students), 10 Java snippets (8 reused from Busjahn), the *same* snippets for both groups, snippets graded for how linear the code itself is, and meaningful vs obfuscated names.
- **Key numbers (all from the full texts named above):**
  - Busjahn: "80% of the novices' eye movements were linear when reading natural language text and 70% when reading source code. For experts ... only 60% linear eye movements on source code." (In the results section the figure for novices on Module 1 code is 75%; 70% is all modules pooled.)
  - Busjahn: novices looked at 83.46% of the words in prose but 60.38% of code elements; pooled novices looked at 52.42% of code elements, experts 41.27% (U = 84, p < 0.01). Saccade length: novices 1.86°, experts 3.12° of visual angle.
  - Busjahn, prose vs code in novices: Vertical Next Text W(6) = 21, Z = 2.20, p = 0.03 — the smallest p-value possible with 6 pairs.
  - Peitek: experience effect significant on Vertical Next (p = 0.031) and Vertical Later (p = 0.003) with a threshold of 0.033 after correction; *not* significant on saccade length (p = 0.903) or on the story-order alignment scores (p = 0.909, 0.557). The linearity of the code itself was significant on every measure (p = 0.000 or 0.001).
  - Peitek, behaviour: intermediates 55.0 s vs novices 76.3 s on snippets with meaningful names; with obfuscated names 89.6 s vs 96.9 s (difference not significant, p = 0.142).
- **Replication status:**
  - Prose vs code: replicated by Peachock 2017 (per Peitek's summary: "Programmers read source code less linear than natural text (replicated)").
  - Novice vs expert: Peachock 2017 did **not** replicate ("There is no significant difference in linearity between novice and expert participants (not replicated)"). Peitek 2020 replicated **in part**: two of the vertical measures agree with Busjahn, one vertical measure and the horizontal measure go the *opposite* way to Busjahn, and the global alignment scores show no group difference.
  - Peitek's main new result: how linear the *code* is drives reading order more than experience does. Their own caution: "our less linear snippets tend to be more complex, so we cannot draw robust conclusions".
  - Weakness of the original: experts and novices read different programs, so "experts read less linearly" was confounded with "expert programs were less linear".
- **Verdict:** HELD UP IN PART. "Code is read less linearly than prose" held up in three small studies (two from overlapping author groups). "Experts read code less linearly than novices" is CONTESTED: one support (n = 6 experts, different programs), one failure, one partial.
- **Game note:** Eye tracking cannot run in a browser game, but a self-paced line-reveal can: show a short program one line at a time where the student may jump to any line (click to reveal), and count the share of moves that go to the next line down. Condition A: a prose paragraph; condition B: a short program with one function call. The student sees their own "linear moves" percentage next to Busjahn's 80% / 70% / 60%.

### B10.2 A first quick scan of the whole code before the detailed read ("scan" pattern in code review)

- **Claim:** Reviewers who spend more time on a first pass over the whole code find defects faster.
- **Best sources:**
  - Uwano, Nakamura, Monden & Matsumoto (2006), "Analyzing individual performance of source code review using reviewers' eye movement", ETRA 2006, pp. 133–140, DOI 10.1145/1117309.1117357 — **abstract only** (OpenAlex record https://api.openalex.org/works/doi:10.1145/1117309.1117357; the ACM page returned 403; the fetch tool paraphrased the abstract rather than quoting it).
  - Sharif, Falcone & Maletic (2012), "An eye-tracking study on the role of scan time in finding source code defects", ETRA 2012, pp. 381–384, DOI 10.1145/2168556.2168642 — **abstract only** (OpenAlex record, quoted).
  - Crosby & Stelovsky (1990), "How do we read algorithms? A case study", IEEE Computer 23(1), 25–35 — **not opened** (not found in OpenAlex search; known only through Busjahn 2015's reference list).
  - EMIP dataset — **not opened**.
- **Design and sample:** Uwano: 30 review sessions, 6 programs, 5 subjects (as paraphrased from the abstract). Sharif: "partially replicates" Uwano with a "larger" subject pool "comprised of a varied skill level"; the abstract gives no n.
- **Key numbers:**
  - "70% of lines in source code were seen in the first 30% of time spent" — this is how Busjahn et al. 2015 (full text, section II) report Uwano's result. Not seen in Uwano's own text.
  - Sharif abstract: "Results indicate that scanning time significantly correlates with defect detection time" "as well as visual effort on relevant defect lines." No coefficient in the abstract.
- **Replication status:** One partial replication by a different group (Sharif et al. 2012). Both are correlations: people who scan longer may simply be better reviewers. No experiment that *tells* people to scan first was found.
- **Verdict:** HELD UP IN PART — the correlation was seen twice; the original had 5 subjects; cause not tested.
- **Game note:** Possible as a real experiment, which would be new. A 25-line program with one bug. Condition A: the whole program is shown for 20 s, then the bug hunt starts. Condition B: bug hunt starts at once, with the same total time. Compare time-to-find. Be honest on screen that the published result is a correlation.

### B10.3 Beacons, plans and "rules of discourse"

- **Claim:** Experienced programmers recognise stock patterns (plans) and tell-tale cues (beacons, such as a swap inside a loop or a meaningful name); when code breaks the usual conventions or the cues are removed, most of their advantage over novices goes.
- **Best sources:**
  - Soloway & Ehrlich (1984), "Empirical studies of programming knowledge", IEEE TSE 10(5), 595–609, DOI 10.1109/TSE.1984.5010283 — **abstract only** (OpenAlex record).
  - Brooks (1983), "Towards a theory of the comprehension of computer programs", IJMMS 18, 543–554 — **not opened** (theory paper, no experiment).
  - Wiedenbeck (1986), "Beacons in program comprehension", ACM SIGCHI Bulletin, DOI 10.1145/15683.1044090 — **abstract only** (first three sentences in OpenAlex; they define beacons and give no result; the record did not show the author, so the match to Wiedenbeck rests on title and year). Any fuller journal report of her beacon experiments — **not opened**.
  - Crosby, Scholtz & Wiedenbeck (2002), "The roles beacons play in comprehension for novice and expert programmers", PPIG 14, pp. 58–73 — **abstract only** (https://www.ppig.org/papers/2002-ppig-14th-crosby/).
  - Siegmund, Peitek, Parnin, Apel, Hofmeister, Kästner, Begel, Bethmann & Brechmann (2017), "Measuring neural efficiency of program comprehension", ESEC/FSE 2017, DOI 10.1145/3106237.3106268 — **abstract only** (OpenAlex record).
  - Peitek et al. (2018), "Neural efficiency of top-down program comprehension", Software Engineering 2018 (GI, LNI P-279), pp. 151–152 — **abstract only** (https://dl.gi.de/items/b1a838c6-9e5c-47e2-9502-41953667eab9/full). This is the authors' own short summary of the 2017 study.
  - Peitek, Siegmund & Apel (2020) — **full text** (see B10.1).
  - McKeithen et al. (1981), "Knowledge organization and skill differences in computer programmers", Cognitive Psychology, DOI 10.1016/0010-0285(81)90012-8 — **not opened** (no abstract in OpenAlex).
  - Gilmore & Green (1988), "Programming plans and programming expertise", QJEP 40(3) — **not opened**; known through Peitek 2020.
- **Design and sample:** Soloway & Ehrlich: "two empirical studies"; the abstract gives no n. Crosby et al.: programmers at different experience levels read one simple program; no n in the abstract. Siegmund 2017: fMRI, 11 participants. Peitek 2020: 12 novices, 19 intermediates, same snippets with meaningful or obfuscated names.
- **Key numbers:**
  - Soloway & Ehrlich: no numbers seen. The abstract says only "Results from these studies do in fact support our claim."
  - Crosby et al. abstract: "Novices discriminate very little between areas of the program and thus do not seem to use beacons."
  - Siegmund 2017 abstract: "lower activation of brain areas during comprehension based on semantic cues, confirming that beacons ease comprehension", n = 11.
  - Peitek et al. 2018 summary of the same study (as returned by the fetch tool and a search snippet): a difference in neural efficiency between top-down and bottom-up comprehension was found, but **no significant effect of beacons**.
  - Peitek 2020 (full text, Table 5): with meaningful names intermediates were faster than novices (55.0 s vs 76.3 s, p = 0.000); with obfuscated names the gap shrank to 89.6 s vs 96.9 s (p = 0.142). They place this "in between Soloway and Ehrlich's vanishing effect and Gilmore and Green's result that experienced programmers stay faster".
- **Replication status:** The idea has recurred for forty years, but the direct evidence I could open is thin. Peitek 2020 (full text) says outright that Soloway & Ehrlich and Gilmore & Green gave "a contradictory result" on whether the expert advantage vanishes. The fMRI beacon effect is reported as confirmed in one abstract and as not significant in the authors' own later summary. No direct replication of Soloway & Ehrlich's 1984 experiments was found by search.
- **Verdict:** CONTESTED. Removing meaningful names clearly slows everyone and narrows the expert gap (seen in Peitek 2020). Whether the gap *vanishes*, and whether "beacons" are a separate thing from "meaningful names", is not settled. I could not check Soloway & Ehrlich's numbers at all.
- **Game note:** Yes. Two short functions that do the same kind of job, shown for a fixed time, then "what does this return for input X?". Condition A: plan-like code with meaningful names. Condition B: same logic with scrambled names (or with a convention broken, for example a variable called `max` that holds the minimum). Compare time and accuracy within the student. The beginner should expect a smaller gap than an expert would show.

### B10.4 Identifier names: full words beat single letters

- **Claim:** Code with full-word names is understood faster than the same code with single letters; names that mislead can be worse than meaningless names.
- **Best sources:**
  - Lawrie, Morrell, Feild & Binkley (2006), "What's in a name? A study of identifiers", ICPC 2006, DOI 10.1109/ICPC.2006.51 — **abstract only** (OpenAlex; the fetch tool paraphrased most of it). The 2007 journal extension — **not opened**.
  - Hofmeister, Siegmund & Holt (2017), "Shorter identifier names take longer to comprehend", SANER 2017, DOI 10.1109/SANER.2017.7884623 — **abstract only** (OpenAlex, quoted). Journal version in Empirical Software Engineering, DOI 10.1007/s10664-018-9621-x — **not opened** (no abstract in the record).
  - Schankin et al. (2018), "Descriptive compound identifier names improve source code comprehension", ICPC 2018, DOI 10.1145/3196321.3196332 — **abstract only** (OpenAlex, quoted).
  - Avidan & Feitelson (2017), "Effects of variable names on comprehension: an empirical study", ICPC 2017, DOI 10.1109/ICPC.2017.27 — **abstract only** (OpenAlex, paraphrased by the tool).
- **Design and sample:** Lawrie: "over 100 programmers who were asked to describe twelve different functions", three levels of name (single letters, abbreviations, full words). Hofmeister: "72 professional C# developers, who looked for defects in source-code snippets", within-subjects, three name styles. Schankin: web-based, "88 Java developers", find a semantic defect. Avidan & Feitelson: 9 professional developers, 6 methods from production code, original names vs single letters.
- **Key numbers:**
  - Hofmeister: "words lead to, on average, 19% faster comprehension speed compared to letters and abbreviations"; "we did not find a significant difference in speed between letters and abbreviations."
  - Schankin: "finding the semantic defect about 14% faster"; "These effects disappeared when developers searched for a syntax error"; the effect held "for more experienced developers, but not for less experienced developers."
  - Lawrie (paraphrased abstract): full words gave the best comprehension, but in many cases words and abbreviations did not differ significantly.
  - Avidan & Feitelson (paraphrased abstract): in 3 of the 6 methods there was no significant difference between real names and single letters, which the authors put down to poor or misleading original names.
- **Replication status:** Three samples point the same way for words vs letters (Lawrie 2006; Hofmeister 2017; Avidan & Feitelson 2017 in half its methods). I did not check whether Hofmeister 2017 and Schankin 2018 are independent teams. **Conflict on abbreviations:** Lawrie found abbreviations about as good as words; Hofmeister found abbreviations no better than letters. **Boundary:** Schankin's benefit did not appear for less experienced developers — which matters for first-year students.
- **Verdict:** HELD UP IN PART — words beat single letters (held up); abbreviations (conflicting); benefit for beginners (not shown in Schankin).
- **Game note:** Yes, easy. Find-the-bug or "what does it do?" on two matched snippets. Condition A: word names. Condition B: single letters. A third round with one misleading name is the interesting one. Show the student's time difference next to 19%.

### B10.5 camelCase vs under_score — a clean case of conflicting results

- **Claim:** One naming style is read faster or more accurately than the other.
- **Best sources:**
  - Binkley, Davis, Lawrie & Morrell (2009), "To camelCase or under_score", ICPC 2009, DOI 10.1109/ICPC.2009.5090039 — **abstract only** (OpenAlex, paraphrased by the tool).
  - Sharif & Maletic (2010), "An eye tracking study on camelCase and under_score identifier styles", ICPC 2010, DOI 10.1109/ICPC.2010.41 — **abstract only** (OpenAlex, quoted).
  - Binkley, Davis, Lawrie, Maletic, Morrell & Sharif (2013), "The impact of identifier style on effort and comprehension", Empirical Software Engineering 18(2), DOI 10.1007/s10664-012-9201-4 — **not opened** (no abstract in the record). One line about it seen in Peitek 2020 (full text): they "found that it is mostly a matter of preference".
- **Design and sample:** Binkley 2009: 135 participants, timed recognition of identifiers. Sharif & Maletic: an eye-tracking replication; "the subjects were trained mainly in the underscore style."
- **Key numbers:** No effect sizes seen. Binkley 2009 (paraphrased): camelCase gave higher accuracy for all subjects, and trained subjects recognised camelCase faster. Sharif & Maletic (quoted): "While results indicate no difference in accuracy between the two styles," "subjects recognize identifiers in underscore style more quickly."
- **Replication status:** The replication **reversed the speed result and lost the accuracy result.** The joint 2013 paper by both teams is described (second-hand) as concluding it is mostly preference and training.
- **Verdict:** CONTESTED — do not teach either style as "proven easier to read". Useful to show as a result that did not survive replication.
- **Game note:** Yes, and it makes a good "failed to replicate" station. Show a phrase, then four identifiers; click the one that matches. Condition A: camelCase. Condition B: under_score. The student's own result is one more data point in a split literature.

### B10.6 What goes wrong when developers read API documentation

- **Claim:** The main reported obstacles are in the documentation's content (ambiguous, incomplete, wrong, no good examples, no explanation of design intent), and developers split into those who read concepts first and those who go straight to code examples.
- **Best sources (all are surveys, interviews, observation or mining — none is an experiment):**
  - Robillard (2009), "What makes APIs hard to learn? Answers from developers", IEEE Software, DOI 10.1109/MS.2009.193 — **abstract only** (OpenAlex).
  - Robillard & DeLine (2011), "A field study of API learning obstacles", Empirical Software Engineering, DOI 10.1007/s10664-010-9150-8 — **not opened** (no abstract in the record).
  - Uddin & Robillard (2015), "How API documentation fails", IEEE Software, DOI 10.1109/MS.2014.80 — **abstract only** (OpenAlex, quoted).
  - Meng, Steinhardt & Schubert (2018), "Application programming interface documentation: what do software developers want?", J. Technical Writing and Communication, DOI 10.1177/0047281617721853 — **abstract only** (OpenAlex, quoted).
  - Meng, Steinhardt & Schubert (2019), "How developers use API documentation: an observation study", Communication Design Quarterly, DOI 10.1145/3358931.3358937 — **abstract only** (OpenAlex, quoted).
  - Brandt et al. (2009), "Two studies of opportunistic programming", CHI 2009, DOI 10.1145/1518701.1518944 — **abstract only** (OpenAlex, quoted).
  - Aghajani et al. (2019), "Software documentation issues unveiled", ICSE 2019, DOI 10.1109/ICSE.2019.00122 — **abstract only** (OpenAlex, quoted).
  - Clarke (2007) on developer personas — **not opened**.
- **Design and sample:** Robillard 2009: survey and interviews of professional developers at Microsoft (no n in the abstract). Uddin & Robillard: "two surveys of a total of 323 professional software developers" and "analysis of 179 API documentation units." Meng 2018: semi-structured interviews and a follow-up questionnaire (no n in the abstract). Meng 2019: developers observed while solving tasks with a simple API (no n in the abstract). Brandt: a lab study building a chat room, plus "a month of queries to an online programming portal". Aghajani: "878 documentation-related artifacts" from mailing lists, Stack Overflow, issue trackers and pull requests.
- **Key numbers:** Uddin & Robillard: "The three severest problems were ambiguity, incompleteness, and incorrectness of content"; six of the 10 problems were named as "blockers" that made respondents use another API. Robillard 2009: three obstacles — "the need to discover design rationale," "finding credible usage examples at the right level of complexity," and "understanding inexplicable behavior." Meng 2018: developers "initially try to form a global understanding regarding the overall purpose and main features of an API, but then adopt either a concepts-oriented or a code-oriented learning strategy". Brandt: web use for "just-in-time learning", to "clarify and extend their existing knowledge," and to "remind themselves of details".
- **Replication status:** The same complaints (examples, completeness, intent) recur across several independent surveys and one mining study, which Aghajani ran precisely because "previous studies ... have been based on surveying developers which naturally leads to somewhat biased view". The two-strategy split comes from one group (Meng et al.). **No study was found that tests whether reading docs one way leads to better work than another way.**
- **Verdict:** HELD UP IN PART — the list of obstacles is well repeated as *self-report*; any advice on *how to read* API docs is ADVICE ONLY, NO EXPERIMENTS.
- **Game note:** Weak fit for a two-condition game because there is no experimental effect to reproduce. A possible honest station: give a small made-up API page and a task; version A has a worked example at the top, version B has the same facts as reference text only; time to a correct call. Label it as the lab's own test, not a replication.

### B10.7 Tracing and explaining code go with being able to write code

- **Claim:** Students who cannot trace code usually cannot explain it, and students who write code well can usually do both; this is a correlation.
- **Best sources:**
  - Lister et al. (2004), "A multi-national study of reading and tracing skills in novice programmers", ITiCSE working group report, DOI 10.1145/1044550.1041673 — **abstract only** (OpenAlex, quoted).
  - Lopez, Whalley, Robbins & Lister (2008), "Relationships between reading, tracing and writing skills in introductory programming", ICER 2008, DOI 10.1145/1404520.1404531 — **abstract only** (OpenAlex), plus numbers as reported in Lister, Fidge & Teague 2009 (**full text**).
  - Lister, Fidge & Teague (2009), "Further evidence of a relationship between explaining, tracing and writing skills in introductory programming", ITiCSE 2009, pp. 161–165, DOI 10.1145/1562877.1562930 — **full text** (https://opus.lib.uts.edu.au/bitstream/10453/12063/1/2009002693.pdf).
  - Venables, Tan & Lister (2009), "A closer look at tracing, explaining and code writing skills in the novice programmer", ICER 2009, DOI 10.1145/1584322.1584336 — **abstract only** (OpenAlex, quoted).
  - Harrington & Cheng (2018), "Tracing vs. writing code: beyond the learning hierarchy", SIGCSE 2018, DOI 10.1145/3159450.3159530 — **abstract only** (OpenAlex, quoted).
  - Fowler et al. (2022), "Reevaluating the relationship between explaining, tracing, and writing skills in CS1 in a replication study", Computer Science Education, DOI 10.1080/08993408.2022.2079866 — **abstract only** (OpenAlex, quoted).
  - Xie et al. (2019), "A theory of instruction for introductory programming skills", Computer Science Education, DOI 10.1080/08993408.2019.1565235 — **abstract only** (OpenAlex, quoted).
  - Whalley et al. (2006); Corney / Teague later replications; Hassan & Zilles (2021) — **not opened** (Hassan & Zilles 2021 seen only as a search-result summary: it is about "reverse-tracing" exam questions, not about the tracing–writing link).
- **Design and sample:** All except Xie are analyses of exam scores. Lister 2004: students "from seven countries". Lopez 2008: one end-of-semester exam (Fowler's abstract gives the comparison "600+ vs. 38" students). Lister 2009: 146 Python students at a university not in the earlier studies; three tracing questions, four "explain in plain English" questions, one writing question. Harrington & Cheng: 384 second-course students. Fowler 2022: 600+ students, Python, computer-based exams, structural equation models. Xie 2019: "exploratory mixed-methods study" comparing material that teaches tracing, syntax, templates and writing step by step against traditional material; no n in the abstract.
- **Key numbers:**
  - Lopez 2008, as reported in Lister 2009 (full text): tracing iterative code alone "accounted for only 15% of the variance" in writing (R² = 0.15); explaining alone "only 7%"; "in combination, the tracing and 'Explain' questions accounted for 46% of the variance in the writing question".
  - Lister 2009 (full text, Table 3): share giving a good answer to the writing question by number of tracing questions right — 3 right: 65% (of 86 students); 2 right: 53% (of 38); 1 right: 11% (of 18); 0 right: 0% (of 4).
  - Lister 2009 (Table 4): by number of good explanations — 4: 70%; 3: 55%; 2: 33%; 1: 27%; 0: 20%.
  - Lister 2009 (Table 7, n = 137): good tracing and good explaining: 67% wrote well; good tracing, weak explaining: 46%; weak tracing, weak explaining: 10%; weak tracing, good explaining: 0% (5 students).
  - Lister 2009, their own limit: "Our data does not support the idea of a strict hierarchy".
  - Venables 2009: "some aspects of the model were sensitive to the exam used"; "the strength of the relationship between explaining and code writing was particularly sensitive".
  - Harrington & Cheng 2018: in the second course "students are equally likely to show a reverse gap in the writing-tracing direction."
  - Fowler 2022: "The original hierarchy does not appear among the 'best' candidates, but similar models do." And: "analyzing student performance on these skills at a moment in time is not sufficient to determine teaching order."
  - Xie 2019: teaching the skills step by step "resulted in improved completion rate on practice exercises" and "decreased error rate and improved understanding of the post-test." No numbers in the abstract.
- **Replication status:** The *correlation* has been found again at other universities and in another language (Lister 2009; Venables 2009; Fowler 2022 with 600+ students). The *strict order* (trace → explain → write) has not: Lister 2009 rejects a strict hierarchy, Harrington & Cheng found the gap runs both ways in a later course, Fowler's best models are not the original one. The only instructional test seen (Xie 2019) calls itself exploratory.
- **Verdict:** HELD UP IN PART — "tracing and explaining go with writing" HELD UP as a correlation; "you must learn to read before you can write" is CONTESTED and has no solid experiment.
- **Game note:** Yes, as a three-part mini-test rather than a two-condition experiment: (1) trace — "what is printed?" on two short loops; (2) explain — pick the one-line plain-English summary; (3) a Parsons-style ordering task standing in for writing. Show the student which cell of Lister's Table 7 they fall in and what share of that cell wrote well (67%, 46%, 10%). Say plainly on screen that this is a correlation.

### B10.8 Rubber-duck debugging and self-explanation while reading code

- **Claim:** Explaining your code out loud, line by line, to a duck helps you find the bug.
- **Best sources:**
  - Origin: Hunt & Thomas, *The Pragmatic Programmer* (1999) — **not opened**; an anecdote, not a study.
  - Parreira, Gillet & Leite (2023), "Robot duck debugging: can attentive listening improve problem solving?", arXiv:2301.06511 — **abstract only** (https://arxiv.org/abs/2301.06511).
  - Vihavainen et al. (2015), "Benefits of self-explanation in introductory programming", SIGCSE 2015, DOI 10.1145/2676723.2677260 — **abstract only** (OpenAlex, quoted).
  - Bisra et al. (2018), "Inducing self-explanation: a meta-analysis", Educational Psychology Review, DOI 10.1007/s10648-018-9434-x — **abstract only**, and only through the abstract of Bisra's thesis that contains the same meta-analysis (OpenAlex record pointing to https://summit.sfu.ca/_flysystem/fedora/2025-07/etd21092.pdf). The journal record had no abstract.
- **Design and sample:** Parreira: between-subjects, 101 participants thinking aloud while solving problems, to a rubber duck or to a listening robot (two robot versions). There is no "silent, no duck" group in the abstract. Vihavainen: students randomly given self-explanation assignments with or without extra supporting questions; the benefit claim rests on comparing "the combined groups" with "students from the previous year" — not a randomised comparison. Bisra: "69 effect sizes (from 64 reports)".
- **Key numbers:** Bisra: "The overall weighted mean effect size using a random effects model was g = .55." Parreira: "neither the rule-based heuristic nor the deep learning robot conditions improved performance" compared with the duck. Vihavainen: no numbers in the abstract.
- **Replication status:** I searched for any controlled experiment that compares debugging while explaining aloud against debugging silently and found none. Percentages quoted on blogs (for example "56% more bugs") came with no source. Whether Bisra's meta-analysis includes programming studies: could not verify.
- **Verdict:** ADVICE ONLY, NO EXPERIMENTS for rubber-duck debugging itself. Self-explanation prompts in general HELD UP (meta-analysis, g = .55), and that is the honest thing to cite — as a general learning effect, not as a debugging effect.
- **Game note:** Could run as the lab's own untested comparison, labelled as such: two matched buggy snippets; in one the student must type a one-line explanation of each line before choosing the buggy line, in the other they just choose. Compare accuracy and time. Do not show a "published" number because there is none.

---

## B11. Reading on the web and skim reading

### B11.1 "Concise, scannable, objective" web text and the 124% figure

- **Claim:** Rewriting a web page to be shorter, scannable (headings, bullets, bold keywords) and free of marketing language makes it much more usable.
- **Best sources:**
  - Nielsen (1997), "How users read on the web", Alertbox, https://www.nngroup.com/articles/how-users-read-on-the-web/ — **full text** (it is a short web article).
  - Morkes & Nielsen (1997), "Concise, SCANNABLE, and objective: how to write for the web", https://www.nngroup.com/articles/concise-scannable-and-objective-how-to-write-for-the-web/ — **full text** (web report; read through the fetch tool's quotes, not line by line).
- **Design and sample:** Three studies. "In Study 1, we tested a total of 11 users". Study 2: "We tested 19 participants". Study 3, the source of the percentages: "51 Web users tested 5 variations of a Web site", "between-subjects design" — so about 10 people per version. "Overall usability" was "the geometric mean of the normalized scores for the 5 measures". Tests are one-tailed t-tests.
- **Key numbers:** "79 percent of our test users always scanned any new page they came across" and "only 16 percent read word-by-word". Against the promotional original: concise "58%", scannable "47%", objective "27%", all three combined "124%" better in measured usability. Example test as reported: "t(19) = 1.95, p < .05, one-tailed."
- **Replication status:** This is a company's own report, published on its website, not peer reviewed (the page names no journal). About 10 people per condition, one-tailed tests, a composite score. I found no independent replication of the 124% figure. The broader point — that people on the web scan and stop reading early — is supported by peer-reviewed work (B11.3).
- **Verdict:** HELD UP IN PART — "readers scan" is supported elsewhere; the 58 / 47 / 27 / 124% figures are from one small in-house study and should not be presented as replicated.
- **Game note:** Yes. Two versions of the same help page: a dense promotional paragraph, and a short bulleted version with bold keywords. Ask three fact-finding questions on each; measure time and errors. This is close to Morkes & Nielsen's Study 3, run within-person. Show 124% with the label "one study, 51 people, never independently repeated".

### B11.2 The F-shaped reading pattern

- **Claim:** People look at web pages in an F shape: across the top, across a shorter line below, then down the left edge.
- **Best sources:**
  - Nielsen (2006), "F-shaped pattern for reading web content (original study)", https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content-discovered/ — **full text** (web article).
  - Pernice (2017), "F-shaped pattern of reading on the web: misunderstood, but still relevant", https://www.nngroup.com/articles/f-shaped-pattern-reading-web-content/ — **full text** (web article).
  - Buscher et al. (2009), "What do you see when you're surfing? Using eye tracking to predict salient regions of web pages", CHI 2009, DOI 10.1145/1518701.1518705 — **abstract only** (OpenAlex).
  - Pan et al. (2004); Djamasbi et al. — **not opened**.
- **Design and sample:** 2006: "we recorded how 232 users looked at thousands of Web pages"; the article shows three heat maps and gives no statistics. 2017: heat maps aggregating "more than 45 people" and "47 people"; no statistics; cites only NN/g's own material. Buscher: "20 users viewed 361 Web pages" during information-foraging and page-recognition tasks.
- **Key numbers:** None beyond the sample sizes. NN/g's own caveats: "The F viewing pattern is a rough, general shape rather than a uniform, pixel-perfect behavior." "Scanning on the web does not always take the shape of an F." It appears when text "has little or no formatting for the web", the user "is trying to be most efficient", and is "not so committed or interested that he is willing to read every word." Also: "the F-shaped scanning pattern is bad for users and businesses."
- **Replication status:** Industry report, not peer reviewed, no statistics. The only "confirmation" is the same company eleven years later. Two searches for a peer-reviewed test of the F shape itself found nothing. What peer-reviewed eye tracking does support is a weaker statement: under time pressure readers spend "more time reading text that was earlier in the paragraph, toward the top of the page and in an earlier page of the document" (Duggan & Payne 2009, abstract).
- **Verdict:** HELD UP IN PART — a top-and-start-of-paragraph bias is supported; "the F pattern" as a general law of reading is not established and its own authors restrict it to unformatted text read by an uncommitted reader.
- **Game note:** Yes, without eye tracking. A page of plain text with five target facts placed top-left, top-right, mid-left, bottom-left, bottom-right; 20 seconds; then a recall quiz. Condition A: plain wall of text. Condition B: the same text with headings and bold. Score recall by position. The F-claim predicts top and left facts are remembered in A, and the gap closes in B.

### B11.3 Skimming under time pressure: what it buys and what it costs

- **Claim:** When there is time to read only about half a text, skimming improves memory for the main ideas but not for details or inferences, and readers do it by "satisficing": read a section until it stops paying, then jump.
- **Best sources:**
  - Duggan & Payne (2009), "Text skimming: the process and effectiveness of foraging through text under time pressure", J. Experimental Psychology: Applied 15(3), 228–242, DOI 10.1037/a0016995 — **abstract only** (OpenAlex, quoted).
  - Duggan & Payne (2011), "Skim reading by satisficing: evidence from eye tracking", CHI 2011, DOI 10.1145/1978942.1979114 — **abstract only** (OpenAlex, quoted). A re-analysis of the 2009 eye data, not a new sample.
  - Reader & Payne (2007), "Allocating time across multiple texts: sampling and satisficing", Human-Computer Interaction 22(3) — **not opened** (search-result summary of the abstract only).
  - Wilkinson, Reader & Payne (2012), "Adaptive browsing: sensitivity to time pressure and task difficulty", IJHCS 70(1) — **not opened** (search-result summary only).
  - Fitzsimmons, Jayes, Weal & Drieghe (2020), "The impact of skim reading and navigation when reading hyperlinks on the web", PLoS ONE 15(9): e0239134, DOI 10.1371/journal.pone.0239134 — **abstract only** (Europe PMC record; the PMC page showed a browser check).
- **Design and sample:** Duggan & Payne 2009: "3 experiments that use expository texts" and "allow only enough time to read half of each document"; no n in the abstract. Fitzsimmons: two eye-tracking experiments, reading for comprehension vs skimming, target words that were or were not hyperlinks; no n in the abstract.
- **Key numbers:** No effect sizes in the abstracts. Findings as quoted: "skimming improved memory for important ideas from a text" "but did not improve memory for less important details or inferences". "Experiment 2 found no advantage for skimming over reading the first or second half of every paragraph." The benefit "was dependent on linkages between pages". Fitzsimmons: "readers only fully lexically process linked words when skim reading"; "Readers use hyperlinks as markers to suggest important information".
- **Replication status:** Three experiments in one paper, plus follow-ups, all from one lab (Payne and colleagues). Fitzsimmons et al. (a different lab) fit the same picture of selective, efficient processing but test a different thing. No direct independent replication of the "main ideas yes, details no" result was found. Note Experiment 2's sobering result: free skimming did no better than a fixed rule of reading half of each paragraph.
- **Verdict:** HELD UP IN PART — consistent within one lab and in keeping with a second lab's eye tracking; not independently replicated; I read abstracts only.
- **Game note:** Yes, a strong fit. A 500-word explanatory text with a time limit that allows about half of it. Condition A: skim freely. Condition B: full time on another matched text (or forced "first half of each paragraph"). Then six questions: three on main ideas, three on details. Prediction: skimming holds up on main ideas and drops on details.

### B11.4 Information foraging and "information scent"

- **Claim:** People choose links and decide when to leave a page by rough cost-benefit estimates from cues ("scent") such as link words and headings.
- **Best sources:** Pirolli & Card (1999), "Information foraging", Psychological Review 106(4), DOI 10.1037/0033-295X.106.4.643 — **not opened** (the OpenAlex record has no abstract; it shows 2,272 citations). Chi et al. (2001); Blackmon et al. (Cognitive Walkthrough for the Web) — **not opened**.
- **Design and sample / Key numbers:** Could not verify; nothing opened.
- **Replication status:** Could not assess from sources opened. The satisficing results in B11.3 are framed by their authors as foraging behaviour, which is indirect support.
- **Verdict:** Not rated — sources not opened. Treat as a widely used theory, not as a finding with a number.
- **Game note:** Possible (choose between links with strong or weak wording to find a fact; count clicks), but there is no verified published number here to set beside the student's.

### B11.5 Hypertext vs plain linear text; search vs browse

- **Claim:** Hypertext helps people find things but does not make them faster.
- **Best sources:** Chen & Rada (1996), "Interacting with hypertext: a meta-analysis of experimental studies", Human-Computer Interaction, DOI 10.1207/s15327051hci1102_2 — **abstract only** (OpenAlex, quoted). Egan et al. (1989) SuperBook — **not opened** (the lookup failed). Studies of Ctrl-F use — **not opened**.
- **Design and sample:** "23 experimental studies on hypertext", "56 pairs of effect sizes and significance levels".
- **Key numbers:** No effect sizes in the abstract. "overall performance of hypertext users tended to be more effective than that of nonhypertext users," "but the differences in efficiency measures were consistently in favor of nonhypertext users." "Overall, the complexity of tasks has the largest combined effect sizes." Graphical maps of the structure helped.
- **Replication status:** A meta-analysis, but from 1996, of pre-web systems. Not checked against newer work.
- **Verdict:** HELD UP IN PART — a meta-analysis exists, but it is old and I saw only the abstract.
- **Game note:** Possible: find five facts in a small manual, once with a search box and once with only a table of contents. Not a replication of a specific published number.

### B11.6 Screen vs paper (short entry)

- **Claim:** Comprehension of informational text is slightly worse on screen than on paper.
- **Best sources:** Delgado et al. (2018), "Don't throw away your printed books", Educational Research Review, DOI 10.1016/j.edurev.2018.09.003 — **abstract only** (OpenAlex, quoted). Clinton (2019), "Reading from paper compared to screens: a systematic review and meta-analysis", J. Research in Reading, DOI 10.1111/1467-9817.12269 — **abstract only** (OpenAlex, quoted).
- **Design and sample:** Delgado: studies from 2000–2017, between-participants (n = 38) and within-participants (n = 16) designs, "171,055 participants". Clinton: random-assignment studies 2008–2018, "k = 33; n = 2,799" for reading performance.
- **Key numbers:** Delgado: "Hedge's g = −0.21" for both designs; the paper advantage "increased in time-constrained reading", held for informational texts "but not those using only narrative texts", and "increased over the years". Clinton: "(g = −.25)"; expository "(g = −.32)", narrative "(g = −.04)"; "No reliable differences were found for reading time (g = .08)"; calibration better on paper "(g = .20)".
- **Replication status:** Two independent meta-analyses agree in size and in the moderators (informational text, time pressure).
- **Verdict:** HELD UP — small effect, about a fifth to a quarter of a standard deviation, for exactly the kind of text (expository, often under time pressure) that documentation is.
- **Game note:** Cannot be run inside a browser game (there is no paper condition). Mention only.

---

## B12. Reading mathematics and proofs

### B12.1 A 15–20 minute self-explanation booklet improves proof comprehension

- **Claim:** Undergraduates who are taught, in one short self-study booklet, to explain each line of a proof to themselves (why it follows, what it links to) understand the next proof they read better than untrained students.
- **Best sources:**
  - Hodds, Alcock & Inglis (2014), "Self-explanation training improves proof comprehension", J. Research in Mathematics Education 45(1), DOI 10.5951/jresematheduc.45.1.0062 — **full text** (authors' manuscript, https://mjinglis.github.io/files/JRME_SelfExpl_Paper.pdf).
  - Loughborough Mathematics Education Centre, "Self-explanation training: a guide for mathematics lecturers" (https://www.lboro.ac.uk/media/media/schoolanddepartments/mathematics-education-centre/downloads/SE-booklet-guide.pdf) — **full text** (one page; the authors' own summary).
  - Alcock, Hodds, Roy & Inglis (2015), "Investigating and improving undergraduate proof comprehension", Notices of the AMS 62(7), 742–752 — **not opened** (ams.org and the repository returned 403; another copy came back empty).
- **Design and sample (all from the full text):**
  - Experiment 1: 76 mathematics undergraduates (years 1–3), randomly assigned, 38 per group. Training group worked through slides ("an average of 19.9 minutes"); control group read a history-of-mathematics passage (16.8 minutes). Both then read a proof, explained it aloud line by line, and took a 14-item comprehension test scored out of 28, with the proof still in view. Graders were blind to group.
  - Experiment 2: 32 undergraduates (28 analysed), eye tracking, each read one proof before and another after training or the control activity; 10-item multiple-choice tests.
  - Experiment 3: in two normal calculus lectures "20 days apart"; 107 first-year students present at both (53 trained, 54 control), split by odd or even student ID number; 15 minutes with a paper booklet (self-explanation, or time management for the control group); a 10-item test on one proof straight after, and a 10-item test on a *different* proof 20 days later.
- **Key numbers (full text):**
  - Exp 1: trained 18.2 (SD 4.2) vs control 14.2 (SD 4.0) out of 28; "d = 0.950"; F(1,76) = 13.315, p < .001. Trained students gave 11.5 real explanations on average vs 5.8 (d = 1.017). No year-by-condition interaction (p > .2).
  - Exp 2: after training 7.56 (SD 1.9) vs control 5.56 (SD 1.5) out of 10; F(1,27) = 8.850, p = .006. Mean fixation 301 ms vs 276 ms (p = .001). More between-line eye movements after training (p = .004).
  - Exp 3: main effect of condition F(1,105) = 6.024, p = .016; "effect sizes of d = 0.410 at post-test and d = 0.350 at delayed post-test"; no effect of time and no interaction.
  - The training's core instruction, as written on the slides: after each line ask "Do I understand the ideas used in that line?", "Do I understand why that idea has been used?", "How does this idea link to other ideas in the proof/other theorems/prior knowledge that I may have?" — and it warns that paraphrasing and "OK, I understand" comments are not self-explanations.
- **Replication status:** The effect appeared in all three experiments, including one in a real lecture, so it is replicated *inside one lab with one university's students*. The classroom effect (d about 0.4) is less than half the lab effect (d about 0.95) — plan for the smaller one. The delayed test used a different proof, so it shows the reading habit lasted 20 days, not that a proof was remembered. I searched for an independent replication or a failed replication and found none. The wider self-explanation effect has a meta-analysis behind it (see B10.8: g = .55).
- **Verdict:** HELD UP IN PART — three consistent experiments, one of them in class with a delayed test; no independent replication found.
- **Game note:** Yes, and it is the best candidate in this part. Use Experiment 2's design: a short proof with five comprehension questions (before); a two-minute version of the training with the "3.14 is rational" worked example and the paraphrase/monitoring warnings; a second short proof where the student must type or pick a "because…" for each line before moving on; five questions (after). Proofs B and C and the question types are printed in the paper. Compare before and after. Say on screen that the published classroom effect was about 0.4 standard deviations.

### B12.2 How experts and beginners read a proof, and whether mathematicians skim first

- **Claim:** Compared with mathematicians, first-year students look more at the formulae and less at the words, and jump between lines less; mathematicians do not start with a quick skim. (The second half is disputed.)
- **Best sources:**
  - Inglis & Alcock (2012), "Expert and novice approaches to reading mathematical proofs", J. Research in Mathematics Education 43, 358–390 — **secondary summary** (Hodds, Alcock & Inglis 2014 full text, and the Loughborough guide above; both by the same authors). The NCTM page returned 402; an author PDF exists at https://mjinglis.github.io/files/JRME_EyeMovements.pdf but I did not read it. (The task brief gives the title as "Expertise and the reading of mathematical proofs"; the title above is the one in Hodds et al.'s reference list.)
  - Weber & Mejía-Ramos (2013), "On mathematicians' proof skimming: a reply to Inglis and Alcock", JRME 44(2), DOI 10.5951/jresematheduc.44.2.0464 — **abstract only** (OpenAlex; summarised by the fetch tool with one quoted phrase).
  - Inglis & Alcock (2013), "Skimming: a response to Weber and Mejía-Ramos", JRME 44, 471–474, DOI 10.5951/jresematheduc.44.2.0472 — **abstract only** (same record; the record wrongly repeats the other paper's title).
  - Weber (2008) — **not opened**.
  - Panse, Alcock & Inglis (2018), "Reading proofs for validation and comprehension: an expert-novice eye-movement study", Int. J. Research in Undergraduate Mathematics Education 4(3), 357–375, DOI 10.1007/s40753-018-0077-6 — **not opened** (no abstract in the record; seen only as a search-result summary).
- **Design and sample:** Eye tracking of undergraduates and research mathematicians judging whether purported proofs are valid. I did not see the sample sizes.
- **Key numbers:** None seen. In words, from the secondary sources: undergraduates "devoted more of their attention to algebraic parts of proofs and less to the surrounding text"; "mathematicians made significantly more moves from one line of a proof to another". On skimming: Inglis & Alcock "found no evidence of the initial skimming strategy hypothesized by Weber"; Weber & Mejía-Ramos re-analysed the same data and say mathematicians often did "initially skim a proof to grasp its main idea before reading individual parts of the proof more carefully"; Inglis & Alcock reply that the re-analysis rests on an invalid assumption. Panse et al. 2018 (search summary only): being told to "understand" versus "check" a proof made negligible difference to reading behaviour.
- **Replication status:** The formulae-vs-words and line-jumping differences come from one study by one group; Hodds et al.'s Experiment 2 fits them (training made students jump between lines more and their scores rose) but is not an independent replication. The skimming question is an open dispute between two groups over the *same* data set, with interview and survey work by Weber and Mejía-Ramos on the other side (not opened).
- **Verdict:** CONTESTED on skimming. The expert–novice differences: single eye-tracking study, same group's later work consistent, numbers not verified by me.
- **Game note:** Partly. No eye tracking, but a click-to-reveal proof (one line visible at a time, any line can be reopened) gives a count of jumps back to earlier lines. Condition A: read to understand. Condition B: the same after the self-explanation prompt. This doubles as the process measure for B12.1. Do not build a "skim first" station: the evidence is disputed.

### B12.3 A negative result: making the proof "easier" with multimedia (e-Proofs) did not help

- **Claim:** Adding audio commentary and highlighting to a proof does not improve comprehension, and retention was worse.
- **Best sources:**
  - Roy, Inglis & Alcock (2017), "Multimedia resources designed to support learning from written proofs: an eye-movement study", Educational Studies in Mathematics, DOI 10.1007/s10649-017-9754-7 — **abstract only** (OpenAlex, quoted; the Springer page redirected to a login even though the record says open access).
  - Roy, Alcock & Inglis (2010), conference paper — **secondary summary** (Hodds et al. 2014 full text).
  - Fuller et al. (2011) on Leron's "structured proofs" — **secondary summary** (Hodds et al. 2014 full text).
- **Design and sample:** Study 1: students studied an e-Proof or a standard written proof, tested at once and after a delay. Study 2: eye movements while studying each form. No n in the abstract.
- **Key numbers:** None in the abstract. In words: "the groups performed similarly at immediate test, but the e-Proof group exhibited poorer retention." "participants who studied an e-Proof exhibited less processing effort when not listening to the audio commentary." From Hodds et al. on structured proofs: students were better at summarising the key ideas "but ... performed slightly, albeit not significantly, worse on other aspects of proof comprehension."
- **Replication status:** Reported twice by the same group (2010 conference paper and 2017 article; I could not tell whether these are the same data). A second "improve the presentation" idea, structured proofs, also gave little (Fuller et al., a different group, seen second-hand). Hodds et al. cite a meta-analysis (Wittwer & Renkl 2010, **not opened**) that added instructional explanations bring limited benefit.
- **Verdict:** FAILED as an intervention (the hoped-for benefit did not appear; retention was worse). Strength of evidence: one group, abstract-level reading.
- **Game note:** Yes, and it pairs well with B12.1 as "what helps and what does not". Condition A: a proof with every step explained for you in side notes. Condition B: the same proof with a blank "because…" to fill for each line. Test at once, and again at the start of the next class. Prediction from these papers: similar now, B better later.

### B12.4 Why and how working mathematicians say they read proofs

- **Claim:** Mathematicians read published proofs mainly to pick up methods, and often check a proof by examples or trust in the source rather than line by line.
- **Best sources:** Weber & Mejía-Ramos (2011), "Why and how mathematicians read proofs: an exploratory study", Educational Studies in Mathematics, DOI 10.1007/s10649-010-9292-z — **not opened** (no abstract in the record; a PDF exists at https://sites.math.rutgers.edu/~jpmejia/files/Weber_Mejia_%282011ESM%29.pdf, not read). Mejía-Ramos & Weber (2014; online 2013), "Why and how mathematicians read proofs: further evidence from a survey study", Educational Studies in Mathematics 85(2), 161–173, DOI 10.1007/s10649-013-9514-2 — **not opened** (no abstract in the record).
- **Design and sample / Key numbers:** Could not verify. These are interview and survey studies (self-report), not experiments.
- **Replication status:** The survey was run as a follow-up to the interviews by the same authors; I could not check what it found.
- **Verdict:** Not rated — sources not opened. Self-report in any case.
- **Game note:** None.

---

## Summary table

| Finding | Verdict | How well I could read the sources |
|---|---|---|
| B10.1 Code is read less linearly than prose | HELD UP IN PART (prose vs code held up; expert vs novice difference CONTESTED) | Good: two papers in full text; the failed replication only second-hand |
| B10.2 First scan of the code predicts faster defect finding | HELD UP IN PART (correlation seen twice; n = 5 original; cause untested) | Weak: abstracts only |
| B10.3 Beacons, plans, rules of discourse | CONTESTED | Weak: abstracts only for the classics; no numbers for Soloway & Ehrlich; one modern paper in full |
| B10.4 Word names beat single letters | HELD UP IN PART (words vs letters yes; abbreviations conflict; no benefit shown for beginners) | Medium: abstracts with numbers |
| B10.5 camelCase vs under_score | CONTESTED (replication reversed the speed result) | Medium: abstracts; the joint 2013 paper not opened |
| B10.6 API documentation obstacles | HELD UP IN PART as self-report; advice on how to read docs is ADVICE ONLY, NO EXPERIMENTS | Medium: abstracts; one key paper not opened |
| B10.7 Tracing and explaining go with writing code | HELD UP IN PART (correlation held up; strict "read before write" order CONTESTED) | Good for one replication in full text; abstracts for the rest |
| B10.8 Rubber-duck debugging | ADVICE ONLY, NO EXPERIMENTS (general self-explanation effect HELD UP, g = .55) | Medium: abstracts; no experiment exists to read |
| B11.1 Concise, scannable, objective text (124%) | HELD UP IN PART ("readers scan" yes; the 124% is one small in-house study, not replicated) | Good: the original web reports opened |
| B11.2 F-shaped pattern | HELD UP IN PART (top and start-of-paragraph bias yes; the F shape as a law no) | Good for the industry reports; no peer-reviewed test found |
| B11.3 Skimming under time pressure | HELD UP IN PART (one lab; main ideas yes, details no) | Weak to medium: abstracts only |
| B11.4 Information foraging / scent | Not rated | Not opened |
| B11.5 Hypertext vs linear text | HELD UP IN PART (1996 meta-analysis) | Weak: one abstract; SuperBook not opened |
| B11.6 Screen vs paper | HELD UP (two meta-analyses, g about −0.21 to −0.25) | Medium: abstracts with numbers |
| B12.1 Self-explanation training for proofs | HELD UP IN PART (three experiments, one lab; no independent replication found) | Good: full text |
| B12.2 Expert vs novice proof reading; skimming | CONTESTED on skimming; rest is one study | Weak: second-hand and abstracts |
| B12.3 e-Proofs did not help | FAILED as an intervention | Weak to medium: abstract and second-hand |
| B12.4 Why and how mathematicians read proofs | Not rated | Not opened |

## What the evidence in this part does and does not support, in plain terms

- **Experiments with a control group exist for:** self-explanation training on proofs (B12.1); identifier names (B10.4, B10.5); writing style of web text (B11.1, one small study); skimming under time pressure (B11.3); e-Proofs (B12.3).
- **Only correlations or observation exist for:** scan-first in code review (B10.2); tracing/explaining and writing (B10.7); everything about API documentation (B10.6); the F-pattern (B11.2).
- **No experiment at all was found for:** rubber-duck debugging (B10.8); any advice on the best order in which to read documentation or a codebase.
- **Results that did not survive a replication attempt, good for a "failed" shelf:** camelCase reads faster (B10.5); experts read code less linearly than novices (B10.1, Peachock 2017 did not find it); the strict trace → explain → write hierarchy (B10.7); the claim that mathematicians do not skim (B12.2, disputed on the same data).

## A note on method

- The ACM Digital Library, NCTM, Bath and Loughborough repository pages, core.ac.uk and one PMC page refused automated access. For those papers the abstract was read from the OpenAlex or Europe PMC record of the same DOI. Where the small model that reads pages for me paraphrased instead of quoting, I have said "paraphrased" and given no number that was not inside a quotation.
- Five papers were read in full from PDFs: Busjahn 2015; Peitek 2020; Lister, Fidge & Teague 2009; Hodds, Alcock & Inglis 2014; and the one-page Loughborough guide. Numbers from these are the most reliable in this part.
- Author lists are given in full only where I saw them on a page; otherwise "et al.".

