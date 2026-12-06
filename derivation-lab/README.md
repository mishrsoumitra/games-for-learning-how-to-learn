# Derivation Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/derivation-lab.html  
**File:** [`derivation-lab.html`](derivation-lab.html), one file that works offline  
**Lecture:** Lecture 6 · Chunking (no slide mapped yet)

One file, `derivation-lab.html`, added on 17 November 2026 and changed the same day into two parts. It is the chess experiment of the Expert and Novice Lab done with lines of Maths and physics: the student reads a few lines for twenty seconds and then puts the symbols back. Part 1 has lines a Class 12 student has chunks for. Part 2 has lines they have no chunks for. It fits Lecture 6 (Chunking). No slide is mapped to it yet.

## The idea behind it

When an expert looks at a chess position for five seconds, they put back about 16 pieces. A beginner puts back about 4. But when the same pieces are put on squares picked by chance, the expert does no better than the beginner. Chase and Simon (1973) took this to mean that experts don't have a bigger memory. They hold the board as a few big chunks (a castled king, a pawn chain) where the beginner holds 25 separate pieces. Sweller and Cooper (1985) found the same thing with lines of algebra: students who knew algebra remembered real equations far better than strings of the same symbols in a random order.

This lab does that experiment with something every one of our students has written in Class 11: a physics derivation. If you know how the third equation of motion comes out of v = u + at, you don't hold 47 symbols. You hold four or five steps, and you can write the symbols back from the steps. If you shuffle the same symbols, the steps are gone, and everyone is back to holding single symbols. The gap between the two numbers is what the student's knowledge of that derivation is worth to their working memory.

What we want students to take from it: being able to "see" a derivation in a few steps is something you build by working through it, and it is exactly what lets you keep up when a teacher writes fast on the board.

The lab has two parts so that the student sees this on their own result. In Part 1 we read lines we have practised many times in school, such as a quadratic solved by factorisation. In Part 2 we read lines that are just as logical but that we have never practised, such as why Euclid's method for the GCD works, and one set where the symbols are jumbled. The time on the screen is the same in both parts.

## What the student does

1. Picks **Part 1 · Lines from school** or **Part 2 · Lines that are new to you** on the start page. Each part has three sets and takes about six minutes.
2. Presses Show the lines. Three to five lines stay on the screen for 20 seconds (10 seconds is a setting) and are then cleared.
3. Puts the symbols back line by line by tapping keys (only the symbols of that set, with Delete and Next line). On a laptop the student can type.
4. Presses Done and sees their lines next to the lines that were shown, with every symbol marked right, wrong or missed.
5. After every set that is not jumbled, answers one question: "Before today, could you write these lines on your own?" (yes, some of it, no).

**Part 1** always has the quadratic equation solved by factorisation, one more from school Maths (a linear equation, or the square of a + b), and one Class 11 physics derivation (third or second equation of motion, work and kinetic energy, or K = p²/2m).

**Part 2** has two sets of proper Maths that is not taught till Class 12, picked from three (why Euclid's method for the GCD works, adding the same number to both sides of a congruence, and why "if p then q" is the same as "if not q then not p"), and one set where the symbols of a Part 1 set are in an order picked by chance.

The start page asks the student to do both parts before opening the Guide, because the Guide gives away what the experiment looks for.

## What the student gets back

- After each part, a sheet with symbols put back out of every 100, and set by set the student's lines next to the lines shown. Under each set are its steps in words: for Part 1 the three to five steps that somebody who knows it holds in place of 40 symbols, and for Part 2 the reasoning explained, so the student can see the new lines are as logical as the old ones.
- When both parts are done, a sheet at the top that puts them next to each other: lines from school, proper Maths not taught in school, and symbols in a chance order, with a reading in plain words and the link to the chess experiment.
- Every run is kept on the device, with CSV export (one row per set) and JSON export (with the time of every key press). A part that is stopped half way is not saved.

## How it is built

- Ten sets of lines, all written out for this lab. From school: quadratic by factorisation (42 symbols, 4 lines), linear equation (25, 4 lines), square of a + b (39, 3 lines), third equation of motion (47, 4 lines), second equation of motion (41, 4 lines), work and kinetic energy (40, 5 lines), kinetic energy from momentum (32, 5 lines). Not taught in school: Euclid's GCD (35, 5 lines), congruence (31, 4 lines), contrapositive (24, 5 lines). A symbol is one letter, one number, ½, the raised 2, one sign, one bracket, a comma, or the words gcd and mod.
- The jumbled set takes every symbol of the quadratic or of one physics derivation, shuffles them, and cuts them into lines of the same lengths. This follows Chase and Simon's random positions (the same pieces on squares picked by chance).
- Why 20 seconds: the first version used 5 seconds, as the published single-equation experiments do. Soumitra tried it and could not read the lines once in that time, so the default is 20 seconds with 10 as the other choice.
- Why two parts: in the first version the real and the jumbled sets were mixed in one run, the sets were long, and the difference between chunked and not chunked did not come through. Now the two are separate, and Part 2 also has logical lines the student has no chunks for, so the contrast is "practised against not practised" and not only "sense against nonsense".
- Marking is the lab's own. Each of the student's lines is lined up with a shown line (longest common subsequence), so a symbol missed in the middle does not spoil the rest of the line. Lines are matched in order, so a line that is left out does not spoil the lines after it. A line counts right symbols minus wrong symbols, never less than 0.
- Why wrong symbols cancel: in a simulation, filling every line with symbols in a random order got about 10 symbols "right" out of 40 by alignment alone. With the cancel rule the same filling is counted as 1 to 4 symbols for every one of the ten sets.
- Results are stored under a new key (`derivation-lab:v2`), so runs from the first version are not shown.
- Tested 17 November 2026 in headless Chrome with a bot that plays both parts through the real keys and buttons, in both orders, with the real 20-second timer on one set, plus editing in the middle of a line, typing, stopping half way and the export, at laptop and phone width, with no console errors. Tested again on 6 December 2026 after the move to the grauity look.

## The research behind it (opened 17 November 2026)

- **Sweller and Cooper (1985)**, *Cognition and Instruction* 2(1), 59–89. Full text read (scan). Experiment 1: 22 Year 9 students, 22 Year 11 students and 18 university students in Maths teacher education, in Sydney. Each line of algebra was on a screen for 5 seconds, then 30 seconds to write it. Four real equations and four random symbol strings in a set. The score was the longest continuous correct string. First test, Table 1: equations 7.9, 10.3, 10.9; random strings 4.4, 4.5, 4.4. Year 9 against the rest was significant for equations, and nothing between groups was significant for random strings. Year 11 and university did not differ. The paper models the task on de Groot (1966), not on Chase and Simon.
- **Geary, Hoard, Nugent and Rouder (2015)**, *Journal of Experimental Child Psychology* 140, 211–227. Author manuscript read up to the results. 171 US ninth graders, 5 seconds, 30 seconds to write, longest continuous correct string as a percentage. Valid equations 55 (19 symbols) and 44 (15 symbols); invalid 22 and 28. One grade only, so there is no expert and novice comparison in it.
- **Ranney (1987)**, *Memory & Cognition* 15(1), 29–41. Full text read. With about 110 ms on screen and a forced choice of one character, algebraic strings were no better than scrambled ones (74.0% against 73.7%, Experiment 1).
- **Egan and Schwartz (1979)**, *Memory & Cognition* 7(2), 149–158. Full text read. Experiment 2: six electronics technicians against six novices, 5 or 10 seconds, real circuit drawings and drawings with the symbols at random places. Technicians were better on real drawings and not on random ones. Group means are only in a figure, so the lab quotes none. The authors say they can't rule out guessing.
- **Chase and Simon (1973)** was read in full on 15 November 2026 for the Expert and Novice Lab. The numbers used here are the ones listed in the [Expert and Novice Lab README](../expert-novice-lab/README.md).
- **Not opened:** McKeithen, Reitman, Rueter and Hirtle (1981) on recall of real and scrambled programs, and Bernard (1983) on recall of equations after 1.5 seconds. The lab does not mention either.

## What to tell students about the limits

- The published experiments used single equations shown for 5 seconds. Nobody we could find has done this with several lines of working, with physics formulas, or with logical material that is new to the student. Both parts of this lab are our own version, and the Guide says so. Don't compare a student's number with the published numbers.
- In Part 1 a student partly works the lines out again. That is what the experiment is about, but the number is not a measurement of memory.
- The lab can't know what is new to a student. One who has done Olympiad Maths may know Euclid's proof. The question after each set records this.
- The Part 2 sets are a little shorter than the Part 1 sets and use some signs the students may not have met (| and ≡, → and ¬). So Part 2 is not only "same lines, less practice".
- Sweller and Cooper scored equations and random strings by different rules and never tested one against the other. Don't say "equations were so many times better" from that paper.
- Each part has three sets. The class's numbers together mean more than one student's.

## Activities to add next

- A Projector mode where the class sees one set of lines and each student puts it back on their own phone.
- Teach one of the Part 2 derivations in class (Euclid's method is a good one), let the students do it by hand for a week, and then do Part 2 again, so each student sees their own number change as the chunk forms.
- More sets for each part, so a second try does not repeat the first.
- Reading the pauses between key presses, the way the chess experiment reads bursts.
- A class view that collects the exported files.
