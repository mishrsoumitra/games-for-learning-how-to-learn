/* Reading and Notes Lab — game: A short research paper.
   A mirror, not a test of two conditions: the game records the order in which the student opens the sections of a paper.
   The paper is made up by the lab. Published description of how students read: van Lacum et al. 2014; Hubbard & Dunbar 2017. */
const GAME = {
  id: 'rn-paper-order',
  title: 'A short research paper',
  kind: 'Read a paper, then four questions',
  time: 'About 4 minutes',
  does: 'You get a short research paper in six sections and two minutes to read it. You can open the sections in any order you like. Then you answer four questions about the paper.',
  card: 'A short research paper in six sections, and two minutes to read it in any order you like. Then four questions about it.',
  steps: [
    'You see the title of a paper and six closed sections. Tap a section to open it. One section is open at a time.',
    'You have two minutes. Open the sections in any order, and go back to a section as often as you like.',
    'Then the paper goes away and you answer four questions about it.'
  ],
  SECS: 120,
  PAPER: 'Does a five-minute quiz at the start of every class raise marks in the final exam? A study of two sections of a first-year programming course',
  SECTIONS: [
    { k: 'abstract', name: 'Abstract', html: '<p>We compared two sections of a first-year programming course over one term. In one section, every class began with a five-minute quiz on the class before. In the other section, every class began with a five-minute recap by the teacher. In the final exam the quiz section scored higher than the recap section. We conclude that a short quiz at the start of class improves learning, and we recommend it for all first-year courses.</p>' },
    { k: 'intro', name: 'Introduction', html: '<p>Many teachers begin a class by telling the students again what was covered last time. Students like this, because it is easy to follow. But studies of memory suggest that trying to recall something helps more than hearing it again.</p><p>We wanted to know if this is also true in a normal college course. Our question was: do students learn more when a class begins with a quiz than when it begins with a recap?</p>' },
    { k: 'method', name: 'Method', html: '<p>120 first-year students of one college took part. They were in two sections of the same programming course, with the same teacher, the same slides and the same final exam. Each student was in the section that the college timetable had given them.</p><p>The quiz section had 62 students. Each class began with four short questions on the class before. The quiz was not graded. The recap section had 58 students. Each class began with a five-minute recap by the teacher. The course ran for 12 weeks, with three classes a week. The final exam was marked out of 100 by a teacher from another college, who did not know the sections.</p>' },
    { k: 'results', name: 'Results', html: '<p>The average mark in the final exam was 68.4 in the quiz section and 61.9 in the recap section (Figure 1). Attendance was 91% in the quiz section and 84% in the recap section.</p><figure class="po-fig"><svg viewBox="0 0 300 190" role="img" aria-label="Bar chart of the average final exam mark: quiz section 68.4, recap section 61.9"><line x1="46" y1="150" x2="290" y2="150" stroke="var(--hairline-2)"/><g font-size="11" fill="var(--muted)" text-anchor="end"><text x="40" y="154">0</text><text x="40" y="119">25</text><text x="40" y="84">50</text><text x="40" y="49">75</text><text x="40" y="14">100</text></g><g stroke="var(--hairline)"><line x1="46" y1="115" x2="290" y2="115"/><line x1="46" y1="80" x2="290" y2="80"/><line x1="46" y1="45" x2="290" y2="45"/><line x1="46" y1="10" x2="290" y2="10"/></g><rect x="84" y="54.2" width="64" height="95.8" rx="2" fill="var(--accent)"/><rect x="188" y="63.3" width="64" height="86.7" rx="2" fill="var(--muted)"/><g font-size="12" fill="var(--ink)" text-anchor="middle" font-weight="600"><text x="116" y="47">68.4</text><text x="220" y="56">61.9</text></g><g font-size="12" fill="var(--ink-2)" text-anchor="middle"><text x="116" y="168">Quiz section</text><text x="220" y="168">Recap section</text></g></svg><figcaption>Figure 1. Average mark out of 100 in the final exam, for each section.</figcaption></figure>' },
    { k: 'discussion', name: 'Discussion', html: '<p>The quiz section did better in the final exam. This fits the studies of memory which show that recalling an answer helps you keep it. The students in the quiz section also came to class more often, perhaps because they did not want to miss the quiz.</p><p>A five-minute quiz costs the teacher nothing. We believe that every first-year course should begin each class with one.</p>' },
    { k: 'limits', name: 'Limitations', html: '<p>The students were not put into the two sections by chance. The college timetable did it. When we checked, the quiz section had a higher average mark in the entrance exam (81.2 against 78.5). So the quiz section may have been stronger before the course began.</p><p>The quiz section also met at 10 in the morning and the recap section at 3 in the afternoon. One teacher taught both sections, and she knew what we hoped to find. A study that puts students into the two groups by chance is needed before our conclusion can be trusted.</p>' }
  ],
  QS: [
    { id: 'claim', q: 'What do the authors of the paper conclude?', options: ['A short quiz at the start of class improves learning', 'A recap by the teacher works better than a quiz', 'Students who come to class more often get higher marks', 'A quiz and a recap work equally well'], right: 0 },
    { id: 'figure', q: 'In Figure 1, by about how many marks was the quiz section ahead in the final exam?', options: ['About 2 marks', 'About 6 marks', 'About 12 marks', 'About 20 marks'], right: 1, fixed: true },
    { id: 'method', q: 'How many students took part in the study?', options: ['58', '62', '120', '240'], right: 2, fixed: true },
    { id: 'limits', q: 'The authors admit one difference between the two sections that was there before the course began. What was it?', options: ['The quiz section had more students who had done programming in school', 'The quiz section had a higher average mark in the entrance exam', 'The recap section had a different teacher', 'The recap section had an easier final exam'], right: 1 }
  ],
  css: `.po{display:flex;flex-direction:column;gap:12px}
.po-title{font-size:18px;line-height:1.35;font-weight:650;margin:0;max-width:60ch}
.po-tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.po-tab{min-height:44px;padding:8px 6px;border:1px solid var(--hairline-2);border-radius:8px;background:var(--ground);color:var(--ink);font-size:14px;font-weight:550;cursor:pointer;touch-action:manipulation}
.po-tab[aria-pressed="true"]{background:var(--accent-soft);border-color:var(--border-emphasis-brand-default);color:var(--accent-ink)}
.po-tab.seen:not([aria-pressed="true"]){color:var(--muted)}
.po-body{min-height:200px}
.po-empty{color:var(--muted);font-size:16px}
.po-fig{margin:0;display:flex;flex-direction:column;gap:6px;max-width:340px}
.po-fig svg{width:100%;height:auto;display:block}
.po-fig figcaption{font-size:13px;line-height:1.4;color:var(--muted)}`,
  /* the reading card: returns { order: [keys], secs: {key: seconds}, total } */
  reader(g) {
    const S = this.SECTIONS, total = this.SECS * 1000;
    g.html(`<div class="po"><div class="q-eyebrow">A paper to read</div><h2 class="po-title">${this.PAPER}</h2><div class="timebar"><i id="poBar"></i></div><div class="po-tabs">${S.map(s => `<button class="po-tab" data-k="${s.k}" aria-pressed="false">${s.name}</button>`).join('')}</div><div class="passage po-body" id="poBody"><p class="po-empty">Tap a section to open it.</p></div><div class="controls"><button class="btn" id="poDone">I am ready for the questions</button></div></div>`);
    const bar = $('#poBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${total}ms linear`; bar.style.width = '0%';
    const order = [], spent = {}, t0 = now(); let open = null, since = 0;
    const close = () => { if (open) { spent[open] = (spent[open] || 0) + (now() - since); open = null; } };
    const show = k => {
      close(); open = k; since = now(); order.push(k);
      $$('.po-tab', g.card).forEach(b => { const on = b.dataset.k === k; b.setAttribute('aria-pressed', on ? 'true' : 'false'); if (on) b.classList.add('seen'); });
      $('#poBody').innerHTML = S.find(s => s.k === k).html; $('#poBody').scrollTop = 0;
    };
    return g.ask(done => {
      let t = 0, n = 0;
      const fin = () => { close(); if (t) g.cancel(t); g.bot = null; done({ order, spent, total: now() - t0 }); };
      $$('.po-tab', g.card).forEach(b => b.addEventListener('click', () => show(b.dataset.k)));
      $('#poDone').addEventListener('click', () => { if (!order.length) { toast('Open at least one section first.', 1800); return; } fin(); });
      t = g.later(fin, total);
      g.bot = () => { n++; if (n > 7) { $('#poDone').click(); return; } const tabs = $$('.po-tab', g.card); tabs[rnd(tabs.length)].click(); };
    });
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Read this paper the way you would read any paper', body: `<p>You will see the title of a short research paper and its six sections: Abstract, Introduction, Method, Results, Discussion and Limitations. All six are closed.</p><p>Tap a section to open it. You have <b>two minutes</b> in all, which is not enough to read every word slowly. Use the time the way you think is best.</p><p>After that, the paper goes away and you answer four questions.</p>`, btn: 'Show me the paper' });
    g.status('Two minutes to read'); g.progress(0.1);
    const r = await this.reader(g);
    g.status('Four questions'); g.progress(0.6);
    const ans = await g.questions(this.QS, { progress: [0.6, 1] });
    const name = k => this.SECTIONS.find(s => s.k === k).name, out = { order: r.order.map(name).join(' > '), first: name(r.order[0]), opened: new Set(r.order).size, visits: r.order.length, readSecs: round(r.total / 1000, 0), score: ans.filter(a => a.right).length, sawLimits: r.order.includes('limits') ? 'yes' : 'no', inPrintedOrder: 'no' };
    const firsts = r.order.filter((k, i) => r.order.indexOf(k) === i), printed = this.SECTIONS.map(s => s.k);
    if (firsts.every((k, i) => k === printed[i])) out.inPrintedOrder = 'yes';
    this.SECTIONS.forEach(s => { out['secs_' + s.k] = round((r.spent[s.k] || 0) / 1000, 0); });
    ans.forEach(a => { out['q_' + a.id] = a.right ? 'right' : 'wrong'; });
    return out;
  },
  verdict(d) {
    return { showed: null, tag: 'How you read the paper', line: `You opened ${d.opened} of the 6 sections, you began with the ${d.first}, and you answered ${d.score} of the 4 questions correctly.` };
  },
  result(d) {
    const S = this.SECTIONS, mx = Math.max(10, ...S.map(s => d['secs_' + s.k] || 0)) * 1.05, f = v => v + ' s';
    const qn = { claim: 'What the authors conclude', figure: 'What the figure shows', method: 'How many students took part', limits: 'What the authors admit in the Limitations' };
    return `
    <div class="block"><h3>The order in which you opened the sections</h3>
      <div class="reading"><p><b>${esc(d.order)}</b></p>
      <p>${d.inPrintedOrder === 'yes' ? 'You went through the paper in the order in which it is printed.' : 'You did not follow the printed order.'} ${d.sawLimits === 'yes' ? 'You opened the Limitations.' : 'You did not open the Limitations.'}</p></div>
    </div>
    <div class="block"><h3>The seconds you spent in each section</h3>
      ${vsBars(S.map(s => ({ label: s.name, you: d['secs_' + s.k] || 0, pub: null, max: mx, fmt: f })), { pub: false })}
    </div>
    <div class="block"><h3>Your four answers</h3>
      <div>${Object.keys(qn).map(k => `<div class="status-row"><b>${d['q_' + k] === 'right' ? 'Right' : 'Not right'}</b><span>${qn[k]}</span></div>`).join('')}</div>
      <div class="reading">
        <p>We made this paper up. No such study was done. We wrote it so that each question is answered in a different section. The Abstract and the Discussion tell you what the authors conclude. Only the figure and the Results give the size of the gap. Only the Method tells you who took part. And only the Limitations tell you that the quiz section was stronger before the course began, which is a good reason to doubt the conclusion.</p>
        <p>This game has no right order. Nobody has tested one reading order against another and measured which one makes a student understand a paper better. The well-known advice, such as "read it in three passes" or "look at the figures first", comes from the experience of the people who wrote it. It may be good advice. It has not been tested.</p>
        <p><strong>What this means for your reading.</strong> The authors of a paper want you to believe them. The Abstract and the Discussion are where they tell their story. The Method, the figures and the Limitations are where you can check the story. So before you repeat what a paper says, ask three questions. Who took part, and how were they put into groups? What do the numbers in the figure show, without the authors' words? What do the authors themselves say is weak?</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>This game does not test you against a right answer. It is a mirror. It recorded the order in which you opened the sections of a paper and how long you stayed in each. Then it asked four questions, and each one is answered in a different section.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Most first-year students read a paper from the first line to the last.</b> Van Lacum, Ossevoort and Goedhart (2014) asked 108 first-year life-science students at one university how they had read a research article. 87% of them (96 students) said they had read it in the printed order.</li>
      <li><b>Researchers do not agree on one order.</b> Hubbard and Dunbar (2017) surveyed 260 students and researchers at one university. Of the 88 researchers who gave advice, 60 said to read selectively, which means to read the parts you need. Only 28 advised a fixed order. 16 of them said to start with the abstract, and only 6 said to start with the figures.</li>
      <li><b>Students and researchers value different sections.</b> In the same survey, undergraduates rated the Abstract as the most important section and the Method as the least important. Postgraduate researchers rated the figures and tables as the most important.</li>
      <li><b>Experienced readers argue with the paper.</b> Nelms and Segura-Totten (2019) listened to 6 teachers of biology and 11 students as they read one article aloud. All 6 teachers judged the argument as they read. Only 18% of the students did. The teachers also went back and read parts again about three times as often.</li>
      <li><b>Confidence grows faster than skill.</b> Four separate groups of researchers found that after a course on reading papers, students said they were much better at it, but tests of what they could do had improved less, or not at all.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>The description holds in part. Three groups found that new students lean on the authors' own words and that experienced readers go to the data. All of these studies are small, come from one university each, and rest on what people say they do.</span></div>
      <div class="status-row"><b>Challenged</b><span>The popular advice was never tested. We searched for an experiment that gives readers a fixed order, such as abstract, then figures, then conclusion, and measures what they understand. We found none. Keshav's "three passes" (2007) is a two-page essay with no participants. One website claims that students who read the figures first score 20% higher. We could not find any study behind that number.</span></div>
      <div class="status-row"><b>Our verdict</b><span>How students and researchers read papers is described fairly well. Which order is best is advice only, with no experiments. So this game shows you your own habit and does not mark it.</span></div>
    </div></section>
  <section><h2>What you can do with this</h2>
    <ul>
      <li>Decide what you want from the paper before you open it. A person who only needs the result reads differently from a person who wants to repeat the method.</li>
      <li>Read the figure and its caption before you read what the authors say about it. Say in one sentence what the figure shows. Then compare your sentence with theirs.</li>
      <li>Always read the Method far enough to know who took part and how the groups were made.</li>
      <li>Look for the Limitations. If a paper has none, ask yourself what they would be.</li>
    </ul>
    <p>These four points are our own advice. They follow from how the paper in this game was built. They were not tested in an experiment.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>van Lacum, E. B., Ossevoort, M. A., and Goedhart, M. J. (2014). A teaching strategy with a focus on argumentation to improve undergraduate students' ability to read research articles. <em>CBE—Life Sciences Education, 13</em>, 253–264. Read in full.</li>
      <li>Hubbard, K. E., and Dunbar, S. D. (2017). Perceptions of scientific research literature and strategies for reading papers depend on academic career stage. <em>PLOS ONE, 12</em>(12), e0189753. Read in full.</li>
      <li>Nelms, A. A., and Segura-Totten, M. (2019). Expert–novice comparison reveals pedagogical implications for students' analysis of primary literature. <em>CBE—Life Sciences Education, 18</em>(4), ar56. Read in full, except the last pages, which are mostly references. It does not report the order in which people read.</li>
      <li>Confidence and skill: Abdullah and others (2015), Krufka, Kenyon and Hoskins (2020), Lennox and others (2020), abstracts only; Raimondi, Marsh and Guenther (2020), <em>Journal of Microbiology and Biology Education, 21</em>(1), read in full.</li>
      <li>Keshav, S. (2007). How to read a paper. <em>ACM SIGCOMM Computer Communication Review, 37</em>(3), 83–84. Seen only in summaries. It is an essay of advice, and it reports no study.</li>
      <li>The paper about the five-minute quiz, its numbers, the two minutes and the four questions are the lab's own. The paper is made up.</li>
    </ul></section>`
};
