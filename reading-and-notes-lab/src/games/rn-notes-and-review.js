/* Reading and Notes Lab — game: Two short lectures.
   Notes that you read again against notes that you never see again
   (the two jobs of notes: Kobayashi 2005, 2006; Henk & Stahl 1985; Kiewra and others 1991).
   The two lectures and the questions are the lab's own. */
const GAME = {
  id: 'rn-notes-and-review',
  title: 'Two short lectures',
  kind: 'Take notes, then answer questions',
  time: 'About 6 minutes',
  needs: 'A keyboard helps',
  does: 'Two short lectures come on the screen one sentence at a time, the way a teacher speaks. You take notes on both. Then you answer six questions on each lecture.',
  card: 'Two short lectures come one sentence at a time. Take notes on both, and then answer six questions on each.',
  steps: [
    'A lecture comes one sentence at a time. A sentence that has gone does not come back.',
    'You type your notes in the box under the lecture while it runs.',
    'After the two lectures there are two short jobs of 40 seconds each. The cards will tell you what to do.',
    'Then you answer six questions on each lecture, from memory.'
  ],
  WPM: 150, GAP: 40,
  css: `.lec{background:var(--ground);border:1px solid var(--hairline);border-radius:8px;padding:16px 18px;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;max-width:72ch}
.lec p{max-width:none;margin:0}
.lec-prev{font-size:15px;line-height:1.5;color:var(--muted);opacity:.55}
.lec-now{font-size:20px;line-height:1.45;color:var(--ink);font-weight:500}
.my-notes{white-space:pre-wrap}`,
  L: {
    kakapo: {
      title: 'A bird called the kakapo',
      lines: [
        'The kakapo is a parrot that lives only in New Zealand.',
        'It is the heaviest parrot in the world. A large male can weigh about four kilograms.',
        'It cannot fly. It walks on the ground, and it climbs trees with its claws and its beak.',
        'It is active at night and it sleeps during the day.',
        'When it senses danger, it stands completely still.',
        'That worked against eagles, which hunt by sight. It does not work against cats and rats, which hunt by smell.',
        'In the breeding season, each male digs a shallow bowl in the ground.',
        'He sits in the bowl and makes a deep booming sound that carries for several kilometres.',
        'Kakapo breed only in the years when a tree called the rimu gives a lot of fruit.',
        'The female raises the chicks alone.',
        'Today only about 250 kakapo are alive, and every one of them has a name.',
        'All of them live on small islands that have no cats and no rats.'
      ],
      qs: [
        { id: 'k1', q: 'Where does the kakapo live?', options: ['Only in New Zealand', 'Only in Madagascar', 'In Papua New Guinea and Australia', 'Only in Tasmania'], right: 0 },
        { id: 'k2', q: 'About how heavy can a large male kakapo be?', options: ['About four kilograms', 'About one kilogram', 'About eight kilograms', 'About twelve kilograms'], right: 0 },
        { id: 'k3', q: 'What does a kakapo do when it senses danger?', options: ['It stands completely still', 'It runs into a burrow', 'It screams to warn the others', 'It climbs to the top of the nearest tree'], right: 0 },
        { id: 'k4', q: 'What does each male dig in the breeding season?', options: ['A shallow bowl in the ground', 'A deep tunnel', 'A hole in a tree trunk', 'A nest lined with leaves'], right: 0 },
        { id: 'k5', q: 'In which years do kakapo breed?', options: ['When the rimu tree gives a lot of fruit', 'When the winter is mild', 'When the rain comes early', 'Every second year, whatever the weather'], right: 0 },
        { id: 'k6', q: 'When is the kakapo active?', options: ['At night', 'During the day', 'Only at sunrise and sunset', 'Only in the summer months'], right: 0 }
      ]
    },
    axolotl: {
      title: 'An animal called the axolotl',
      lines: [
        'The axolotl is a salamander that comes from the lakes around Mexico City.',
        'Most salamanders start life in water and move to land when they grow up.',
        'The axolotl does not. It stays in the water for its whole life.',
        'It keeps the feathery gills on the sides of its head, which other salamanders lose.',
        'Its name comes from Xolotl, a god of the Aztec people.',
        'The axolotl is famous for what it can grow back.',
        'If it loses a leg, a new leg grows, with bones, muscles and nerves.',
        'It can also repair parts of its heart and its spinal cord.',
        'It eats worms, insects and small fish. It sucks them into its mouth together with the water.',
        'In the wild, most axolotls are dark brown. The pink ones in aquariums were bred by people.',
        'There are very many axolotls in laboratories and aquariums.',
        'In the wild, the animal is close to dying out.'
      ],
      qs: [
        { id: 'a1', q: 'Where does the axolotl come from?', options: ['The lakes around Mexico City', 'The rivers of the Amazon', 'Lake Titicaca in Peru', 'Mountain streams in Japan'], right: 0 },
        { id: 'a2', q: 'What does the axolotl keep that other salamanders lose?', options: ['The feathery gills on its head', 'The tail', 'The webbed feet', 'The spots on its back'], right: 0 },
        { id: 'a3', q: 'Where does its name come from?', options: ['A god of the Aztec people', 'The Spanish word for water', 'The scientist who first described it', 'The lake where it was found'], right: 0 },
        { id: 'a4', q: 'How does the axolotl eat?', options: ['It sucks food into its mouth with the water', 'It catches food with a sticky tongue', 'It bites pieces off larger animals', 'It filters mud from the lake floor'], right: 0 },
        { id: 'a5', q: 'What colour are most axolotls in the wild?', options: ['Dark brown', 'Pink', 'White', 'Bright yellow'], right: 0 },
        { id: 'a6', q: 'How is the axolotl doing in the wild?', options: ['It is close to dying out', 'It is very common', 'It is spreading to new lakes', 'It now lives on three continents'], right: 0 }
      ]
    }
  },
  /* a lecture, one sentence at a time, with a notes box that stays open. Returns the notes. */
  async lecture(g, L, label, p0, p1) {
    const ms = s => Math.max(2600, s.split(/\s+/).length / this.WPM * 60000);
    g.html(`<div class="q-eyebrow">${label}</div><h2 class="q-title">${L.title}</h2>
      <div class="lec" aria-live="polite"><p class="lec-prev" id="lecPrev">&nbsp;</p><p class="lec-now" id="lecNow">&nbsp;</p></div>
      <textarea class="write" id="lecNotes" rows="6" placeholder="Type your notes here while the lecture runs" autocomplete="off" spellcheck="false"></textarea>
      <p class="q-note">A sentence that has gone does not come back. Short notes are fine.</p>`);
    const box = $('#lecNotes'); box.focus();
    g.bot = () => { if (!box.value) box.value = 'notes typed by the test bot'; };
    let prev = '';
    for (let i = 0; i < L.lines.length; i++) {
      $('#lecPrev').textContent = prev || '\u00a0'; $('#lecNow').textContent = L.lines[i]; prev = L.lines[i];
      g.progress(p0 + (p1 - p0) * i / L.lines.length);
      await g.wait(ms(L.lines[i]));
    }
    $('#lecPrev').textContent = prev; $('#lecNow').textContent = 'The lecture is over. Finish the line you are writing.';
    await g.wait(4000);
    g.bot = null;
    return box.value.trim();
  },
  /* small additions to check, for a fixed number of seconds */
  async sums(g, secs, label) {
    g.pad({ left: 'Right', right: 'Wrong', bar: true });
    const bar = $('#rtBarI'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${secs * 1000}ms linear`; bar.style.width = '0%';
    const end = g.wait(secs * 1000).then(() => null); let n = 0;
    for (;;) {
      const a = 3 + rnd(7), b = 3 + rnd(7), ok = Math.random() < 0.5, shown = ok ? a + b : a + b + pick([-2, -1, 1, 2]);
      g.show(label, `<span style="font-size:.6em">${a} + ${b} = ${shown}</span>`); g.expect = ok ? 'L' : 'R';
      const r = await Promise.race([g.ask(done => { g._padHit = side => { g._padHit = null; done({ side }); }; }), end]);
      if (!r) break;
      n++; g.feedback(r.side === g.expect ? '' : 'That one was not right', r.side === g.expect ? '' : 'bad');
    }
    g._padHit = null; g.expect = null;
    return n;
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two lectures, and you take notes on both', body: `<p>Each lecture is about one minute long. It comes one sentence at a time, at the speed of a teacher who is speaking. You cannot go back.</p><p>Type notes in the box under the lecture, the way you would in class. After the two lectures you will be asked six questions on each.</p>`, btn: 'Start the first lecture' });
    const order = shuffle(['kakapo', 'axolotl']), reviewed = pick(order), notes = {};
    for (let i = 0; i < 2; i++) {
      g.status(`Lecture ${i + 1} of 2`);
      if (i) await g.say({ eyebrow: 'Lecture 2 of 2', title: 'Now the second lecture', body: '<p>It works the same way. Take notes on this one too.</p>', btn: 'Start the second lecture' });
      await g.countdown(`Lecture ${i + 1} of 2`);
      notes[order[i]] = await this.lecture(g, this.L[order[i]], `Lecture ${i + 1} of 2`, i * 0.3, (i + 1) * 0.3);
    }
    const jobs = shuffle(['review', 'sums']);
    for (const job of jobs) {
      g.progress(0.6 + jobs.indexOf(job) * 0.08);
      if (job === 'review') {
        g.status('Read your notes');
        await g.say({ eyebrow: `${this.GAP} seconds`, title: `Read your notes on: ${this.L[reviewed].title.toLowerCase()}`, body: `<p>You will see the notes you took in that lecture. Read them for ${this.GAP} seconds. Use the time well.</p>`, btn: 'Show me my notes' });
        await g.read({ eyebrow: `Your notes · ${this.L[reviewed].title}`, text: `<p class="my-notes">${notes[reviewed] ? esc(notes[reviewed]) : '(You wrote no notes in this lecture.)'}</p>`, secs: this.GAP });
      } else {
        g.status('Check the sums');
        await g.say({ eyebrow: `${this.GAP} seconds`, title: 'Check some additions', body: `<p>For ${this.GAP} seconds you will see small additions. Press <b>Right</b> when the answer shown is correct, and <b>Wrong</b> when it is not.</p>`, btn: 'Start' });
        await this.sums(g, this.GAP, 'Is the answer right?');
      }
    }
    await g.say({ eyebrow: 'Now the questions', title: 'Six questions on each lecture', body: '<p>Answer from memory. You will not see your notes again.</p>', btn: 'Show me the first question' });
    const score = {};
    const qorder = shuffle(order);
    for (let i = 0; i < 2; i++) {
      const k = qorder[i]; g.status(`Questions on lecture: ${this.L[k].title}`);
      const r = await g.questions(shuffle(this.L[k].qs), { label: this.L[k].title + ' · question', progress: [0.76 + i * 0.12, 0.88 + i * 0.12] });
      score[k] = r.filter(x => x.right).length;
    }
    const other = reviewed === 'kakapo' ? 'axolotl' : 'kakapo';
    return { reviewedLecture: reviewed, scoreReviewed: score[reviewed], scoreNotReviewed: score[other], reviewedLectureCame: order[0] === reviewed ? 'first' : 'second', reviewCame: jobs[0] === 'review' ? 'before the sums' : 'after the sums', notesCharsReviewed: notes[reviewed].length, notesCharsNotReviewed: notes[other].length };
  },
  verdict(d) {
    return { showed: d.scoreReviewed > d.scoreNotReviewed, line: `You got ${d.scoreReviewed} of 6 on the lecture whose notes you read again, and ${d.scoreNotReviewed} of 6 on the lecture whose notes you never saw again.` };
  },
  result(d) {
    const f = v => v + ' of 6', name = this.L[d.reviewedLecture].title.toLowerCase(), other = this.L[d.reviewedLecture === 'kakapo' ? 'axolotl' : 'kakapo'].title.toLowerCase();
    return `
    <div class="block"><h3>Your two scores</h3>
      ${vsBars([
        { label: 'Notes taken and read again', you: d.scoreReviewed, pub: null, max: 6, fmt: f },
        { label: 'Notes taken and never seen again', you: d.scoreNotReviewed, pub: null, max: 6, fmt: f }
      ], { pub: false })}
    </div>
    <div class="block"><h3>What the studies found, as effect sizes</h3>
      ${pubBars([
        { label: 'Notes taken and read again, against no notes', pub: 0.75, max: 1 },
        { label: 'Notes taken and never read, against no notes', pub: 0.22, max: 1 },
        { label: 'The same, for college students only', pub: 0.14, max: 1 }
      ], 'Kobayashi (2005, 2006), two summaries of 57 and 33 studies')}
      <div class="reading">
        <p>You took notes in both lectures. You read your notes on ${name} for ${this.GAP} seconds. You never saw your notes on ${other} again, and you checked sums for those ${this.GAP} seconds. The lecture whose notes you read came ${d.reviewedLectureCame}, and you read the notes ${d.reviewCame}.</p>
        <p>An effect size says how far a method moves people, measured in the usual spread between people. 0 means no difference. In a class of 100 students, 0.75 is like moving from rank 50 to about rank 23. 0.22 is like moving from rank 50 to about rank 41, and 0.14 to about rank 44. The ranks are our own conversion.</p>
        <p>So writing the notes helps a little. Reading them again helps a lot more. The published figures have no bar in "of 6" because the studies used their own tests.</p>
        <p><strong>What this means for your notes.</strong> Notes that stay closed in your bag have done only the small part of their job. Open today's notes tonight for ten minutes. Read them, fill the gaps while you still remember the class, and mark what you did not follow.</p>
        <p>Your two lectures were different and each had only six questions, so one result from one person can go either way. In the studies, the result is the average of many people.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You took notes in two lectures. After the lectures you read one set of notes for 40 seconds. You never saw the other set again. We wanted to see which helps more: the act of writing notes, or having notes that you can read again.</p>
    <p>Researchers give these two jobs of notes two names. Writing the notes makes you think about the lecture, and they call that <b>encoding</b> (a fancy word for putting something into memory). The notes are also a record that you can study later, and they call that <b>external storage</b>.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Kobayashi (2005)</b> put together 57 studies that compared students who took notes with students who only listened or read. Nobody was allowed to read the notes again. Taking notes helped by 0.22. For school students in classes 6 to 12 it was 0.43. For college students it was only 0.14.</li>
      <li><b>Kobayashi (2006)</b> put together 33 studies where students took notes and also read them again. Against students with no notes, the gain was 0.75. Against students who only went over the lecture in their heads, it was 0.77.</li>
      <li><b>Henk and Stahl (1985)</b>, an older and smaller summary, found the same order: 0.34 for writing notes alone (14 studies) and 1.56 for reading your own notes again (7 studies). The authors themselves say that the second number rests on few studies that are hard to compare, so treat it as too high.</li>
      <li><b>Kiewra and others (1991)</b> tested 96 students. Students who took notes and read them again recalled more than students who only took notes. Students who missed the lecture and studied borrowed notes did better on questions that join ideas together than students who took notes and never read them.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Two summaries made twenty years apart agree that notes you read again help much more than notes you only write.</span></div>
      <div class="status-row"><b>Challenged</b><span>The gain from writing alone is small and often does not show in a single study. In Morehead, Dunlosky and Rawson (2019), a group that took no notes at all did about as well as the groups that took notes. The size of the gain from reading notes again also changes a lot from study to study.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Most of the value of your notes comes when you go back to them. Writing them without going back holds only in part: the gain is real on average, but small.</span></div>
    </div></section>
  <section><h2>What to do when you go back to your notes</h2>
    <ul>
      <li><b>Go back soon.</b> In Luo, Kiewra and Samuelson (2016), students who added to their notes during three short pauses in the lecture did better than students who got the same time only at the end. This holds in part: one laboratory found it, and the test came straight after the lecture.</li>
      <li><b>Close the notes and recall.</b> Reading your notes again is better than nothing. Trying to recall them with the notebook closed is better still when the test is some days away. The Study Lab has an activity called "Reread or recall" where you can measure this.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Kobayashi, K. (2005). What limits the encoding effect of note-taking? A meta-analytic examination. <em>Contemporary Educational Psychology, 30</em>, 242–262. Abstract only. The figures 0.22, 0.43 and 0.14 were seen in two other papers that were read in full: the McREL research report (2010, chapter 3, Table 3.3) and Jin and Webb (2024).</li>
      <li>Kobayashi, K. (2006). Combined effects of note-taking/-reviewing on learning and the enhancement through interventions. <em>Educational Psychology, 26</em>, 459–477. Abstract only. The figures 0.75 and 0.77 were seen only in the McREL research report (2010), which was read in full.</li>
      <li>Henk, W. A., and Stahl, N. A. (1985). <em>A meta-analysis of the effect of notetaking on learning from lecture.</em> ERIC ED258533. Read in full.</li>
      <li>Kiewra, K. A., and others (1991). Note-taking functions and techniques. <em>Journal of Educational Psychology, 83</em>, 240–245. Abstract only.</li>
      <li>Morehead, K., Dunlosky, J., and Rawson, K. A. (2019). <em>Educational Psychology Review, 31</em>, 753–780. Abstract only.</li>
      <li>Luo, L., Kiewra, K. A., and Samuelson, L. (2016). Revising lecture notes: how revision, pauses, and partners affect note taking and achievement. <em>Instructional Science, 44</em>, 45–67. Read in full. With pauses, students got 53.4% of the questions about relationships right, against 35.3% for students who revised after the lecture (72 students).</li>
      <li>The two lectures, the twelve questions, the 40 seconds and the conversion of effect sizes into ranks in a class of 100 are the lab's own. The pages were read through a tool that turns a page into text, so a number may have been misread; check the paper before you quote one.</li>
    </ul></section>`
};
