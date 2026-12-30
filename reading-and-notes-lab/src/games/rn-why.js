/* Reading and Notes Lab — game: Twelve facts.
   Reading a fact against answering "why would this be true?" (elaborative interrogation:
   Pressley et al. 1988; Dunlosky et al. 2013; Donoghue & Hattie 2021). The facts are the lab's own choice. */
const GAME = {
  id: 'rn-why',
  title: 'Twelve facts',
  kind: 'Read or write, then answer',
  time: 'About 6 minutes',
  does: 'You see twelve facts, one at a time. For six of them you only read. For the other six you write one line. Then you answer one question on each fact.',
  card: 'Twelve facts, one at a time. You only read six of them, and you write one line about each of the other six. Then one question on each.',
  steps: [
    'A fact is on the screen. The card tells you what to do: only read it, or write one line about it.',
    'A fact that you only read stays for 12 seconds. For a fact that you write about, you have up to 25 seconds.',
    'After a short break with three sums, you answer one question on each of the twelve facts.'
  ],
  READ: 12, WRITE: 25,
  FACTS: [
    { id: 'trains', home: true, fact: 'The local trains of Mumbai carry about 7 million passengers on a working day.', q: 'About how many passengers do the local trains of Mumbai carry on a working day?', options: ['7 million', '1 million', '3 million', '15 million'] },
    { id: 'chess', home: true, fact: 'Chess began in India about 1,500 years ago, under the name chaturanga.', q: 'Under what name did chess begin in India?', options: ['Chaturanga', 'Shatranj', 'Pachisi', 'Chaupar'] },
    { id: 'note', home: true, fact: 'An Indian rupee note has its value written on it in 17 languages.', q: 'In how many languages is the value written on an Indian rupee note?', options: ['17', '2', '11', '22'] },
    { id: 'rain', home: true, fact: 'Mawsynram in Meghalaya gets about 11,800 millimetres of rain in a year, the most of any place on Earth.', q: 'Which place gets the most rain in a year?', options: ['Mawsynram', 'Cherrapunji', 'Agumbe', 'Mahabaleshwar'] },
    { id: 'zone', home: true, fact: 'India has one time zone, though the sun rises almost two hours earlier in Arunachal Pradesh than in Gujarat.', q: 'How much earlier does the sun rise in Arunachal Pradesh than in Gujarat?', options: ['Almost two hours', 'About half an hour', 'About one hour', 'More than three hours'] },
    { id: 'sachin', home: true, fact: 'Sachin Tendulkar scored his first Test century at the age of 17.', q: 'At what age did Sachin Tendulkar score his first Test century?', options: ['17', '16', '18', '19'] },
    { id: 'venus', home: false, fact: 'Venus takes longer to turn once on its axis than to go once round the Sun.', q: 'Which planet takes longer to turn once on its axis than to go once round the Sun?', options: ['Venus', 'Mercury', 'Mars', 'Jupiter'] },
    { id: 'bolt', home: false, fact: 'A bolt of lightning is about five times as hot as the surface of the Sun.', q: 'How hot is a bolt of lightning, compared with the surface of the Sun?', options: ['About five times as hot', 'About half as hot', 'About twice as hot', 'About fifty times as hot'] },
    { id: 'banana', home: false, fact: 'Bananas are very slightly radioactive, because they contain potassium.', q: 'Bananas are very slightly radioactive because they contain what?', options: ['Potassium', 'Phosphorus', 'Iron', 'Calcium'] },
    { id: 'tower', home: false, fact: 'The Eiffel Tower is about 15 centimetres taller in summer than in winter.', q: 'How much taller is the Eiffel Tower in summer than in winter?', options: ['About 15 centimetres', 'About 1.5 centimetres', 'About 50 centimetres', 'About 1.5 metres'] },
    { id: 'sound', home: false, fact: 'Sound travels about four times as fast in water as in air.', q: 'How fast does sound travel in water, compared with air?', options: ['About four times as fast', 'At the same speed', 'About twice as fast', 'About ten times as fast'] },
    { id: 'bones', home: false, fact: 'A newborn baby has close to 300 bones, and an adult has 206.', q: 'About how many bones does a newborn baby have?', options: ['Close to 300', 'About 150', '206', 'About 500'] }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Twelve facts, one at a time', body: `<p>All twelve facts are true. Some cards say <b>Only read</b>. Read the fact and wait. Other cards say <b>Why would this be true?</b> Write one line with a reason. Your reason does not have to be correct. It has to be your own.</p><p>You will be asked about all twelve facts later.</p>`, btn: 'Show me the first fact' });
    const split = a => { const s = shuffle(a); return [s.slice(0, 3), s.slice(3)]; };
    const [h1, h2] = split(this.FACTS.filter(f => f.home)), [o1, o2] = split(this.FACTS.filter(f => !f.home));
    const why = new Set(h1.concat(o1).map(f => f.id)), order = shuffle(this.FACTS), reasons = [];
    for (let i = 0; i < order.length; i++) {
      const f = order[i]; g.status(`Fact ${i + 1} of 12`); g.progress(i / 12 * 0.55);
      if (why.has(f.id)) {
        const w = await g.write({ eyebrow: `Fact ${i + 1} of 12 · Why would this be true?`, title: f.fact, body: '<p>Write one line: why would this be true?</p>', secs: this.WRITE, rows: 2, minChars: 8, err: 'Write one line with a reason. A guess is fine.', placeholder: 'Because', btn: 'Next fact' });
        reasons.push(w.text);
      } else {
        await g.read({ eyebrow: `Fact ${i + 1} of 12 · Only read`, text: `<p>${f.fact}</p>`, big: true, secs: this.READ });
      }
    }
    g.status('A short break'); g.progress(0.58);
    for (let i = 0; i < 3; i++) { const a = 40 + rnd(50), b = 12 + rnd(20); g.expectNumber = a + b; await g.number({ eyebrow: `A short break · sum ${i + 1} of 3`, title: `${a} + ${b} = ?`, min: 0, max: 500 }); }
    g.expectNumber = null;
    g.status('The questions');
    const qs = shuffle(this.FACTS).map(f => ({ id: f.id, q: f.q, options: f.options, right: 0 }));
    const ans = await g.questions(qs, { progress: [0.62, 1] });
    const n = (set, home) => ans.filter(a => a.right && set === why.has(a.id) && (home == null || this.FACTS.find(f => f.id === a.id).home === home)).length;
    return { whyRight: n(true), readRight: n(false), whyHome: n(true, true), whyOther: n(true, false), readHome: n(false, true), readOther: n(false, false), reasons: reasons.join(' | ') };
  },
  verdict(d) {
    return { showed: d.whyRight > d.readRight, line: `You remembered ${d.whyRight} of the 6 facts you gave a reason for, and ${d.readRight} of the 6 facts you only read.` };
  },
  result(d) {
    const f6 = v => v + ' of 6', f3 = v => v + ' of 3';
    return `
    <div class="block"><h3>The facts you remembered</h3>
      ${vsBars([
        { label: 'You wrote why it would be true', you: d.whyRight, max: 6, fmt: f6 },
        { label: 'You only read it', you: d.readRight, max: 6, fmt: f6 }
      ], { pub: false })}
    </div>
    <div class="block"><h3>The same, split by what the fact was about</h3>
      ${vsBars([
        { label: 'India and cricket, with a reason', you: d.whyHome, max: 3, fmt: f3 },
        { label: 'India and cricket, only read', you: d.readHome, max: 3, fmt: f3 },
        { label: 'Other subjects, with a reason', you: d.whyOther, max: 3, fmt: f3 },
        { label: 'Other subjects, only read', you: d.readOther, max: 3, fmt: f3 }
      ], { pub: false })}
      <div class="reading">
        <p>When you only read a fact, it stays a sentence on its own. When you look for a reason, you have to bring in something you already know, and the fact gets joined to it. A fact that is joined to other things is easier to find later.</p>
        <p>In a combined study of 242 studies of ten ways to learn, this way had an effect of d = 0.56, which is a medium gain. The gain is clearest for separate facts that are tested soon after, which is what you did here. We show no grey bars, because we did not see the scores of the first studies, only the size of the effect.</p>
        <p>You had more time with the facts you wrote about, up to 25 seconds against 12. So a part of any gain may come from the time.</p>
        <p><strong>What this means for your reading.</strong> When a textbook states a fact, stop and ask "why would this be true?" Say your reason before you read on. A reason that you make up yourself works better than one you are given. It works best in a subject where you already know something, because you need material to build a reason from.</p>
        <p>Six facts on each side are few, and some of them you may have known already. One person's result can go either way.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>For half of the facts you had to write a reason why the fact would be true. The other half you only read. We wanted to see if looking for a reason makes a fact stay in memory.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Pressley and others (1988)</b> ran four experiments with 260 university students in all. Students who answered "why?" about each fact remembered the facts better than students who read them. Making a picture of the fact in the mind worked as well.</li>
      <li><b>Woloshyn, Pressley and Schneider (1992)</b> tested 100 students in Canada and Germany with facts about regions they knew and regions they did not know. Both the "why?" question and what the students already knew affected learning.</li>
      <li><b>Dunlosky and others (2013)</b> reviewed ten ways of learning and rated this one as moderately useful. Researchers call it elaborative interrogation (a fancy name for asking yourself why).</li>
      <li><b>Donoghue and Hattie (2021)</b> combined 242 studies of the same ten ways. For this one the effect was d = 0.56 over 254 comparisons.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, in many studies by Pressley's group and by others, for separate facts that are tested soon after.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not overturned, but there are limits. It is not settled for long texts or for tests after many days. It is also not settled who gains more: one review says people who know more about the subject gain more, and one study of a real text found a larger gain for those who knew less. We found no combined study only of this method.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up in part: asking "why?" helps you remember separate facts over a short time.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Pressley, M., Symons, S., McDaniel, M. A., Snyder, B. L., and Turnure, J. E. (1988). Elaborative interrogation facilitates acquisition of confusing facts. <em>Journal of Educational Psychology</em>. Abstract only.</li>
      <li>Woloshyn, V. E., Pressley, M., and Schneider, W. (1992). Elaborative-interrogation and prior-knowledge effects on learning of facts. <em>Journal of Educational Psychology</em>. Abstract only. It gives no numbers.</li>
      <li>Ozgungor, S., and Guthrie, J. T. (2004). <em>Journal of Educational Psychology</em>. Abstract only.</li>
      <li>Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., and Willingham, D. T. (2013). Improving students' learning with effective learning techniques. <em>Psychological Science in the Public Interest</em>. Abstract, and a university's summary of the paper.</li>
      <li>Donoghue, G. M., and Hattie, J. A. C. (2021). A meta-analysis of ten learning techniques. <em>Frontiers in Education, 6</em>, 581216. Read in full.</li>
      <li>The twelve facts, the questions and the timings are the lab's own.</li>
    </ul></section>`
};
