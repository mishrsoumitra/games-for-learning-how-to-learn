/* Reading and Notes Lab — game: Ten numbers about studying.
   A guess-first quiz on results that need days or years, so one person cannot feel them in five minutes.
   Every published figure here was seen in the full text of the paper, except the one marked "abstract" in the Guide. */
const ITEMS = [
  { id: 'reread', short: 'Students who listed reading again', unit: '%', min: 0, max: 100, real: 84, slack: 6, scale: 100,
    q: 'How many students in every 100 wrote "I read my notes or the textbook again"?',
    body: '<p>177 students at a university in the United States were asked one open question: "What do you do when you study for an exam?" Each student wrote a list.</p>',
    say: '<p>84 in every 100 wrote it, and 55 in every 100 put it at the top of their list. Reading again is by far the most common way to study (Karpicke, Butler and Roediger, 2009).</p>' },
  { id: 'selftest', short: 'Students who listed testing themselves', unit: '%', min: 0, max: 100, real: 11, slack: 5, scale: 100,
    q: 'In the same lists, how many students in every 100 wrote that they test themselves, or try to recall the material with the book closed?',
    say: '<p>11 in every 100 wrote it, and 1 in every 100 put it first. When students are asked directly "do you quiz yourself?", many more say yes. So the low number says this: testing yourself is not what comes to mind when a student thinks of studying.</p>' },
  { id: 'week', short: 'Recall after a week: read once, recalled once', unit: '%', min: 0, max: 100, real: 56, slack: 6, scale: 100,
    q: 'One group read the passage twice. After a week they remembered 42% of its ideas. The other group read it once and then wrote down what they remembered. What did this group remember after a week?',
    body: '<p>120 students read a short passage about sea otters or about the Sun.</p>',
    say: '<p>The group that recalled once remembered 56%, against 42% for the group that read twice. After two days it was 68% against 54% (Roediger and Karpicke, 2006).</p>' },
  { id: 'five', short: 'Recall after 5 minutes: read once, recalled once', unit: '%', min: 0, max: 100, real: 75, slack: 6, scale: 100,
    q: 'In the same study, some students were tested after only 5 minutes. The group that read twice remembered 81%. What did the group that read once and recalled once remember?',
    say: '<p>75%. After 5 minutes, reading twice was better. This is why reading again feels so good on the night before the exam: it does work for the next few minutes. A week later it is the other way round.</p>' },
  { id: 'fourteen', short: 'Recall after a week: read about 14 times', unit: '%', min: 0, max: 100, real: 40, slack: 6, scale: 100,
    q: 'One group read the passage once and then recalled it three times. After a week they remembered 61%. The other group read it in four study periods, about 14 times in all. What did this group remember after a week?',
    body: '<p>A second experiment, with 180 students.</p>',
    say: '<p>40%. The students who read it about 14 times were also the most sure of themselves. They rated their future memory 4.8 out of 7. The students who recalled three times rated it 4.0, and they remembered more.</p>' },
  { id: 'mixed', short: 'Maths test: mixed practice', unit: '%', min: 0, max: 100, real: 61, slack: 6, scale: 100,
    q: 'Classes that did all the problems of one kind together scored 38% on a test one month later, which they were not told about. What did the classes with mixed practice score?',
    body: '<p>54 Class 7 maths classes practised for four months. Half the classes got worksheets where each kind of problem came in one block. The other half got the same problems mixed up, so that the student had to decide each time which method to use.</p>',
    say: '<p>61%, against 38% (Rohrer and others, 2020). In an exam nobody tells you which chapter a problem is from. Mixed practice makes you practise that choice.</p>' },
  { id: 'belief', short: 'Students who said "one at a time" was as good or better', unit: '%', min: 0, max: 100, real: 78, slack: 8, scale: 100,
    q: 'After the test they were asked which way had helped them more. How many in every 100 said that one artist at a time was as good or better?',
    body: '<p>120 students learned the styles of 12 painters. For some painters they saw six paintings in a row. For the others, the paintings were mixed with other painters. On new paintings, 78 students in every 100 did better for the painters they had seen mixed.</p>',
    say: '<p>Also 78 in every 100 (Kornell and Bjork, 2008). Most students learned more from the mixed order and believed the opposite. You can\'t trust the feeling of "this is going well" to tell you which way of studying works.</p>' },
  { id: 'bahrick', short: 'Recall over 5 years: 13 sessions, 56 days apart', unit: '%', min: 0, max: 100, real: 57, slack: 7, scale: 100,
    q: 'Words studied in 26 sessions, 14 days apart, were remembered 56% of the time over the next five years. How much was remembered of words studied in only 13 sessions, 56 days apart?',
    body: '<p>Four people from one family learned 300 foreign words over several years and tested themselves for five years after that.</p>',
    say: '<p>57%. Half the sessions gave the same memory, because the gaps were longer (Bahrick and others, 1993). It is only four people, so take it as a case study. But it lasted nine years, and hundreds of shorter experiments point the same way.</p>' },
  { id: 'eight', short: 'Recall after 8 years: sessions 30 days apart', unit: '%', min: 0, max: 100, real: 15, slack: 5, scale: 100,
    q: 'Eight years later, people who had done all their sessions on the same day recalled 6% of the words. How much did the people recall who had done their sessions 30 days apart?',
    body: '<p>35 people had learned 50 Spanish words as students, in several sessions.</p>',
    say: '<p>15%, which is two and a half times as much (Bahrick and Phelps, 1987). Both numbers are low, because eight years is a long time. The gap between sessions still made the difference.</p>' },
  { id: 'notes', short: 'Details in the notes, out of 76', unit: 'details', min: 0, max: 76, real: 25, slack: 5, scale: 76,
    q: 'A 12-minute lecture had 76 details. How many of the 76 were in the notes of an average student, who had no phone and nothing else to do?',
    body: '<p>19 students watched the lecture on video and took notes as they normally do.</p>',
    say: '<p>25 of 76, which is about one third (Kuznekoff and Titsworth, 2013). Other studies find the same pattern: students write down most of the main ideas and lose most of the small details. Your notes are less complete than you think, so compare them with a friend\'s or with the book on the same day.</p>' }
];
const GAME = {
  id: 'rn-what-students-do',
  title: 'Ten numbers about studying',
  kind: 'Ten guesses',
  time: 'About 5 minutes',
  does: 'Some results about studying take a week, a month or eight years to show. You can\'t feel them in a five-minute game. So here you guess what each study found, and then you see the real number.',
  card: 'Ten studies about how students study, some of them years long. Guess what each one found, and then see the real number.',
  steps: [
    'You read what the researchers did.',
    'You type your guess for what they found.',
    'You see the published number, and what it means for how you study.'
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Guess first, then look', body: '<p>Make a real guess each time. You remember a number much better when you have guessed first and been surprised.</p><p>Nobody marks this. A guess that is far off is useful, because it shows you what you believed.</p>', btn: 'First question' });
    return quizPlay(g, ITEMS);
  },
  verdict(d) { return quizVerdict(ITEMS, d); },
  result(d) {
    const far = d.answers.filter(a => !a.close).map(a => ITEMS.find(x => x.id === a.item)).filter(Boolean);
    return quizResult(ITEMS, d) + `<div class="block"><div class="reading">
      <p>${far.length ? `Your guess was far from the published number on ${far.length} of 10 questions. Read those again in the Guide. They are the ones where what you believe about studying is different from what was measured.` : 'All ten of your guesses were close. You already have a good picture of what works.'}</p>
      <p><strong>What this means for your studying.</strong> Three things come out of these ten numbers.</p>
      <p>1. Close the book and write down what you remember. Then open it and check. It feels worse than reading again, and a week later you know more.</p>
      <p>2. Come back to the same material after some days. Three short sessions in three weeks keep more than one long session.</p>
      <p>3. When you practise problems, mix the chapters, so that you have to decide which method each problem needs.</p>
      <p>You can try the first two on your own memory in the Study Lab: "Reread or recall" and "Cram or space".</p>
    </div></div>`;
  },
  guide: `
  <section><h2>What the game was about</h2>
    <p>The strongest results about studying are also the slowest to show. Reading again wins after five minutes and loses after a week. The gain from spreading your sessions shows after months. So we did not try to make you feel these in a short game. We asked you to guess the published numbers.</p></section>
  <section><h2>The ten numbers and the studies behind them</h2>
    <div>${ITEMS.map(it => `<div class="status-row"><b>${it.real} ${it.unit === '%' ? '%' : 'of 76'}</b><span><b>${it.q}</b>${it.say}</span></div>`).join('')}</div></section>
  <section><h2>Were these checked again, and were they challenged?</h2>
    <div>
      <div class="status-row"><b>Recall against reading again</b><span>It held up. A summary of 222 studies in real classrooms found a gain of about half the usual spread between students (g = 0.499). In middle schools the gain was still there in the exams at the end of the year. One thing is still argued about: with very complex material, such as worked solutions, the gain is small.</span></div>
      <div class="status-row"><b>Spreading the sessions</b><span>It held up, in hundreds of experiments and in the two studies of five and eight years above. One popular add-on did not hold up: gaps that grow each time (1 day, 3 days, 7 days) are no better than equal gaps. A summary of 54 comparisons found a difference of 0.034, which is nothing.</span></div>
      <div class="status-row"><b>Mixing kinds of problem</b><span>It held up for maths and for telling look-alike things apart. It is not a rule for everything. For lists of words, a summary of the studies found that doing one kind at a time was better (g = −0.39).</span></div>
      <div class="status-row"><b>What students do</b><span>It held up in several surveys. Students mostly read again, and mostly close to the exam.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Karpicke, J. D., Butler, A. C., and Roediger, H. L. (2009). Metacognitive strategies in student learning. <em>Memory, 17</em>, 471–479. Read in full. The figures are from its Table 1.</li>
      <li>Roediger, H. L., and Karpicke, J. D. (2006). Test-enhanced learning. <em>Psychological Science, 17</em>, 249–255. Read in full.</li>
      <li>Rohrer, D., Dedrick, R. F., Hartwig, M. K., and Cheung, C.-N. (2020). A randomized controlled trial of interleaved mathematics practice. <em>Journal of Educational Psychology, 112</em>, 40–52. Abstract only.</li>
      <li>Kornell, N., and Bjork, R. A. (2008). Learning concepts and categories. <em>Psychological Science, 19</em>, 585–592. Read in full.</li>
      <li>Bahrick, H. P., Bahrick, L. E., Bahrick, A. S., and Bahrick, P. E. (1993). Maintenance of foreign language vocabulary and the spacing effect. <em>Psychological Science, 4</em>, 316–321. Read in full.</li>
      <li>Bahrick, H. P., and Phelps, E. (1987). Retention of Spanish vocabulary over 8 years. <em>Journal of Experimental Psychology: Learning, Memory, and Cognition, 13</em>, 344–349. Read in full.</li>
      <li>Kuznekoff, J. H., and Titsworth, S. (2013). The impact of mobile phone usage on student learning. <em>Communication Education, 62</em>, 233–252. Read in full.</li>
      <li>For the checks: Yang and others (2021), <em>Psychological Bulletin</em>; Latimier, Peyre and Ramus (2021), <em>Educational Psychology Review</em>; Brunmair and Richter (2019), <em>Psychological Bulletin</em>. Abstracts only.</li>
      <li>The wording of the ten questions is the lab's own. A guess counts as close when it is within a quarter of the published number, plus a few points.</li>
    </ul></section>`
};
