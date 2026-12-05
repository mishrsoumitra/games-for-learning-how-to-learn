# How the Mind Learns Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/how-the-mind-learns-lab.html  
**File:** [`how-the-mind-learns-lab.html`](how-the-mind-learns-lab.html), one file that works offline  
**Lecture:** Lecture 12 · How Our Mind Learns; Lecture 6 · Chunking

One file, `how-the-mind-learns-lab.html`, added on 16 November 2026 with twelve small experiments from the first five chapters of Daniel Willingham's *Why Don't Students Like School?*, and extended on 22 November 2026 to 42 experiments from all ten chapters (see "What changed on 22 and 23 November 2026" below). The student does each one on themselves. It fits any lecture that uses the working memory and long-term memory picture, and Lecture 6 (Chunking) in particular. No slide is mapped to it yet.

## The idea behind it

Daniel Willingham's *Why Don't Students Like School?* (2nd edition, 2021) takes what cognitive science knows about learning and turns it into ten principles for a classroom, one per chapter. The ones we use most in the course are:

1. People are curious, but they are not naturally good thinkers. Thinking is slow and effortful, and we avoid it when we can (the candle problem, the tea ceremony).
2. Factual knowledge comes before skill. You can't think well about something you know nothing about (the cricket match, the paragraph without a title, the four cards).
3. Memory is the residue of thought. We remember what we thought about, not what we looked at a thousand times (the dial pad, the two questions about words).
4. We understand new things in terms of things we already know, so a new idea at first stays tied to the example we learned it with (the general and the doctor).
5. Working memory is small, and practice is what makes things automatic so they stop taking space in it (the sentence written in numbers, the picture with a word on it).
6. Experts think differently from beginners, not just faster.
7. Students are more alike than different in how they learn. The book argues against learning styles.
8. Intelligence can be changed with sustained hard work.
9. Technology and attention: what phones and screens do and don't change in how we think.
10. Teaching, like anything else, gets better with practice and feedback.

Each station takes one demonstration or study from the book and does it on the student, so they see the principle in their own result before they read it. Chapter 6's two experiments (chess and physics sorting) are in the [Expert and Novice Lab](../expert-novice-lab/README.md).

## What the student does

The first twelve stations are in this table. They take two to five minutes each, about thirty-five minutes in all. The thirty newer ones are in the table further down. Any one station can be done alone.

| Station | Chapter | What the student does |
|---|---|---|
| The candle on the wall | 1 | Thinks for up to two minutes about fixing a candle to a wall with matches and a box of drawing pins, then says which idea they had. |
| Three rings and a tea ceremony | 1 | Moves three rings across three pegs, then reads the same puzzle told as a tea ceremony and rates how hard it looks. |
| Twenty letters, twice | 2 | Sees twenty letters for eight seconds and types them. Then again with a row where the spaces fall on IIT, PAN, RBI and so on. |
| A paragraph without a title | 2 | Reads a vague paragraph, rates how well they understood it, then reads it again with its title. |
| Two last overs | 2 | Reads the end of a cricket match and the end of a baseball game, 35 seconds each, and answers four questions on each from memory. |
| Four cards | 2 | Picks which cards to turn over for "vowel means even number", then for "voting means 18 or older". |
| Two questions about words | 3 | Answers "does it have an E?" for twelve words and "is it pleasant?" for twelve others, then gets a surprise recall test. |
| Things you have seen a thousand times | 3 | Six questions about a dial pad, the flag, a logo, a keyboard, the rupee sign and a dice. |
| Eight sentences and eight hints | 3 | Reads eight sentences, does four sums, then gets a hint for each thing. Half the hints match the sentence they read and half are about another side of the thing. |
| A general and a doctor | 4 | Reads the fortress story, then tries the radiation problem, first alone and then with a hint to use the story. |
| A sentence written in numbers | 5 | Reads a sentence where A is 1, B is 2 and so on, in their head, and types it from memory. Then the same with an ordinary sentence shown for four seconds. |
| Name the picture, not the word | 5 | Presses the name of an animal picture that has a word printed on it, 24 times. |

## What the student gets back

- After every station, a card with their own numbers, what happened in the original study, and what the book takes from it for a student.
- A result sheet with one count at the top: at how many stations the thing the book describes showed up in the student's own result. There is no score out of 100 in this lab, because most stations have no right answer.
- A one-line summary per station, history on the device, and CSV and JSON export. A run that is stopped keeps the stations that were finished.

## How it is built

- It reuses the station engine, result sheet, history and export of the Thinking, Fast and Slow Lab. The stations, the home page, the guide and the wording are new. Projector mode is not offered, because most stations need typing.
- Every sentence, word list and paragraph was written for this lab. Nothing is copied from the book. American material is replaced: IPL, GST, ATM, UPI, SBI, JEE and IIT, PAN, RBI, OTP, SIM, USB for the letter rows; cricket against baseball for Recht and Leslie; the voting age for the drinking age.
- Where the original study compared two groups of people, one student does both halves here, in an order picked by chance where the order could matter.
- "It showed up for you" uses cut-offs that are the lab's own: three more letters in the chunked row, a rise of two points with the title, more recalled from the meaning list, and so on. A station that can't say is left out of the count.
- The candle and the doctor's problem can't read the student's idea. They ask the student to say which of several ideas was theirs.
- Tested 16 November 2026 in headless Chrome with a bot that plays all twelve stations through the real buttons, at laptop and phone width, with no console errors.

## The research behind it (opened 16 November 2026)

- **The book.** The lab did not have the whole book. Which demonstration is in which chapter comes from the publisher's excerpt of chapter 1 (2nd ed.), search snippets of the 1st edition, and Willingham's *American Educator* articles (2002 to 2009). The number-code sentence is in chapter 5. The four-card task is in chapter 2.
- **Read in full:** Bransford and Johnson (1972), Experiment II: comprehension 4.50 with the title before, 2.29 with no title, 2.12 with the title after; recall 5.83, 2.82, 2.65 of 18. Recht and Leslie (1988): 64 students, re-enactment 27.5 of 40 for poor readers with high knowledge against 18.8 for good readers with low knowledge. Nickerson and Adams (1979): 15 of 36 picked the right penny from 15 drawings; median 3 of 8 features drawn. Gick and Holyoak (1980), Experiment IV: 3 of 15 without a hint, 11 of 12 with a hint, under 10 percent with no story. Griggs and Cox (1983): 74 percent on the drinking-age version, usually under 10 percent on the abstract version. Kotovsky and Simon (1990): story versions of the Tower of Hanoi took up to 16 times as long. Starreveld and La Heij (2017): picture and word interference of roughly 40 to 70 ms.
- **Not opened:** Hyde and Jenkins (1973) and Barclay and colleagues (1974). The station cards give their findings in words, with no numbers, and say so. The candle-problem figures (about four in ten solve it with the box full) are from a secondary summary of Duncker (1945) and Adamson (1952), and the card says so.

## What to tell students about the limits

- The count on the result sheet is not a mark. The research results are averages over many people, and each station here is one short try.
- A station works only the first time. The second time, the student knows the trick.
- Since 22 November 2026 every chapter has stations. The two experiments of chapter 6 (chess and physics sorting) are still in the Expert and Novice Lab.

## What changed on 22 and 23 November 2026

Soumitra asked that every example in the book be turned into a game, for Lecture 12 (How Our Mind Learns), which goes through the book's ten principles. The whole second edition was read in his Kindle copy, from the Introduction to the Conclusion, and every example was listed with its page: about 45 demonstrations and studies a person can take part in, and about 125 stories and classroom examples. The twelve stations of 16 November were checked against the book, and thirty stations were added. The lab now has 42 stations over all ten chapters and takes about two hours, so the setup page lets the student pick one chapter by tapping its name.

| New station | Chapter | From the book (Kindle page) | What the student does |
|---|---|---|---|
| A question and a sum | 1 | Polar bear (11), 18 × 7 (13) | Answers three easy questions and does 18 × 7 in the head. The page times both. |
| What the writer left out | 2 | Barbecue sentence (30), lake house and tide (31), long *Moby-Dick* sentence (32) | Reads two sentences with a gap and one long sentence with none, and answers one question on each. |
| Two paragraphs with the same shape | 2 | Motor learning and chiffon cake (43–44) | Reads a paragraph on chai and one on motor learning, predicts which will stay, and takes a short test. |
| Two students and 500 new facts a month | 2 | Table 2.1 (45) | Guesses what happens to the gap, then moves a slider through ten years. |
| What stayed and what did not | 3 | The two circles (61–62) | Says, for twelve things, if they come to mind right now. |
| What will the class remember? | 3 | Biscuits (57), plot diagram (67), Instagram sum (68), slides project (84), demonstration (85) | Judges six classroom cases. |
| A coin that always lands heads | 3 | The statistics lesson and Table 3.1 (76–80) | Watches heads come up and says when the claim is believed. |
| Eight words in order, twice | 3 | Mnemonics on "radio, shell, nurse" (81–83) | Learns one list by repeating and one by a chain of pictures. |
| Four kinds of numbers | 4 | Scales of measurement and the three test cases (98–100) | Reads a short lesson, rates their understanding, sorts five new cases. |
| Which problem is the same? | 4 | Cocktail sauce and miles to work (106) | Solves one word problem and picks which of three others is solved the same way. |
| One word, before and after | 4 | Hurricane, "eye" and "pressure" (107–108) | Gives the first meaning of two words before and after a weather report. |
| Three plots and one idea | 4 | Irony in three plays (112–114) | Finds what three plots share, then finds it in a new plot. |
| Three depths of knowing | 4 | Rote, shallow, deep (101–105) | Places five student answers at a depth. |
| Too many things at one time | 5 | 19 × 6 and the huge sum (119), butterfly and dragonfly (120) | Two sums and two word questions, all in the head. |
| Numbers first, then letters | 5 | Working-memory test in the note (139) | Sorts mixed letters and numbers in the head, row growing from three; two logic questions. |
| Six decisions about practice | 5 | Parapluie (130), 120 minutes (131), cramming (131–133), forgetting graphs (128–129) | Answers six questions and sees the research. |
| A hotel bill and a strange law | 5 | Pesos (133), the pen law (133–136) | One question on each, timed. |
| A cricket series and a bag of marbles | 5 | Basketball series and urn (139) | Two probability questions that are one sum. |
| Seven clues and seven guesses | 6 | The *House* case (145–146) | Chooses the doctor's guess after each clue. |
| How does somebody become an expert? | 6 | Violin hours (153–155), ten-year rule (156), eye movements (161), expert self-talk (152) | Five guesses. |
| A rod in a tilted frame | 7 | Figure 7.2 (171–173) | Sets a rod upright four times with a slider, then finds a triangle hidden in a box. |
| Three questions about your own head | 7 | Imagery questions (174), "footbath" (175) | Answers three questions and says how each answer was found. |
| Pictures and spoken words | 7 | Anne and Victor (176), Kathy (168) | Names their own style, then learns eight pictures and eight spoken words. Uses the browser's voice, and prints the words if there is none. |
| What do you believe about intelligence? | 8 | PISA statement (204), Felix and Mel (202) | Rates the statement and makes three choices. No right answers. |
| Five guesses about intelligence | 8 | Four tests (192–194), twins table (196), basketball twins (198–200), Flynn effect (200–201) | Five guesses. |
| Numbers, backwards | 9 | Backward digit span, Figure 9.1 (220) | One guess, then a backward span test from three numbers up. |
| A letter and a number in four boxes | 9 | Task switching, Figure 9.2 (221–222) | 8 practice and 48 real trials. The page compares the time after a change of task with the time after a repeat. |
| One sentence with three endings | 9 | Barbecue with three endings (226–229) | Picks the fact used for each ending. |
| Money now or more money later | 9 | Ice cream (237), delay discounting (238) | One question, then fifteen choices that find what ₹10,000 after a month, a year and five years is worth today. |
| Practice, or only experience? | 10 | Driving (253–254), five features of deliberate practice (255) | One guess, then five questions about their own last study sitting. |

**What was corrected in the first twelve.** The guide now gives the book's own versions: the letter demonstration has seventeen letters (CNN, PHD, LOL, GMT, FAQ), the cards are A, 2, B, 3 and BEER, 31, COKE, 17, the shallow question is about A and Q, the picture-word figure is from Rosinski and colleagues (1975), the number sentence reads "Picture this commonplace scene", and the book tells the doctor's problem before the general's.

**How the new numbers were checked.** Read in full: Ericsson and colleagues (1993), Buswell (1922), Yeager and colleagues (2019), the OECD PISA 2018 executive summary, Dickens and Flynn (2001), MacLeod and colleagues (1986), Cepeda and colleagues (2006), Rohrer and colleagues (2005), and the 2016 draft of Green, Rao and Rothschild. Read as a summary only: Rogers and Monsell (1995), Green, Myerson and Ostaszewski (1999), Ellis and colleagues (1998), Rosinski and colleagues (1975), Van Overschelde and Healy (2001), Pashler and colleagues (2008). Not opened: Gignac (2015), Kyllonen and Christal (1990), Bower and Clark (1969). The guide in the lab says this for each station.

**Where the lab differs from the book, on purpose.**
- The book's "about 20% slower" for task switching and its "15 to 20%" for the four cards could not be confirmed. The cards say they are the book's figures. The papers that were opened give about 10% for the four cards.
- The violin question uses the paper's figures for age 18 (7,410, 5,301 and 3,420 hours), and mentions the book's graph for age 20.
- For the series and marbles study, the people tested were sports writers and analysts, the marbles were in jars, and the measure was how well the answers hung together. The card says so.
- Backward digit span: two later papers found a very small fall on the same data. The card says so.

**What is not a station, and why.** Studies that need a laboratory or many years (hypnosis and forty drawings, brain scans of visual and verbal people, the gene studies, the reading-time diaries), advice written for teachers (story structure, how to praise, the questions before buying technology, the five-step video method), and pictures of an idea (the astrolabe, the Chinese room, Table 7.1, Gardner's eight intelligences, Table C.1).

**Limits to tell students.** The stations where the student only guesses a result or judges a case are not in the count at the top of the result sheet. One person and two short lists can't test learning styles, and the card says so. The rod-and-frame pull is weak on a lit screen. The joined word list always comes second. Five choices for each wait give only a rough money value.

**Testing.** 23 November 2026, headless Chrome: a bot played all 42 stations through the real buttons in one run with no console errors, and home, setup, guide and the new drawn cards were looked at on laptop and phone width.

## Activities to add next

- A recall test after the paragraph without a title, with half the class getting the title first and half not at all, as in the original, using exported files.
- A second round of the number-code sentence after five minutes of practice with the code, to show the decoding getting faster.
- A drawing version of the "seen a thousand times" station with a ten-rupee coin.
- A research audit that opens Hyde and Jenkins (1973), Barclay and colleagues (1974), Rogers and Monsell (1995), Gignac (2015) and Kyllonen and Christal (1990) in full.
- A class version of the letters-and-numbers station that plots each student's longest row against a reasoning score from exported files.
