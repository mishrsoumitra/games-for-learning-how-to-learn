/* Reading and Notes Lab — game: How well do you know how it works?
   Rate your understanding, explain one thing step by step, rate again
   (Rozenblit & Keil 2002; Meyers et al. 2023; Crawford & Ruscio 2021). */
const GAME = {
  id: 'rn-how-it-works',
  title: 'How well do you know how it works?',
  kind: 'Rate, write, rate again',
  time: 'About 4 minutes',
  does: 'You say how well you understand five things that you use or see every week. Then you write about one of them. Then you rate all five again.',
  card: 'Say how well you understand five everyday things. Write about one of them. Then rate all five again.',
  steps: [
    'For each of five everyday things, you say how well you understand how it works, from 1 to 7.',
    'We pick one of the five. You get 90 seconds to write about it.',
    'You rate all five again.'
  ],
  WRITE: 90,
  ITEMS: [
    { k: 'zip', name: 'a zip', how: 'A zip has two rows of teeth. Each tooth has a small bump on top and a hollow underneath. The slider is a Y-shaped channel. When you pull it up, it pushes the two rows together at an angle, so that the bump of each tooth drops into the hollow of the tooth above it on the other side. When you pull it down, a wedge in the middle of the slider pushes the teeth apart again.' },
    { k: 'flush', name: 'the flush tank of a toilet', how: 'The handle or button lifts a valve at the bottom of the tank. The water falls into the bowl by its own weight. This sudden rush fills the bent pipe behind the bowl and starts a siphon, which pulls the water and the waste out. When the tank is empty the valve falls shut. A float has dropped with the water level, and this has opened the inlet. Water comes in until the float rises and shuts the inlet again.' },
    { k: 'pen', name: 'a ballpoint pen', how: 'The tip holds a very small metal ball in a socket, and the ball is free to turn. Behind it is a tube of thick ink. When you move the pen on paper, the ball rolls. Its back picks up ink from the tube, and as it turns it puts that ink on the paper. The ball also closes the end of the tube, so the ink does not dry or run out. Gravity and the narrow tube keep the ink against the ball.' },
    { k: 'cooker', name: 'a pressure cooker', how: 'A rubber ring seals the lid. When the water boils, the steam cannot get out, so the pressure inside rises. At a higher pressure, water boils at a higher temperature: about 120 °C in place of 100 °C. The hotter water and steam cook the food faster. The weight on top is lifted when the pressure goes above a set limit. It lets some steam out, which is the whistle, and so the pressure stays steady.' },
    { k: 'gears', name: 'the gears of a bicycle', how: 'The chain joins the toothed wheel at the pedals to one of several toothed wheels on the back wheel. The gear lever moves the chain sideways onto a back wheel of another size. One turn of the pedals pulls the same length of chain every time. On a small toothed wheel at the back, that length turns the back wheel more times: you go far for each turn, and it is hard to push. On a large one it turns the back wheel fewer times: you go less far, and it is easy, which is what you need on a climb.' }
  ],
  async rateAll(g, label, base) {
    const out = {};
    for (let i = 0; i < this.ITEMS.length; i++) {
      const it = this.ITEMS[i]; g.progress(base + 0.06 * i);
      out[it.k] = await g.rate({ eyebrow: `${label} · ${i + 1} of ${this.ITEMS.length}`, title: `How well do you understand how ${it.name} works?`, loLabel: '1 = I only know what it is for', hiLabel: '7 = I could explain every part' });
    }
    return out;
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Five things you use or see every week', body: '<p>For each one, say how well you understand how it works. A 7 means you know it like the person who designed it. A 1 means you know what it is for and nothing more.</p><p>Answer quickly. Go with your first feeling.</p>', btn: 'Show me the first one' });
    g.status('First rating');
    const before = await this.rateAll(g, 'First rating', 0);
    const it = pick(this.ITEMS);
    g.status('Write'); g.progress(0.4);
    const w = await g.write({ eyebrow: 'Now write', title: `Explain how ${it.name} works, step by step`, body: `<p>Write it for a younger student who has never thought about it. Start from what the person does, and say what each part does next and why, with no step left out. You have ${this.WRITE} seconds.</p>`, secs: this.WRITE, rows: 8, minChars: 40, err: 'Write at least two full lines before you go on.', btn: 'I have written all I can' });
    await g.say({ eyebrow: 'Rate again', title: 'Now rate all five again', body: '<p>Use the same scale. You can give the same numbers as before, or different ones.</p>', btn: 'Go on' });
    g.status('Second rating');
    const after = await this.rateAll(g, 'Second rating', 0.55);
    const others = this.ITEMS.filter(x => x.k !== it.k).map(x => x.k);
    return { explained: it.k, before: before[it.k], after: after[it.k], othersBefore: round(avg(others.map(k => before[k])), 2), othersAfter: round(avg(others.map(k => after[k])), 2), wrote: w.text };
  },
  verdict(d) {
    const it = this.ITEMS.find(x => x.k === d.explained);
    return { showed: d.after < d.before, line: `Before you wrote, you rated your understanding of ${it.name} at ${d.before} of 7. After you wrote, you rated it at ${d.after}.` };
  },
  result(d) {
    const it = this.ITEMS.find(x => x.k === d.explained), f = v => round(v, 1) + ' of 7';
    return `
    <div class="block"><h3>Your ratings before and after you wrote</h3>
      ${vsBars([
        { label: `${it.name}, before`, you: d.before, max: 7, fmt: f },
        { label: `${it.name}, after`, you: d.after, max: 7, fmt: f },
        { label: 'The other four, before', you: d.othersBefore, max: 7, fmt: f },
        { label: 'The other four, after', you: d.othersAfter, max: 7, fmt: f }
      ], { pub: false })}
      <div class="reading">
        <p>${d.after < d.before ? 'Your rating went down after you tried to explain it.' : d.after === d.before ? 'Your rating stayed the same after you explained it.' : 'Your rating went up after you explained it.'} We show no grey bars, because we did not see the average ratings of the published studies, only that the drop was found.</p>
        <p>You use ${it.name} without thinking, so it feels familiar. Familiar feels like understood. Writing each step is the test: at some step most people find that they don't know what happens next.</p>
      </div></div>
    <div class="block"><h3>What you wrote, and how it works</h3>
      <div class="reading">
        <p><strong>You wrote:</strong> ${esc(d.wrote || '').replace(/\n/g, '<br>')}</p>
        <p><strong>How it works:</strong> ${it.how}</p>
        <p><strong>What this means for your reading.</strong> A page that you have just read feels understood in the same way. So test it in the same way. Close the book and explain the idea step by step, aloud or on paper, as if to a student one year below you. The step where you get stuck is the part to read again.</p>
        <p>One caution. In the studies, ratings also went down a little in people who explained nothing and only rated twice. So a part of any drop comes from being asked a second time.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You rated how well you understand five everyday things. Then you had to explain one of them step by step, and you rated them again. We wanted to see if your rating of your own understanding falls once you try to explain.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Rozenblit and Keil (2002)</b> ran twelve studies. People rated how well they understood things such as a zip, a flush toilet and a helicopter. After they had to write a step-by-step explanation, they rated their understanding lower. The authors called this the illusion of explanatory depth (a fancy name for "I thought I understood how it works").</li>
      <li><b>Meyers and others (2023)</b> repeated it in three studies that were planned in advance, with 240, 327 and 264 people. The ratings fell after explaining in all three.</li>
      <li><b>Crawford and Ruscio (2021)</b> found the same for political policies, in three planned samples of 306, 405 and 343 people: after people explained how a policy works, they said they understood it less.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes, by independent groups, in studies planned in advance. We did not find one large repeat run in many laboratories at once.</span></div>
      <div class="status-row"><b>Challenged</b><span>In part. Meyers and others found that ratings also fell in people who explained nothing, and in people who explained a different thing. The fall for people who explained was about double. So some of the effect is general overconfidence that goes down when you are asked twice. A related claim, that explaining a policy makes people less extreme in politics, did not hold up when it was tested again.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up: people rate their understanding lower after they try to explain. The part that is due to the explaining itself is small.</span></div>
    </div></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Rozenblit, L., and Keil, F. (2002). The misunderstood limits of folk science: an illusion of explanatory depth. <em>Cognitive Science, 26</em>, 521–562. Abstract only.</li>
      <li>Meyers, E. A., Gretton, J. D., Budge, J. R. C., Fugelsang, J. A., and Koehler, D. J. (2023). Broad effects of shallow understanding. <em>Judgment and Decision Making, 18</em>, e24. Read in full, except the table of average ratings, which did not load.</li>
      <li>Crawford, J. T., and Ruscio, J. (2021). <em>Psychological Science, 32</em>, 611–621. Abstract only.</li>
      <li>The five things, the 90 seconds and the short explanations of how each thing works are the lab's own.</li>
    </ul></section>`
};
