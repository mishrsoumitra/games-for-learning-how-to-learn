/* Reading and Notes Lab — game: Two short passages.
   A title before a vague passage against no title (Bransford & Johnson 1972; Long & Spooner 2010).
   The two passages are the lab's own, written in the manner of the 1972 ones. */
const GAME = {
  id: 'rn-title-first',
  title: 'Two short passages',
  kind: 'Read, then write what you remember',
  time: 'About 5 minutes',
  does: 'You read two short passages for 45 seconds each. After each one you say how well you understood it, and you write down everything you remember.',
  card: 'Read two short passages for 45 seconds each. Say how well you understood each one, and write down what you remember.',
  steps: [
    'A passage stays on the screen for 45 seconds. Read it as many times as you like in that time.',
    'You rate how well you understood it, from 1 to 7.',
    'You get one minute to write down everything you remember from it.',
    'At the end you check your own writing against a list of the ideas in each passage.'
  ],
  READ: 45, WRITE: 60,
  P: {
    tea: {
      title: 'Making tea with milk',
      text: 'First the liquid goes in, and then you wait. Nothing should be added before the surface starts to move. The dark grains go in next, and not too many, or the result will be bitter. Some people add a crushed root at this point, and some add small green pods. After a minute the white liquid is poured in and the colour changes. Now you must watch closely, because it can rise very fast and spill over the edge. When it rises, lower the heat or lift it away. Let it rise two or three times. The sweet grains can go in now or later, as each person likes. In the end everything is poured through a mesh, and what stays behind in the mesh is thrown away.',
      ideas: ['The liquid goes in first, and you wait', 'Add nothing until the surface starts to move', 'The dark grains go in next, and not too many, or it turns bitter', 'Some people add a crushed root or small green pods', 'The white liquid is poured in and the colour changes', 'Watch closely, because it can rise fast and spill over', 'When it rises, lower the heat or lift it away', 'Let it rise two or three times', 'The sweet grains can go in now or later', 'Everything is poured through a mesh, and what stays in the mesh is thrown away']
    },
    ticket: {
      title: 'Booking a train ticket at the last minute, online',
      text: 'You must be ready before the hour, because everything opens at one fixed time and is over in a few minutes. Keep the names and the ages typed out somewhere, so that you only have to paste them. Sign in a few minutes early, but not too early, or you will be thrown out and have to start again. At the exact moment, choose the day and the two places and press the button. A picture with bent letters will appear, and you have to type what it shows. Do not go back to the earlier page, because you will lose your place. Pay with the fastest method you have, because a slow one fails at the last step. If the number on the screen has already dropped to zero, you get a place in a line and you can only hope. A message on your phone tells you that it worked.',
      ideas: ['Be ready before the hour, because it opens at one fixed time', 'It is over in a few minutes', 'Keep the names and ages typed out, so that you only paste them', 'Sign in a few minutes early, but not too early, or you are thrown out', 'At the exact moment, choose the day and the two places and press the button', 'A picture with bent letters appears, and you type what it shows', 'Do not go back to the earlier page, or you lose your place', 'Pay with the fastest method, because a slow one fails at the last step', 'If the number has dropped to zero, you get a place in a line', 'A message on your phone tells you that it worked']
    }
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two passages, 45 seconds each', body: `<p>Each passage describes something that people do. Read it carefully. It stays on the screen for ${this.READ} seconds and then it goes away.</p><p>After each passage you rate how well you understood it, and you write down what you remember. You don't need the exact words. The ideas are enough.</p>`, btn: 'Show me the first passage' });
    const order = shuffle(['tea', 'ticket']), titled = pick(order), out = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], p = this.P[k], has = k === titled;
      g.status(`Passage ${i + 1} of 2`); g.progress(i * 0.4);
      await g.say({ eyebrow: `Passage ${i + 1} of 2`, title: has ? `This passage is about: ${p.title.toLowerCase()}` : 'This passage comes without a title', body: has ? '<p>Keep that in mind while you read.</p>' : '<p>Read it as it is.</p>', btn: 'Start reading' });
      await g.read({ eyebrow: has ? p.title : `Passage ${i + 1}`, text: `<p>${p.text}</p>`, secs: this.READ });
      const rating = await g.rate({ eyebrow: `Passage ${i + 1} of 2`, title: 'How well did you understand that passage?', loLabel: '1 = I could not follow it', hiLabel: '7 = I followed all of it' });
      const w = await g.write({ eyebrow: `Passage ${i + 1} of 2`, title: 'Write down everything you remember from it', body: `<p>You have ${this.WRITE} seconds. Short lines are fine.</p>`, secs: this.WRITE, rows: 7, btn: 'I can\'t remember any more' });
      out[k] = { rating, text: w.text, titled: has, position: i + 1 };
    }
    g.status('Check your own writing'); g.progress(0.8);
    await g.say({ eyebrow: 'Now you check your own writing', title: 'What the two passages were about', body: `<p>One passage was about <b>${this.P.tea.title.toLowerCase()}</b>. The other was about <b>${this.P.ticket.title.toLowerCase()}</b>.</p><p>You will see what you wrote, with a list of the ten ideas in the passage. Tick an idea when your writing has it, in any words. Be strict with yourself. Nobody else sees this.</p>`, btn: 'Check the first one' });
    for (const k of order) {
      const p = this.P[k];
      const t = await g.tick({ eyebrow: p.title, title: 'Tick every idea that is in what you wrote', keep: `<h4>What you wrote</h4><p>${out[k].text ? esc(out[k].text).replace(/\n/g, '<br>') : '(You wrote nothing.)'}</p>`, items: p.ideas, btn: 'Done' });
      out[k].got = t.filter(Boolean).length;
    }
    const a = out[titled], b = out[titled === 'tea' ? 'ticket' : 'tea'];
    return { withTitle: titled, ideasWithTitle: a.got, ideasNoTitle: b.got, ratingWithTitle: a.rating, ratingNoTitle: b.rating, titledCame: a.position === 1 ? 'first' : 'second', wroteWithTitle: a.text, wroteNoTitle: b.text };
  },
  verdict(d) {
    return { showed: d.ideasWithTitle > d.ideasNoTitle, line: `You remembered ${d.ideasWithTitle} of 10 ideas from the passage with a title, and ${d.ideasNoTitle} of 10 from the passage without one.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', r7 = v => round(v, 1) + ' of 7';
    const name = this.P[d.withTitle].title.toLowerCase(), other = this.P[d.withTitle === 'tea' ? 'ticket' : 'tea'].title.toLowerCase();
    return `
    <div class="block"><h3>How much you remembered</h3>
      ${vsBars([
        { label: 'With the title first', you: d.ideasWithTitle / 10, pub: 0.59, max: 1, fmt: pc },
        { label: 'With no title', you: d.ideasNoTitle / 10, pub: 0.42, max: 1, fmt: pc }
      ], { pub: 'Long and Spooner (2010), 130 students, share of ideas recalled' })}
    </div>
    <div class="block"><h3>How well you said you understood it</h3>
      ${vsBars([
        { label: 'With the title first', you: d.ratingWithTitle, pub: 4.5, max: 7, fmt: r7 },
        { label: 'With no title', you: d.ratingNoTitle, pub: 2.29, max: 7, fmt: r7 }
      ], { pub: 'Bransford and Johnson (1972), 52 students who heard the passage once' })}
      <div class="reading">
        <p>You were told that one passage was about ${name}. You were told nothing about the other one, which was about ${other}. The passage with the title came ${d.titledCame}.</p>
        <p>Every word in both passages is a simple word. The grammar is simple too. What changes is what you already have in your head when you start. With the title, each sentence has a place to go. "The dark grains" become tea leaves. Without the title you can read every word and still not know what is happening.</p>
        <p><strong>What this means for your reading.</strong> Before you read a chapter, spend one minute to find out what it is about. Read the title, the headings and the summary at the end. Look at the pictures. Ask yourself what you already know about this topic. Then start on page one.</p>
        <p>Your two passages were different, and one of them may be closer to your own life. So one result from one person can go either way. In the studies, the result is the average of many people.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You read two passages that were written to be vague. Before one of them, we told you what it was about. Before the other, we told you nothing. We wanted to see if knowing the topic first changes how much you understand and how much you remember.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Bransford and Johnson (1972)</b> played a vague passage about washing clothes to 52 university students, once, from a tape. Students who heard the topic before the passage recalled 5.83 of its 18 ideas. Students who heard no topic recalled 2.82. Students who heard the topic after the passage recalled 2.65, which is no better than no topic at all. The ratings of understanding were 4.50, 2.29 and 2.12 out of 7.</li>
      <li>The same paper has three more experiments with other passages, and all of them came out the same way. In one, a picture shown before the passage raised recall from 3.60 to 8.00 of 14 ideas.</li>
      <li><b>Long and Spooner (2010)</b> used the same passages again in four experiments, with the text on a page and five minutes to study it. With a title or picture, students recalled .59 of the ideas, against .42 without (130 students). In the other three experiments it was .51 against .41, .52 against .42, and .60 against .44.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. Four times inside the 1972 paper, and four more times in 2010 with 699 students in all.</span></div>
      <div class="status-row"><b>Challenged</b><span>Nobody has reported that the effect is absent. But it is smaller when people read at their own pace than when they hear the passage once: about 1.3 times the recall, and not double. The finding that a title after the passage does not help comes only from the small groups of 1972. The 2010 study did not test it again.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Knowing the topic before you read helps you understand and remember.</span></div>
    </div></section>
  <section><h2>Two more results about what you know before you read</h2>
    <ul>
      <li><b>Knowing the subject matters a lot.</b> Schneider, Körkel and Weinert (1989) gave a story about a football match to children who knew football well and children who did not. The children who knew football remembered more, also when their general ability was low. You can try this on yourself in the game "Two matches".</li>
      <li><b>You need to know almost all the words.</b> Studies of people who read in a second language find that a reader needs to know about 95 to 98 of every 100 words in a text to understand it.</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Bransford, J. D., and Johnson, M. K. (1972). Contextual prerequisites for understanding: Some investigations of comprehension and recall. <em>Journal of Verbal Learning and Verbal Behavior, 11</em>, 717–726. Read in full (scanned author copy). The numbers are from its Tables 1 to 3.</li>
      <li>Long, D. L., and Spooner, A. (2010). Placing a text in context. <em>Psychonomic Bulletin and Review, 17</em>, 237–242. Read in full.</li>
      <li>Schneider, W., Körkel, J., and Weinert, F. E. (1989). <em>Journal of Educational Psychology, 81</em>, 306–312. Abstract only.</li>
      <li>The 95 to 98 words in 100: Hu and Nation (2000), Laufer and Ravenhorst-Kalovski (2010), Schmitt, Jiang and Grabe (2011). Seen as abstracts and summaries only.</li>
      <li>The two passages, the 45 seconds and the list of ten ideas for each passage are the lab's own. You mark your own writing, so your count is not as exact as the count in the studies, where a trained person marked every sheet.</li>
    </ul></section>`
};
