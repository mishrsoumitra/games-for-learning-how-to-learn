/* Time Management Lab — game: How long does your morning take?
   Segmentation: the time people give a whole job is less than the sum of the times they give its parts
   (Forsyth & Burt 2008; Kruger & Evans 2004), and why a bigger guess is not always a better one (Peetz et al. 2015). */
const GAME = {
  id: 'tm-whole-and-parts',
  title: 'How long does your morning take?',
  kind: 'Type your guesses',
  time: 'About 3 minutes',
  does: 'Say how many minutes two things take you: getting from your bed to your first class, and writing a lab report. Then answer a few more questions about the same two things.',
  card: 'Say how many minutes it takes you to get from your bed to your first class, and to write a lab report. Then answer a few more questions about the same two things.',
  steps: [
    'You type how many minutes a whole job takes you.',
    'Then you answer a few smaller questions about the same job.',
    'You do this for two jobs. Type what you believe, and don\'t go back to change an answer.'
  ],
  JOBS: [
    { id: 'morning', whole: 'Your alarm rings in the hostel. How many minutes later are you sitting in your seat in your first class?', lead: 'Think of a normal weekday. Count everything from the alarm to the moment you sit down.',
      parts: ['Getting out of bed after the alarm rings', 'Brushing your teeth and using the washroom', 'Taking a bath, and waiting for one if there is a queue', 'Getting dressed', 'Packing your bag and finding your ID card, charger and notebook', 'Walking to the mess and waiting in the line', 'Eating breakfast', 'Walking from the mess to the classroom and finding a seat'] },
    { id: 'report', whole: 'You have to write a two-page lab report and submit it. How many minutes does it take you, from opening your laptop to the moment it is submitted?', lead: 'Think of a report for an experiment you have already done in the lab.',
      parts: ['Finding your readings, the lab manual and the format of the report', 'Writing the aim, the apparatus and the procedure', 'Making the table of readings and doing the calculations', 'Drawing the graph or the diagram', 'Writing the result and the conclusion', 'Checking it once, fixing the mistakes and the formatting', 'Making the PDF and submitting it on the portal'] }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two jobs you already know well', body: '<p>We will ask you about two jobs from your own week. There is no right answer that we know. Type the number of minutes you believe.</p>', btn: 'Show me the first job' });
    const out = {};
    const jobs = shuffle(this.JOBS), total = jobs.reduce((s, j) => s + 1 + j.parts.length, 0); let n = 0;
    for (const j of jobs) {
      g.status(j.id === 'morning' ? 'Your morning' : 'Your lab report');
      const whole = await g.number({ eyebrow: 'The whole job', title: j.whole, body: `<p>${j.lead}</p>`, unit: 'minutes', min: 1, max: 900 }); g.progress(++n / total);
      await g.say({ eyebrow: 'Now the same job, one step at a time', title: 'How many minutes does each step take you?', body: `<p>We will show you ${j.parts.length} steps of the same job. Type the minutes for each step. If a step takes you no time, type 0.</p>`, btn: 'Show me the first step' });
      const parts = [];
      for (let i = 0; i < j.parts.length; i++) { parts.push(await g.number({ eyebrow: `Step ${i + 1} of ${j.parts.length}`, title: j.parts[i], unit: 'minutes', min: 0, max: 600 })); g.progress(++n / total); }
      out[j.id] = { whole, parts, sum: round(parts.reduce((a, b) => a + b, 0), 1) };
    }
    return out;
  },
  verdict(d) {
    const up = ['morning', 'report'].filter(k => d[k].sum > d[k].whole * 1.05).length;
    return { showed: up >= 1 && d.morning.sum + d.report.sum > (d.morning.whole + d.report.whole) * 1.05, line: `For your morning you said ${d.morning.whole} minutes for the whole and ${d.morning.sum} minutes when you added the steps. For the lab report you said ${d.report.whole} and ${d.report.sum}.` };
  },
  result(d) {
    const m = v => round(v, 0) + ' min';
    const rows = k => { const mx = Math.max(d[k].whole, d[k].sum) * 1.05; return [{ label: k === 'morning' ? 'Your morning' : 'Your lab report', you: d[k].whole, pub: d[k].sum, publabel: 'your steps, added up', max: mx, fmt: m }]; };
    const list = (j, k) => '<div class="table-wrap"><table><tr><th>Step</th><th>Your minutes</th></tr>' + j.parts.map((p, i) => `<tr><td>${p}</td><td>${d[k].parts[i]}</td></tr>`).join('') + `<tr><td><b>All the steps together</b></td><td><b>${d[k].sum}</b></td></tr></table></div>`;
    const J = id => this.JOBS.find(j => j.id === id);
    const bigger = d.morning.sum + d.report.sum > (d.morning.whole + d.report.whole) * 1.05;
    return `
    <div class="block"><h3>Your guess for the whole job, and your own steps added up</h3>
      ${vsBars([...rows('morning'), ...rows('report')], { you: 'Your guess for the whole job', pub: 'Your own steps, added up' })}
      <div class="reading">
        <p>${bigger ? 'When you thought about the job step by step, you gave it more time than when you thought about it as one thing. This is what the studies found.' : 'Your steps did not add up to more than your first guess this time. In the studies, the steps usually add up to more than the guess for the whole job.'}</p>
        <p>When we think of a job as one thing, we don't see the small steps inside it, such as the queue for the bath or finding the format of the report. So we give no time to them.</p>
        <p><strong>A bigger guess is not always a better guess.</strong> Which of your two numbers is nearer to the truth? This game can't tell you. Tomorrow morning, look at the clock when the alarm rings and again when you sit down in class. Then you will know.</p>
        <p><strong>What this means for your own day.</strong> When you plan a job that you usually finish late, write down its steps and add up their times. When you plan a job that you usually finish on time, you don't need to.</p>
      </div></div>
    <div class="block"><h3>Your steps</h3>${list(J('morning'), 'morning')}${list(J('report'), 'report')}</div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>We asked you for the time of a whole job first, and then for the time of each step inside it. We wanted to see if your steps add up to more than your first guess.</p>
    <p>Researchers call the second way <b>unpacking</b> or <b>segmentation</b> (two fancy words for breaking a job into its steps).</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Forsyth and Burt (2008)</b> did three experiments. The time that people gave to a whole task was smaller than the sum of the times they gave to its sub-tasks.</li>
      <li><b>Kruger and Evans (2004)</b> asked people to list the steps of a job before they guessed its time. Their guesses became longer, and for jobs that people usually guess too short, they became more accurate.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. That the steps add up to more than the whole has been found by several groups.</span></div>
      <div class="status-row"><b>Challenged</b><span>The claim that listing the steps makes you <b>more accurate</b> has been challenged. Peetz, Buehler, Koehler and Moher (2015) found that listing the parts made every prediction bigger. Where people were already accurate, it made them guess too much. Roy, Burns and Radzevick (2019) found the same. Some earlier studies found no effect at all.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. Your steps will add up to more than your guess for the whole. That helps only for the jobs where you usually guess too little.</span></div>
    </div></section>
  <section><h2>What about very short and very long jobs?</h2>
    <p>Roy and Christenfeld (2008) found that people guess too much time for jobs shorter than about two minutes, and too little for longer jobs. In another study the change came at about three and a half minutes. Part of this pattern may come only from the way such numbers are compared, so we treat it as a tendency and not as a rule.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Forsyth, D. K., and Burt, C. D. B. (2008). Allocating time to future tasks: the effect of task segmentation on planning fallacy bias. <em>Memory and Cognition, 36</em>, 791–798. Abstract only, so no numbers from it are shown.</li>
      <li>Kruger, J., and Evans, M. (2004). If you don't want to be late, enumerate. <em>Journal of Experimental Social Psychology, 40</em>, 586–594. Not opened; described here from Peetz and others (2015).</li>
      <li>Peetz, J., Buehler, R., Koehler, D. J., and Moher, E. (2015). Bigger not better: unpacking future expenses inflates spending predictions. Read in full.</li>
      <li>Roy, M. M., Burns, T., and Radzevick, J. R. (2019). <em>Acta Psychologica</em>. Read in full.</li>
      <li>Roy, M. M., and Christenfeld, N. J. S. (2008). <em>Psychonomic Bulletin and Review, 15</em>, 202–207. Abstract only.</li>
      <li>The two jobs and their steps are the lab's own.</li>
    </ul></section>`
};
