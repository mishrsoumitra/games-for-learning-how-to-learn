/* Time Management Lab — game: Sleep and marks.
   Sleep loss and attention (Lim & Dinges 2010; Van Dongen et al. 2003) and sleep and grades (Okano et al. 2019; Creswell et al. 2023).
   A guess-first quiz, because nobody should lose sleep for a game. */
const GAME = {
  id: 'tm-sleep',
  title: 'Sleep and marks',
  kind: 'Guess first, then see',
  time: 'About 3 minutes',
  does: 'Many of us take time from sleep when the work is too much. Guess what researchers found when they measured students\' sleep and their marks, and then see the published figures.',
  card: 'Many of us take time from sleep when the work is too much. Guess what researchers found when they measured sleep and marks.',
  steps: ['You read what the researchers measured.', 'You make a guess.', 'After every guess you see what the study found.'],
  ITEMS: [
    { id: 'six', q: 'Adults slept only 6 hours a night for 14 nights. At the end, how bad was their attention?', body: '<p>They did a simple test many times a day: press a button as soon as a light comes on. The researchers counted how often they were too slow.</p>',
      options: ['About the same as people who slept 8 hours', 'A little worse, like after one late night', 'As bad as people who were kept awake for one to two full nights'], right: 2,
      say: '<p>Van Dongen and others (2003) studied 48 adults. Two weeks of 6 hours or less in bed gave lapses of attention equal to as much as two nights with no sleep at all.</p>' },
    { id: 'feel', q: 'How sleepy did those people say they felt after the 14 nights?', body: '<p>Every day they rated their own sleepiness.</p>',
      options: ['Very sleepy, and more so every day', 'Only a little sleepy. Their rating stopped going up after the first few days', 'Not sleepy at all'], right: 1,
      say: '<p>Their attention got worse every day, but their feeling of sleepiness went up only a little after the first days. The researchers wrote that the people were "largely unaware" of how much worse they had become.</p><p>So "I feel fine on six hours" tells you very little.</p>' },
    { id: 'which', q: 'One night with no sleep. Which of these two suffers more?', body: '<p>Lim and Dinges (2010) put together 70 studies of people who had lost a night of sleep.</p>',
      options: ['Staying attentive on a simple, boring task', 'Getting the right answer on reasoning problems'], right: 0,
      say: '<p>Simple attention suffered the most: a large effect (g = −0.78), mostly as lapses, which are moments where you don\'t respond at all. Accuracy in reasoning dropped very little (g = −0.13), and that drop could have been chance.</p><p>So after a night without sleep you can still think. You miss things, such as a line in the question or a minus sign.</p>' },
    { id: 'month', q: 'Which sleep was linked to the marks in a test?', body: '<p>Okano and others (2019) gave activity trackers to 88 students in one chemistry course for a whole semester.</p>',
      options: ['The sleep on the night just before the test', 'The sleep over the whole month before the test', 'Neither of them'], right: 1,
      say: '<p>The sleep on the night before a test had no clear link with the marks. The sleep over the month had one: how long the students slept, how well they slept, and how regular their sleep was.</p>' },
    { id: 'share', short: 'Share of the difference in marks that went with sleep', q: 'In that course, how much of the difference in marks between students went with their sleep?', body: '<p>Type a number from 0 to 100. 0 means sleep told you nothing about the marks. 100 means sleep told you everything.</p>', unit: 'out of 100', min: 0, max: 100, real: 25, close: 0.3, fmt: v => v + '%',
      say: '<p>The sleep measures together went with nearly 25% of the difference in marks. This is a link and not a proof. Students who sleep well may also be different in other ways.</p>' },
    { id: 'hour', q: 'First-year students in three universities wore sleep trackers. What went with one more hour of sleep each night?', body: '<p>Creswell and others (2023) looked at the marks at the end of the term, after they took into account each student\'s earlier marks.</p>',
      options: ['Lower marks, because they had one hour less to study', 'No difference in marks', 'Slightly higher marks'], right: 2,
      say: '<p>Each extra hour of sleep a night went with 0.07 more grade points at the end of the term, on a scale of 4. Students who slept less than 6 hours were the ones who did clearly worse. The time at which they slept did not matter in this study.</p>' }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'We will not ask you to lose sleep', body: '<p>This result can\'t be felt in a game, and it would be wrong to try. So we tell you what the researchers measured, and you guess what they found.</p>', btn: 'Show me the first question' });
    return quizPlay(g, this.ITEMS);
  },
  verdict(d) { return quizVerdict(this.ITEMS, d); },
  result(d) {
    return quizResult(this.ITEMS, d) + `<div class="block"><h3>What this means for your own week</h3><div class="reading">
      <p>When you take an hour from your sleep to study, you pay for it the next day with lapses of attention, and you don't feel that you are paying. In the long run the students who slept more got slightly better marks, not worse.</p>
      <p>One late night before a test matters less than how you slept during the month. So protect your usual sleep, and don't count on one good night at the end.</p></div></div>`;
  },
  guide: `
  <section><h2>What the game was about</h2>
    <p>Sleep is the first thing we cut when we are short of time. We asked you to guess what that costs.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Lim and Dinges (2010)</b> combined 70 studies with 147 tests of people kept awake for less than 48 hours. The biggest loss was in simple attention (g = −0.78). Accuracy in reasoning fell only a little (g = −0.13, which was not clearly different from zero).</li>
      <li><b>Van Dongen and others (2003)</b> kept 48 adults on 4, 6 or 8 hours in bed for 14 days, or on no sleep for 3 nights. Six hours or less for two weeks was as bad as up to two nights with no sleep. Ratings of sleepiness rose only a little.</li>
      <li><b>Okano and others (2019)</b> tracked 88 students. Longer, better and more regular sleep over the month went with higher marks. The night before a test did not.</li>
      <li><b>Creswell and others (2023)</b> tracked first-year students in five studies at three universities. Each extra hour of sleep a night went with 0.07 more grade points.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>That lost sleep harms attention is the result of a review of 70 studies, so it has been found many times. A later review of studies of short sleep (Lowe and others, 2017) also found a loss in attention.</span></div>
      <div class="status-row"><b>Challenged</b><span>The two studies of marks do not fully agree. Okano found that regular sleep mattered. Creswell found that the timing and the regularity of sleep did not predict marks. Both are links seen in students' lives, and not experiments.</span></div>
      <div class="status-row"><b>Left out</b><span>You may have read that students who stay up all night rate their own work higher. That comes from one study of 44 students (Pilcher and Walters, 1997) and we found no repeat of it, so it is not in the game.</span></div>
      <div class="status-row"><b>Our verdict</b><span>Sleep loss harms attention: it holds. People don't notice their own decline: it holds for weeks of short sleep. Sleep goes with better marks: it holds as a link.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Lim, J., and Dinges, D. F. (2010). A meta-analysis of the impact of short-term sleep deprivation on cognitive variables. <em>Psychological Bulletin, 136</em>, 375–389. Read in full.</li>
      <li>Van Dongen, H. P. A., and others (2003). The cumulative cost of additional wakefulness. <em>Sleep, 26</em>, 117–126. Abstract only.</li>
      <li>Okano, K., and others (2019). Sleep quality, duration, and consistency are associated with better academic performance in college students. <em>npj Science of Learning, 4</em>, 16. Read in full.</li>
      <li>Creswell, J. D., and others (2023). Nightly sleep duration predicts grade point average in the first year of college. <em>PNAS, 120</em>. Abstract only.</li>
      <li>Lowe, Safati and Hall (2017): seen only in a summary, so no number from it is shown.</li>
    </ul></section>`
};
