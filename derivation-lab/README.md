# Derivation Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/derivation-lab.html  
**File:** [`derivation-lab.html`](derivation-lab.html), one file that works offline  
**Lecture:** Lecture 6 · Chunking (no slide mapped yet)

One file, `derivation-lab.html`, added on 17 November 2026. It is the chess experiment of the Expert and Novice Lab done with derivations: the student looks at a few lines of algebra for five seconds and then puts the symbols back. It fits Lecture 6 (Chunking). No slide is mapped to it yet.

## The idea behind it

When an expert looks at a chess position for five seconds, they put back about 16 pieces. A beginner puts back about 4. But when the same pieces are put on squares picked by chance, the expert does no better than the beginner. Chase and Simon (1973) took this to mean that experts don't have a bigger memory. They hold the board as a few big chunks (a castled king, a pawn chain) where the beginner holds 25 separate pieces. Sweller and Cooper (1985) found the same thing with lines of algebra: students who knew algebra remembered real equations far better than strings of the same symbols in a random order.

This lab does that experiment with something every one of our students has written in Class 11: a physics derivation. If you know how the third equation of motion comes out of v = u + at, you don't hold 47 symbols. You hold four or five steps, and you can write the symbols back from the steps. If you shuffle the same symbols, the steps are gone, and everyone is back to holding single symbols. The gap between the two numbers is what the student's knowledge of that derivation is worth to their working memory.

What we want students to take from it: being able to "see" a derivation in a few steps is something you build by working through it, and it is exactly what lets you keep up when a teacher writes fast on the board.

## What the student does

1. Presses Show the lines. Four or five lines of algebra stay on the screen for 5 seconds (10 seconds is a setting) and are then cleared.
2. Puts the symbols back line by line by tapping keys: the letters of that set, 2, ½, the small raised 2, =, +, −, / and the brackets, with Delete and Next line. On a laptop the student can type.
3. Presses Done and sees their lines next to the lines that were shown, with every symbol marked right, wrong or missed.
4. Does this four times (two is a setting). Two sets are derivations as they are. The other two are the symbols of a derivation in an order picked by chance. The two kinds alternate, and which kind comes first is picked by chance.
5. After each real derivation, answers one question: "Before today, could you write this derivation on your own?" (yes, some of it, no).

The home page asks the student to do the experiment before opening the Guide, because the Guide gives away what the experiment looks for.

## What the student gets back

- Symbols put back out of every 100, for the derivations and for the chance-order sets, next to each other.
- A reading in plain words that depends on the gap between the two, and a line that compares the derivations the student said they could write with the ones they said they couldn't.
- The published numbers for Class 9 students (Geary and others, 2015) in a small table, with a note on why to compare loosely.
- Set by set: the student's lines next to the lines shown, and for each real derivation the four or five steps that somebody who knows it holds in place of 40 symbols.
- Every run is kept on the device, with CSV export (one row per set) and JSON export (with the time of every key press). A run that is stopped half way is not saved.

## How it is built

- Four derivations from Class 11 physics, written out for this lab: the third equation of motion from v = u + at (47 symbols, 4 lines), the second equation of motion from the average velocity (41 symbols, 4 lines), work and kinetic energy (40 symbols, 5 lines), kinetic energy from momentum (32 symbols, 5 lines). A symbol is one letter, one digit, ½, the raised 2, one sign or one bracket.
- A chance-order set takes every symbol of one derivation, shuffles them, and cuts them into lines of the same lengths. So it has the same symbols and the same number of lines. This follows Chase and Simon's random positions (the same pieces on squares picked by chance). In one run no derivation is used twice.
- Marking is the lab's own. Each of the student's lines is lined up with a shown line (longest common subsequence), so a symbol missed in the middle does not spoil the rest of the line. Lines are matched in order, so a line that is left out does not spoil the lines after it. A line counts right symbols minus wrong symbols, never less than 0.
- Why wrong symbols cancel: in a simulation of 3,000 runs per derivation, filling every line with symbols in a random order got 8 to 12 symbols "right" out of 32 to 47 by alignment alone. With the cancel rule the same filling is counted as 1 to 3 symbols.
- The lines are shown and typed with the same symbol-by-symbol layout in both kinds of set, so a derivation and a chance-order set look the same on the screen except for the order.
- Tested 17 November 2026 in headless Chrome with a bot that plays through the real keys and buttons (a student who knows the derivations, and one who puts back only a few symbols), plus editing in the middle of a line, typing, stopping half way and the export, at laptop and phone width, with no console errors.

## The research behind it (opened 17 November 2026)

- **Sweller and Cooper (1985)**, *Cognition and Instruction* 2(1), 59–89. Full text read (scan). Experiment 1: 22 Year 9 students, 22 Year 11 students and 18 university students in Maths teacher education, in Sydney. Each line of algebra was on a screen for 5 seconds, then 30 seconds to write it. Four real equations and four random symbol strings in a set. The score was the longest continuous correct string. First test, Table 1: equations 7.9, 10.3, 10.9; random strings 4.4, 4.5, 4.4. Year 9 against the rest was significant for equations, and nothing between groups was significant for random strings. Year 11 and university did not differ. The paper models the task on de Groot (1966), not on Chase and Simon.
- **Geary, Hoard, Nugent and Rouder (2015)**, *Journal of Experimental Child Psychology* 140, 211–227. Author manuscript read up to the results. 171 US ninth graders, 5 seconds, 30 seconds to write, longest continuous correct string as a percentage. Valid equations 55 (19 symbols) and 44 (15 symbols); invalid 22 and 28. One grade only, so there is no expert and novice comparison in it.
- **Ranney (1987)**, *Memory & Cognition* 15(1), 29–41. Full text read. With about 110 ms on screen and a forced choice of one character, algebraic strings were no better than scrambled ones (74.0% against 73.7%, Experiment 1).
- **Egan and Schwartz (1979)**, *Memory & Cognition* 7(2), 149–158. Full text read. Experiment 2: six electronics technicians against six novices, 5 or 10 seconds, real circuit drawings and drawings with the symbols at random places. Technicians were better on real drawings and not on random ones. Group means are only in a figure, so the lab quotes none. The authors say they can't rule out guessing.
- **Chase and Simon (1973)** was read in full on 15 November 2026 for the Expert and Novice Lab. The numbers used here are the ones listed in the [Expert and Novice Lab README](../expert-novice-lab/README.md).
- **Not opened:** McKeithen, Reitman, Rueter and Hirtle (1981) on recall of real and scrambled programs, and Bernard (1983) on recall of equations after 1.5 seconds. The lab does not mention either.

## What to tell students about the limits

- The published experiments used single equations. Nobody we could find has done this with a derivation of several lines or with physics formulas. The Guide says this.
- On a derivation a student knows well, they partly work it out again. That is what the experiment is about, but the number is not a measurement of memory.
- Sweller and Cooper scored equations and random strings by different rules and never tested one against the other. Don't say "equations were so many times better" from that paper.
- The lab's count (every right symbol, minus the wrong ones) is not the papers' count (longest unbroken correct run). The table on the result sheet says to compare loosely.
- One run has two sets of each kind, and the four derivations are not equally long. The class's numbers together mean more than one student's.

## Activities to add next

- A Projector mode where the class sees one set of lines and each student puts it back on their own phone.
- A derivation the class has not met yet, done once before the lecture that teaches it and once a week after, so each student sees their own number change.
- A third kind of set where every line is a correct equation but the lines don't follow from each other.
- Reading the pauses between key presses, the way the chess experiment reads bursts.
- A class view that collects the exported files.
