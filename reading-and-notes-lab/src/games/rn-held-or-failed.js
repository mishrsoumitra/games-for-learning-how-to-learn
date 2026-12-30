/* Reading and Notes Lab — game: Which advice held up?
   Sixteen well-known pieces of advice about reading, notes and studying. For each, the student says what happened when it was tested. */
const GAME = {
  id: 'rn-held-or-failed',
  title: 'Which advice held up?',
  kind: 'Sixteen claims to judge',
  time: 'About 6 minutes',
  does: 'You have been given a lot of advice about how to read, how to take notes and how to study. Some of it was tested many times and came out the same. Some of it was tested and failed. Some of it was never tested at all. Read sixteen claims and say what you think happened to each one.',
  card: 'Sixteen well-known pieces of advice about reading, notes and studying. Say which ones held up when researchers tested them, and which ones did not.',
  steps: [
    'You read one claim. Each one comes from a published study, a popular book or a video.',
    'You choose: it held up, it held up only in part, or it did not hold up.',
    'After each answer you see what the studies found.'
  ],
  V: { held: 'It held up', part: 'It held up only in part', failed: 'It did not hold up' },
  CLAIMS: [
    { id: 'longhand', claim: 'Students who take notes by hand understand a lecture better than students who type their notes.', v: 'failed',
      why: 'Mueller and Oppenheimer reported this in 2014. In 2021 another group did the study again with 142 students and the plan written down in advance. On the questions about understanding, the typists scored 74% and the hand writers 70%. What did hold: typists write more words (231 against 136) and copy more of the speaker\'s exact words. Later summaries of all the studies disagree with each other about whether writing by hand has a small advantage.' },
    { id: 'styles', claim: 'You learn best when the teaching matches your learning style, for example pictures for a "visual learner".', v: 'failed',
      why: 'A review in 2008 looked for studies that tested this properly: sort students by style, teach each style both ways, and check that each style does best with its own way. Almost no study had done this, and several that did found the opposite. People do have preferences. Teaching to the preference has not been shown to help.' },
    { id: 'speed', claim: 'With training or an app you can read two or three times faster and still understand as much.', v: 'failed',
      why: 'Five reading researchers reviewed the evidence in 2016. When speed goes up from about 250 words a minute to 500 or 750, understanding goes down. Apps that show one word at a time take away your chance to look back, and three separate groups found that readers understand less with them. Adults read non-fiction at about 238 words a minute on average. The way to read faster is to know more words and more about the subject.' },
    { id: 'font', claim: 'Text in a font that is hard to read is remembered better, because you have to work harder.', v: 'failed',
      why: 'A summary of 25 papers with 3,135 people found an effect on recall of −0.01, which is nothing. Three close repeats of the first study found nothing. The special font Sans Forgetica was tested by four separate groups, and none found that it helps students. What a hard font does do: it makes you slower, and it makes you feel that you learned less.' },
    { id: 'pyramid', claim: 'We remember 10% of what we read, 20% of what we hear, and 90% of what we teach to others.', v: 'failed',
      why: 'These numbers are in thousands of slides, often as a pyramid. Two researchers traced them back. Versions of the list have been passed around for more than 160 years, and they did not come from any experiment. Explaining something to another person does help you learn it. But nobody measured 10% or 90%.' },
    { id: 'order', claim: 'A research paper is understood better when you read it in the experts\' order: the abstract, then the figures, then the conclusion, then the rest.', v: 'failed',
      why: 'This was never tested. We searched for an experiment that compared reading orders and found none. The "three passes" method is a two-page essay of advice. When 88 researchers at one university were asked, only 28 advised any fixed order, and only 6 said to start with the figures. It is still reasonable to look at the abstract and the figures first. Just know that it is a habit and not a finding.' },
    { id: 'brain', claim: 'A picture of a brain scan next to a science article makes readers find the article more convincing.', v: 'failed',
      why: 'McCabe and Castel reported this in 2008, and it became famous. Then ten repeats with 1,971 people found an effect of 0.07, against 0.26 in the first study. Two other groups also found almost nothing. One smaller thing did hold up: adding unnecessary brain words to an explanation makes it slightly more convincing to beginners.' },
    { id: 'cornell', claim: 'The Cornell layout for notes (a narrow column for cues, a wide column for notes, a summary at the bottom) gives better marks than other ways of taking notes.', v: 'failed',
      why: 'The layout comes from a study-skills book of the 1950s and 1960s, not from an experiment. In the three comparisons with another way of taking notes that we could read in full, the test scores were the same. For example, 76.8% against 75.3% in two school classes. Cornell classes do beat classes that take no notes at all. The last step of the method is the part with strong evidence: cover your notes and recite from the cues.' },
    { id: 'recall', claim: 'After you read a passage, writing down what you remember keeps more of it for next week than reading it a second time.', v: 'held',
      why: 'In Roediger and Karpicke (2006), students who read once and recalled once remembered 56% after a week. Students who read twice remembered 42%. A summary of 222 classroom studies found the same direction. But five minutes after studying, reading twice was better (81% against 75%). That is why reading again feels right.' },
    { id: 'spacing', claim: 'The same number of study sessions keeps more in memory for years when the sessions are spread far apart.', v: 'held',
      why: 'Eight years after learning Spanish words, people whose sessions were 30 days apart recalled 15%. People who did the sessions on one day recalled 6%. In a nine-year study, 13 sessions 56 days apart did as well as 26 sessions 14 days apart. Hundreds of shorter experiments agree.' },
    { id: 'review', claim: 'Notes help you much more when you read them again later than when you only write them and never look at them.', v: 'held',
      why: 'A summary of 57 studies found that taking notes with no review gives a small gain (0.22, and 0.14 for college students). A summary of 33 studies found that taking notes and reviewing them gives a large gain (0.75). In one study, students who missed the lecture and studied borrowed notes did better on some questions than students who came, took notes and never looked at them.' },
    { id: 'paper', claim: 'People understand the same text slightly better on paper than on a screen.', v: 'held',
      why: 'Four summaries by different teams agree. The largest covers 54 studies with 171,055 people. The gap is small, about one fifth of the usual spread between readers, and about one tenth for tablets. It is there for textbooks and articles, and not for stories. It seems to grow when time is short.' },
    { id: 'lyrics', claim: 'Music with words, or people talking near you, lowers how much you understand of what you read.', v: 'held',
      why: 'A summary of 65 studies found a small harm that shows up reliably. Speech you can understand and songs with words are the worst. Music without words does less harm. The harm is small, so one person may not notice it on one evening.' },
    { id: 'highlight', claim: 'Highlighting the important lines of a textbook helps you learn it.', v: 'part',
      why: 'A summary of 36 papers found that college students who highlight remember a little more of the text (0.39). For understanding, the effect was small and could have been chance. For school students it was not reliable either. Highlighting that the teacher or the book has already done works better than your own.' },
    { id: 'guess', claim: 'Trying to answer some questions before you read a chapter helps you remember the whole chapter.', v: 'part',
      why: 'A summary of 97 comparisons found that you remember the answers to the questions you tried much better (0.54), also when your guesses were wrong. But for the rest of a text the gain was 0.04, which is nothing. So guess first, and use questions that cover what matters. You can try this in the game "Three questions before you read".' },
    { id: 'mix', claim: 'Mixing different kinds of items while you practise is always better than doing one kind at a time.', v: 'part',
      why: 'It is better for maths problems, where you must choose the method: 61% against 38% one month later, in 54 classes. It is better for telling look-alike things apart, such as painters\' styles. But across the studies of word lists, one kind at a time was better. Mix when the hard part is to tell the kinds apart.' }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'What happened when the advice was tested?', body: '<p>Advice is trusted in science when other researchers test it again and find the same thing. Some famous advice passed. Some failed. Some was never tested, and people repeat it anyway.</p><p>Read each claim and say what you think happened.</p>', btn: 'Show me the first claim' });
    const order = shuffle(this.CLAIMS), out = [];
    const opts = [{ label: this.V.held, sub: 'Other researchers found it again', value: 'held' }, { label: this.V.part, sub: 'A smaller or narrower version is true', value: 'part' }, { label: this.V.failed, sub: 'Later studies did not find it, or it was never tested', value: 'failed' }];
    for (let i = 0; i < order.length; i++) {
      const c = order[i]; g.progress(i / order.length); g.status(`Claim ${i + 1} of ${order.length}`);
      g.expectIndex = ['held', 'part', 'failed'].indexOf(c.v);
      const r = await g.choose({ eyebrow: `Claim ${i + 1} of ${order.length}`, title: '"' + c.claim + '"', options: opts });
      const ok = r.value === c.v;
      await g.say({ eyebrow: ok ? 'You were right' : 'You said: ' + this.V[r.value].toLowerCase(), title: this.V[c.v] + '.', body: `<p>${c.why}</p>`, btn: i < order.length - 1 ? 'Next claim' : 'See my result sheet' });
      out.push({ claim: c.id, said: r.value, right: ok });
    }
    g.expectIndex = null;
    return { answers: out };
  },
  verdict(d) {
    const n = d.answers.filter(a => a.right).length, failed = this.CLAIMS.filter(c => c.v === 'failed').length;
    const trusted = d.answers.filter(a => { const c = this.CLAIMS.find(x => x.id === a.claim); return c && c.v === 'failed' && a.said === 'held'; }).length;
    return { showed: null, tag: 'Your judgement next to the studies', line: `You judged ${n} of ${d.answers.length} claims correctly. You trusted ${trusted} of the ${failed} claims that did not hold up.` };
  },
  result(d) {
    const pill = v => `<span class="pill ${v === 'held' ? 'good' : v === 'part' ? 'neutral' : 'bad'}">${this.V[v]}</span>`;
    const rows = this.CLAIMS.map(c => { const a = d.answers.find(x => x.claim === c.id); if (!a) return ''; return `<tr><td>${c.claim}</td><td>${this.V[a.said]}</td><td>${pill(c.v)}</td><td>${a.right ? 'Right' : 'Not right'}</td></tr>`; }).join('');
    const doubted = d.answers.filter(a => { const c = this.CLAIMS.find(x => x.id === a.claim); return c && c.v === 'held' && a.said === 'failed'; }).length;
    return `<div class="block"><h3>Every claim, your answer, and what the studies found</h3><div class="table-wrap"><table><tr><th>The claim</th><th>You said</th><th>The studies</th><th></th></tr>${rows}</table></div>
      <div class="reading"><p>${doubted ? `You said "it did not hold up" for ${doubted} of the 5 claims that did hold up. Look at those rows again. They are the methods you can rely on.` : 'You did not reject any of the five claims that held up.'}</p>
      <p><strong>What this means for you.</strong> Advice about studying can be in a famous book, on a poster in a classroom and in a thousand videos, and still be wrong or untested. Before you change how you study because of a claim, ask two questions. "Did anyone test this?" And "did someone else test it again and find the same thing?"</p>
      <p>The Guide tab has the study behind every answer.</p></div></div>`;
  },
  guide: ''
};
GAME.guide = `
  <section><h2>What the game was about</h2>
    <p>For this lab we went through the research on reading, note-taking and studying and sorted the well-known advice into three piles: what was found again when it was tested again, what held up only in a smaller or narrower form, and what failed or was never tested. This game takes sixteen claims from the three piles.</p></section>
  <section><h2>The sixteen claims and the studies behind each answer</h2>
    <div>${GAME.CLAIMS.map(c => `<div class="status-row"><b>${GAME.V[c.v]}</b><span><b>"${c.claim}"</b><br>${c.why}</span></div>`).join('')}</div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Notes by hand: Mueller and Oppenheimer (2014), <em>Psychological Science, 25</em>, 1159–1168, read in full with its 2018 correction. Urry and others (2021), <em>Psychological Science, 32</em>, 326–339, read in full as the authors' preprint. Morehead, Dunlosky and Rawson (2019), <em>Educational Psychology Review</em>, abstract only.</li>
      <li>Learning styles: Pashler, McDaniel, Rohrer and Bjork (2008), <em>Psychological Science in the Public Interest, 9</em>, 105–119. Abstract only.</li>
      <li>Speed reading: Rayner, Schotter, Masson, Potter and Treiman (2016), <em>Psychological Science in the Public Interest, 17</em>, 4–34, abstract and the journal's own summary. Schotter, Tran and Rayner (2014) and Acklin and Papesh (2017), abstracts. Brysbaert (2019), <em>Journal of Memory and Language</em>, abstract.</li>
      <li>Hard fonts: Xie, Zhou and Liu (2018), <em>Educational Psychology Review</em>, abstract. Rummer, Schweppe and Schwede (2016), abstract. Weissgerber, Brunmair and Rummer (2021), read in full; they found coding mistakes in the 2018 summary and say its recall figure is in doubt, but they do not say the font effect is real. Sans Forgetica: Taylor and others (2020), Geller and others (2020), Wetzler and others (2021), Huff and others (2022), abstracts.</li>
      <li>The pyramid: Letrud (2012), <em>Education</em>; Letrud and Hernes (2018), <em>Cogent Education</em>. Abstracts only.</li>
      <li>Reading order of a paper: Hubbard and Dunbar (2017), <em>PLOS ONE</em>, read in full. Keshav (2007), "How to read a paper", known to us as an essay of advice; its text was not read line by line. Our search found no experiment; that means none found, not that none exists.</li>
      <li>Brain pictures: Michael, Newman, Vuorre, Cumming and Garry (2013), <em>Psychonomic Bulletin and Review, 20</em>, 720–725, read in full. McCabe and Castel (2008), Hook and Farah (2013), Schweitzer and others (2013), abstracts.</li>
      <li>Cornell notes: Quintus and others (2012), Evans and Shively (2019), Ahmad (2019), read in full. Pauk's book was not opened.</li>
      <li>Recall and spacing: Roediger and Karpicke (2006), Bahrick and Phelps (1987), Bahrick and others (1993), read in full. Yang and others (2021), abstract.</li>
      <li>Notes and review: Kobayashi (2005, 2006). Abstracts only; the effect sizes were seen in a research report by McREL (2010) that quotes them, which was read in full. Kiewra and others (1991), abstract.</li>
      <li>Paper and screen: Delgado, Vargas, Ackerman and Salmerón (2018), <em>Educational Research Review, 25</em>, 23–38, read in full. Clinton (2019) and Salmerón and others (2024), abstracts.</li>
      <li>Music and speech: Vasilev, Kirkby and Angele (2018), <em>Perspectives on Psychological Science, 13</em>, 567–597. Abstract only.</li>
      <li>Highlighting: Ponce, Mayer and Méndez (2022), <em>Educational Psychology Review, 34</em>. Abstract only.</li>
      <li>Questions before reading: St. Hilaire, Chan and Ahn (2024), <em>Psychonomic Bulletin and Review, 31</em>, 411–441, read in full (its tables did not load). Pan and Carpenter (2023), read in full.</li>
      <li>Mixing: Rohrer and others (2020), abstract. Kornell and Bjork (2008), read in full. Brunmair and Richter (2019), <em>Psychological Bulletin</em>, abstract.</li>
    </ul></section>`;
