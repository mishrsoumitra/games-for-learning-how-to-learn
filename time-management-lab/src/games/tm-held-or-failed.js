/* Time Management Lab — game: Which claims held up?
   Twelve well-known claims about time and work. For each, the student says what happened when other researchers tested it again. */
const GAME = {
  id: 'tm-held-or-failed',
  title: 'Which claims held up?',
  kind: 'Twelve claims to judge',
  time: 'About 5 minutes',
  does: 'You have heard many claims about time, focus and willpower. Some were found again every time researchers tested them. Some were not. Read twelve claims and say what you think happened to each one.',
  card: 'Twelve well-known claims about time, focus and willpower. Say which ones held up when researchers tested them again, and which ones did not.',
  steps: [
    'You read one claim. Each one came from a real published study, or from a popular book or video.',
    'You choose: it held up, it held up only in part, or it did not hold up.',
    'After each answer you see what the later studies found.'
  ],
  V: { held: 'It held up', part: 'It held up only in part', failed: 'It did not hold up' },
  CLAIMS: [
    { id: 'depletion', claim: 'Willpower gets used up like a battery. After you resist one temptation, you do worse on the next hard task.', v: 'failed',
      why: 'This is called ego depletion (Baumeister and others, 1998). Three large tests in many laboratories at once found almost nothing: 23 laboratories with 2,141 people (effect 0.04), 36 laboratories with 3,531 people (effect 0.06), and 12 laboratories with 1,775 people (effect 0.10). An effect of 0 means no difference at all.' },
    { id: 'switch', claim: 'Changing from one task to another costs you time, even when both tasks are very easy.', v: 'held',
      why: 'The switch cost has been found hundreds of times since 1995. In one internet study with 55 people it was 225 thousandths of a second for each change. You can measure your own in the game "One digit, two questions".' },
    { id: 'phone', claim: 'Your phone lying silent on your desk lowers your thinking ability, even when you don\'t touch it.', v: 'failed',
      why: 'Ward and others (2017) reported this. A repeat of the study planned in advance (Ruiz Pardo and Minda, 2022) found no effect. A 2024 summary of 33 studies with 4,368 people found an effect of −0.02, which is nothing. A phone that you pick up and use is a different matter.' },
    { id: 'reminders', claim: 'People who set reminders carry out far more of their plans than people who trust their memory.', v: 'held',
      why: 'In Gilbert and others (2020), people remembered about 52% of what they had to do from memory and about 94% with reminders. Later studies planned in advance found the same. You can try it in the game "Twelve circles with special edges".' },
    { id: 'minutes23', claim: 'After every interruption, you need 23 minutes to get your focus back.', v: 'failed',
      why: 'The study behind it (Mark, Gonzalez and Harris, 2005) watched 24 office workers. It found that people came back to an interrupted piece of work after 25 minutes 26 seconds on average, and they did about two other pieces of work in between. It did not measure the time needed to focus again. What does hold: for a few seconds after an interruption you are slower and you make more mistakes.' },
    { id: 'pomodoro', claim: 'Working for 25 minutes and resting for 5 minutes is proven to be the best pattern.', v: 'failed',
      why: 'Nobody has shown that 25 and 5 is better than other patterns. In a 2025 study, 94 students used this pattern or chose their own breaks, and the work they got done was the same. What does hold: short breaks make you feel less tired (a summary of 22 studies), though they did not clearly raise the work done.' },
    { id: 'sleep', claim: 'People who sleep 6 hours a night for two weeks do as badly on an attention test as people kept awake for up to two nights, and they don\'t feel very sleepy.', v: 'held',
      why: 'Van Dongen and others (2003) found this with 48 adults. A summary of 70 studies (Lim and Dinges, 2010) confirms that lost sleep harms attention more than anything else.' },
    { id: 'tenk', claim: 'Ten thousand hours of practice is what makes an expert.', v: 'part',
      why: 'Practice matters a lot. But in a 2019 repeat of the famous violin study, the best violinists and the good violinists had practised about the same number of hours. Practice went with 26% of the difference in skill, not the 48% in the first study. A summary of many studies found 26% for games, 21% for music and 4% for education.' },
    { id: 'deadlines', claim: 'Students who set their own deadlines, spread over the term, do better than students with one deadline at the end.', v: 'failed',
      why: 'Ariely and Wertenbroch reported this in 2002. In 2026 two researchers did the study again with 124 people, with the plan written down in advance, and the kind of deadline made no difference to the work. A check of the data of the first study found numbers that could not be real, and the journal withdrew the paper in September 2026. What does hold: many people want to set deadlines for themselves.' },
    { id: 'marshmallow', claim: 'A four-year-old who can wait for a second marshmallow will do better in life.', v: 'part',
      why: 'A larger study (Watts, Duncan and Quan, 2018, over 900 children) found a link half the size of the first one, and two thirds of it went away when the family\'s background was taken into account. When the first children were followed up in their late forties, the link with their money and career was 0.02, which is nothing.' },
    { id: 'course', claim: 'A course in time management makes people get more work done.', v: 'part',
      why: 'In an experiment with 71 employees (Häfner and Stock, 2010), the trained group felt more in control of their time and less stressed, but the work they got done did not change. A summary of 158 studies found that people who manage time well do get somewhat better marks and are happier, but that is a link, not the result of a course.' },
    { id: 'zeigarnik', claim: 'We remember unfinished tasks better than finished tasks.', v: 'failed',
      why: 'This is the Zeigarnik effect from 1927. A 2025 summary of the studies found no memory advantage for unfinished tasks. It did find something else: people have a strong wish to go back and finish a task that was interrupted.' }
  ],
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'What happened when the claim was tested again?', body: '<p>A result in science is trusted when other researchers do the study again and find the same thing. Some famous results passed this test. Some did not.</p><p>Read each claim and say what you think happened.</p>', btn: 'Show me the first claim' });
    const order = shuffle(this.CLAIMS), out = [];
    const opts = [{ label: this.V.held, sub: 'Other researchers found it again', value: 'held' }, { label: this.V.part, sub: 'A smaller or narrower version is true', value: 'part' }, { label: this.V.failed, sub: 'Later studies did not find it, or it was never tested', value: 'failed' }];
    for (let i = 0; i < order.length; i++) {
      const c = order[i]; g.progress(i / order.length); g.status(`Claim ${i + 1} of ${order.length}`);
      const r = await g.choose({ eyebrow: `Claim ${i + 1} of ${order.length}`, title: '"' + c.claim + '"', options: opts });
      const ok = r.value === c.v;
      await g.say({ eyebrow: ok ? 'You were right' : 'You said: ' + this.V[r.value].toLowerCase(), title: this.V[c.v] + '.', body: `<p>${c.why}</p>`, btn: i < order.length - 1 ? 'Next claim' : 'See my result sheet' });
      out.push({ claim: c.id, said: r.value, right: ok });
    }
    return { answers: out };
  },
  verdict(d) {
    const n = d.answers.filter(a => a.right).length, trusted = d.answers.filter(a => { const c = this.CLAIMS.find(x => x.id === a.claim); return c && c.v === 'failed' && a.said === 'held'; }).length;
    return { showed: null, tag: 'Your judgement next to the later studies', line: `You judged ${n} of ${d.answers.length} claims correctly. You trusted ${trusted} of the 6 claims that did not hold up.` };
  },
  result(d) {
    const pill = v => `<span class="pill ${v === 'held' ? 'good' : v === 'part' ? 'neutral' : 'bad'}">${this.V[v]}</span>`;
    const rows = this.CLAIMS.map(c => { const a = d.answers.find(x => x.claim === c.id); if (!a) return ''; return `<tr><td>${c.claim}</td><td>${this.V[a.said]}</td><td>${pill(c.v)}</td><td>${a.right ? 'Right' : 'Not right'}</td></tr>`; }).join('');
    return `<div class="block"><h3>Every claim, your answer, and what the later studies found</h3><div class="table-wrap"><table><tr><th>The claim</th><th>You said</th><th>The later studies</th><th></th></tr>${rows}</table></div>
      <div class="reading"><p><strong>What this means for you.</strong> A claim can be in a famous book, a TED talk and a thousand videos, and still be wrong. Before you change your day because of a claim, ask one question: "Did someone else test it again, and did they find the same thing?"</p>
      <p>The Guide tab has the study behind every answer.</p></div></div>`;
  },
  guide: ''
};
GAME.guide = `
  <section><h2>What the game was about</h2>
    <p>For the last fifteen years, researchers have been doing famous studies again, with more people and with the plan written down in advance. Many results came out the same. Some came out much smaller, and some went away. This game takes twelve claims about time and work and tells you what happened to each.</p></section>
  <section><h2>The twelve claims and the studies behind each answer</h2>
    <div>${GAME.CLAIMS.map(c => `<div class="status-row"><b>${GAME.V[c.v]}</b><span><b>"${c.claim}"</b><br>${c.why}</span></div>`).join('')}</div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Ego depletion: Hagger and others (2016), <em>Perspectives on Psychological Science</em>; Vohs and others (2021), <em>Psychological Science</em>; Dang and others (2021), <em>Social Psychological and Personality Science</em>. Abstracts only.</li>
      <li>Phone on the desk: Ward and others (2017), read in full; Ruiz Pardo and Minda (2022), read in full as a preprint; Hartanto and others (2024), <em>Technology, Mind, and Behavior</em>, read in full.</li>
      <li>Interruptions: Mark, Gonzalez and Harris (2005), CHI conference, read in full.</li>
      <li>Breaks: Albulescu and others (2022), <em>PLOS ONE</em>, read in full; Smits, Wenzel and de Bruin (2025), <em>Behavioral Sciences</em>, abstract.</li>
      <li>Sleep: Van Dongen and others (2003), abstract; Lim and Dinges (2010), read in full.</li>
      <li>Practice: Macnamara and Maitra (2019), <em>Royal Society Open Science</em>, read in full; Macnamara, Hambrick and Oswald (2014), abstract.</li>
      <li>Deadlines: Ariely and Wertenbroch (2002), <em>Psychological Science, 13</em>, 219–224, read in full; the PubMed record marks it as retracted (notice of 2 September 2026). Hyndman and Bisin (2026), <em>Psychological Science, 37</em>, 557–571, read as the authors' preprint. Bisin and Hyndman (2020), <em>Games and Economic Behavior</em>, read in full.</li>
      <li>Marshmallow: Watts, Duncan and Quan (2018), <em>Psychological Science</em>, read in full; Benjamin and others (2020), abstract.</li>
      <li>Time-management course: Häfner and Stock (2010), abstract; Aeon, Faber and Panaccio (2021), <em>PLOS ONE</em>, read in full.</li>
      <li>Zeigarnik: Ghibellini and Meier (2025), <em>Humanities and Social Sciences Communications</em>, abstract only.</li>
      <li>Task switching and reminders: see the Guide of those two games.</li>
    </ul></section>`;
