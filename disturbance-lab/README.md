# Disturbance Lab

**Play it:** https://learning-how-to-learn-labs.vercel.app/disturbance-lab.html  
**File:** [`disturbance-lab.html`](disturbance-lab.html), one file that works offline  
**Lecture:** Lecture 5 · slide 7, Remember Seven Digits While I Ruin It

One file, `disturbance-lab.html`, for the class activity on Lecture 5, slide 7: *Remember Seven Digits While I Ruin It*. Slide 6 explains the effect (why a dripping tap is worse than a fan), slide 7 runs it, and slide 8's rule for the focus block at home ("if something nearby keeps making irregular noise, move, or drown it in something steady") follows from the result. The page does the whole thing on a phone or a laptop, or drives the projector while the class writes on paper.

## The idea behind it

When we hold seven digits in our head, we keep them in order by saying them silently to ourselves, again and again. Sound that *changes*, such as speech, a voice reading numbers, or a song with words, gets into that inner voice and breaks the order. This is called the irrelevant sound effect (a fancy word for: sound you are trying to ignore still costs you). Salamé and Baddeley (1987, 1989) found that speech in a language the students didn't even know disrupted recall of digits, while steady noise at the same loudness did nothing. Between about 60 and 95 dB, loudness doesn't change the effect. What matters is whether the sound changes from moment to moment (Jones and Macken, 1993). Trying harder to ignore it doesn't help.

The fourth round, saying "the, the, the" out loud, works the other way. If your own voice is busy, you can't rehearse silently at all, so span falls (articulatory suppression, Murray, 1968).

This is why slide 8 tells students to study where nothing nearby keeps making irregular noise, and if they can't, to cover it with something steady. A fan is fine. A conversation, the TV in the common room, or music with lyrics is not, even if it feels like it isn't bothering you. People are poor judges of how much it costs them (Ellermeier and Zimmer, 1997).

## What the student does

Four rounds, about five minutes alone, twelve in class. The task never changes: seven digits appear one at a time at one per second (or all at once for five seconds, the slide's version), vanish, and the student types them back in order on a keypad. After every list an overlay shows the board over what was typed, cell by cell, coloured by what went wrong (in place, right digit in the wrong place, not on the board, not on the board but said by the voice just before, left blank). Between rounds a card says what is about to change and nothing else does.

1. **Silence.** Nothing plays. The baseline. The other rounds are compared with it.
2. **Loud steady noise.** White noise (Web Audio, a looped two-second buffer) from the countdown until Enter, at a level set on a slider, with a *Hear the noise* button to check it first. The setup says: as loud as a busy road, not painful.
3. **A quiet voice reading numbers.** The device's own speech (Web Speech API, preferring an Indian-English voice, then British, then any English) reads random single digits, no immediate repeats, about one a second, from the countdown until Enter. Every spoken digit is logged with a timestamp, and so is every keystroke. A device with no speech voice falls back to tones that change pitch, and the result sheet says so.
4. **Keep talking (the slide's bonus round).** The student keeps saying "the, the, the" out loud at about two a second, paced by a pulse, from the countdown until Enter. This is articulatory suppression, in the form the research uses. The times table of 3, 5 or 7 is offered as the class version from the slide.

Settings: 7 or 10 digits; 1, 2 or 3 lists per round (1 is what the class does and is a coin toss; 2 is the default; 3 is the fair test); one at a time or all at once (Projector mode switches to all at once by itself); alone or **Projector** mode, in which the screen shows the digits, plays the sound, gives twenty seconds to write, reveals the answer for self-scoring, and ends with an answer key for all rounds without recording anything; and which rounds to run. Every list is a fresh random list of distinct digits with no runs of three, which is how the research draws them.

## What the student gets back

A result sheet per solo run. The headline is the **cost of the voice**: digits in place in silence minus digits in place with the voice, per list. The verdict says which pattern appeared: *The voice cost you digits. The noise did not.*, *Both the noise and the voice cost you digits*, *The noise cost you digits. The voice did not.*, or *No clear cost this time*, each with a reading that says what it usually means and when to run again with three lists. A cost counts as real when it is at least one digit with one or two lists per round, or half a digit with three. Measurements: digits in place per round (with perfect lists), the cost of each sound against silence, digits typed that were not on the board (voice round against the quiet rounds), digits typed that the voice had said in the two seconds before the keystroke, and the share of errors in the disturbed rounds that were the right digit in the wrong place. Then round-by-round bars and every list with the board over the answer. The **score out of 100** is plain: the percentage of digits in the right place across every list of the run. Runs stopped early after at least two lists are scored as provisional (half weight) or premature (quarter weight). History, trend line, CSV and JSON export, and a copyable summary, all in local storage.

## Using it in Lecture 5

Open the page on the projector, choose *Projector*, one list per round, all four rounds, and play the noise and the voice once through the room's speakers before starting. Run it straight through. The *Reveal* button (or Enter) scores each round by a show of hands. Ask three questions after the reveal in Round 3: who got all seven in silence, who got all seven with the voice, and who has a digit on their page that was never on the board. Expect the third question to get a few hands. The research does not predict copied digits; it predicts the order falling apart. Then set the solo run with three lists per round as that night's homework and ask students to bring back one number: digits lost to the voice.

## How it is built

- One file, no network. The font (Mona Sans) is embedded as base64; the same grauity colours, result-sheet layout, confidence tiers and export as the other two labs.
- Each list is an async flow (intro, countdown, present, respond, feedback) whose waits and inputs can be aborted, so Stop, Esc, leaving full screen or navigating away unwinds cleanly, stops the sound and the voice, and saves a partial run when there is enough to score.
- The noise is a Web Audio buffer source with a gain ramp. The voice is `speechSynthesis`, with a silent unlock utterance spoken inside the start tap so phones allow the later ones. The pulse for Round 4 is visual only, so that round adds no sound of its own.
- The digit row sizes itself to the panel with container query units, so seven or ten digits fit a phone, a laptop and a projector.
- Light and dark themes, phone layout, keyboard and screen-reader labels.

## The research behind it (checked 13 September 2026)

The full audit (every citation with how it was opened, a claim-by-claim table, and a design audit per instrument) is in [`research-audit-2026-09-13.md`](research-audit-2026-09-13.md). Read it before changing any number in the game.

Each line says what the paper found and how it was checked. "Full text" means the paper itself was read; "abstract" means only the abstract could be opened.

- **Noise versus speech.** Salamé and Baddeley (1987), *Ergonomics* 30, 1185–1194 (abstract). Three experiments, nine visually presented digits, serial recall. Speech in an unfamiliar language disrupted recall at both 75 and 95 dB(A); noise at the same levels had no effect in the first two experiments; the third tested overt rehearsal under 95 dB(A) noise. Round 2 against Round 3.
- **Size of the effect.** Salamé and Baddeley (1989), *QJEP* 41A, 107–122 (full text). Nine digits at one per 750 ms. Errors: silence 36.6%, instrumental music 41.4%, vocal music 50.8%; in a third experiment, speech disrupted more than instrumental music, and pink noise shaped like the loudness of speech did nothing. Beaman (2004), *JEP: LMC* 30, 1106–1118, gives the usual estimate of 30 to 50% more errors. On seven digits that is about half a digit to one digit per list. The earlier version of this page said "one to three of seven", which is about double the research figure.
- **Loudness.** Ellermeier and Hellbrück (1998), *JEP: HPP* 24, 1406–1414 (abstract). The same disruption from speech and music at 60 and at 75 dB(A); adding pink noise over the speech improved recall linearly with the speech-to-noise ratio, which is slide 8's "drown it in something steady". Schlittmeier and others (2008), *Ergonomics* 51, 719–736 (abstract): at 35 dB(A), speech too faint to understand no longer disrupts. So "loudness does not matter" holds between about 60 and 95 dB(A).
- **Changing state.** Jones, Madden and Miles (1992), *QJEP* 44A, 645–669, and Jones and Macken (1993), *JEP: LMC* 19, 369–381 (abstracts). A single repeated word or tone does not disrupt; words or tones that change do. LeCompte, Neely and Wilson (1997), *JEP: LMC* 23, 472–483: tones disrupt less than speech. Colle and Welsh (1976), *JVLVB* 15, 17–31, first showed the effect with speech in a language the students did not know (about a 12% drop on eight consonants); Salamé and Baddeley (1982), *JVLVB* 21, 150–164, with words read over a visual digit list.
- **It hits order.** Beaman and Jones (1997), *JEP: LMC* 23, 459–471: tasks that need serial order are hit hardest; Salamé and Baddeley (1990), *Bulletin of the Psychonomic Society* 28, 540–542: free recall of sixteen words was unaffected; Beaman and Jones (1998), *QJEP* 51A, 615–636: free recall of long lists is affected too. Hughes and Jones (2005), *JEP: HPP* 31, 316–327: a stream of the same digits in a different order disrupts more than other words, which is why the voice reads digits here.
- **Copied digits.** No paper that could be opened reports how often a spoken digit is written down. The page tests the slide's prediction with a narrow window (the voice said the digit in the two seconds before the keystroke) and compares digits-not-on-the-board across rounds, and the reading says the match can be chance.
- **Keep talking (articulatory suppression).** Murray (1968), *JEP* 78, 679–684, introduced the method (repeat "the"). Baddeley, Thomson and Buchanan (1975), *JVLVB* 14, 575–589 (full text): counting one to eight at about three a second, from before the list until recall; suppression has a large effect on visual lists and little on spoken ones. Chincotta and Underwood (1997), *European Journal of Cognitive Psychology* 9, 89–96 (full text): digits on a screen, "la-la" at two a second; span fell from 7.31 to 5.78 across six languages. The earlier version cited Baddeley, Lewis and Vallar (1984), *QJEP* 36A, which is about spoken lists and has no digit-span figure; that citation was wrong.
- **Individual differences and self-knowledge.** Ellermeier and Zimmer (1997), *JASA* 102, 2191–2199 (abstract): 72 people; effects were normally distributed from slight facilitation to severe disruption; retest correlation 0.45 after four weeks; people were poor judges of their own impairment. Röer and others (2017), *Journal of Cognition* 1, 2 (full text): telling people what to expect changed how disturbed they felt, not how disturbed they were.
- **Habituation.** Bell, Röer, Dentale and Buchner (2012), *JEP: LMC* 38, 1542–1557, and Röer, Bell and Buchner (2014), *Memory and Cognition* 42, 609–621 (abstracts): people do get used to one recording played again and again; new speech keeps disturbing. The earlier version said habituation was weak and cited Banbury and others (2001), *Human Factors* 43, 12–29, whose abstract carries no such claim.
- **Standard procedure.** Leist, Lachmann and Klatte (2023), *Memory and Cognition* (full text): five to nine items, one at a time, at one to two per second; steady-state sounds have little or no effect. Röer and others (2017): eight digits at one per second, sound at 65 dB(A). No study shows the whole list at once for five seconds, which is why one at a time is now the default.
- **Music.** Salamé and Baddeley (1989): vocal music disrupts a lot, instrumental music less, speech more than instrumental. Vocal music and speech were not compared in the same experiment.
- **The mechanism.** Hughes (2014), *PsyCh Journal* 3, 30–41: two kinds of distraction, interference from changing sound (which cannot be switched off by trying harder) and capture by a sudden deviant sound.

## Activities to add next

1. **The slide's bonus round, timed.** Everyone counts aloud in sevens while a recording counts in threes; the page keeps the beat, then plays the recording, and measures how many beats the count survives.
2. **A voice you cannot understand.** A second Round 3 with a Hindi, Tamil or German voice from the same speech engine, to show the effect does not need meaning (Colle and Welsh's result). This is also the clean test of "only change matters", since the digit voice was chosen to be as disruptive as possible.
3. **Words versus no words.** A round with a short vocal loop and one with the same loop instrumental, for the "music helps me study" argument.
4. **A spatial control.** A Corsi-style pattern (tap squares in order) under the same voice, to show the effect is on verbal order and spares spatial work.
5. **The masking round.** Voice and white noise together, at a level the student sets until the voice is covered, to demonstrate slide 8's rule directly (Ellermeier and Hellbrück, experiment 2).
6. **Class bars.** A projector-mode page where the teacher types the hands-up counts after each round and the class's four bars are drawn on the spot.

## What to tell students about the limits

One list per round is a coin toss and the result sheet says so. The noise round can look costly by chance, or because the first list under it was startling; the research result is no cost at any loudness tested. A digit from the voice on the page is a hint, not proof: the voice says a digit every second. Round 4 only measures anything if the student keeps talking. The effect differs a lot from person to person, and a few people show none. None of this is a diagnosis.
