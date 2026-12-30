/* Reading and Notes Lab — game: A lecture and your phone.
   Notes and a quiz with and without messages to answer (Kuznekoff & Titsworth 2013).
   The two lectures, the messages and the questions are the lab's own. */
const GAME = {
  id: 'rn-messages',
  title: 'A lecture and your phone',
  kind: 'Take notes, then answer questions',
  time: 'About 7 minutes',
  needs: 'A keyboard helps',
  does: 'Two short lectures come on the screen one sentence at a time. You take notes on both. In one of them, a friend sends you messages and you have to answer each one.',
  card: 'Take notes on two short lectures. In one of them a friend sends you messages, and you have to answer each one.',
  steps: [
    'A lecture comes one sentence at a time. A sentence that has gone does not come back.',
    'You type your notes in the box under the lecture while it runs.',
    'In one lecture, messages from a friend appear. Type a short reply to each one before it goes away.',
    'After each lecture you answer six questions from memory. Then you check your notes against a list of twelve details.'
  ],
  WPM: 150, HOLD: 12, AT: [7, 25, 43, 61],
  css: `.lec{background:var(--ground);border:1px solid var(--hairline);border-radius:8px;padding:16px 18px;min-height:150px;display:flex;flex-direction:column;justify-content:flex-end;gap:10px;max-width:72ch}
.lec p{max-width:none;margin:0}
.lec-prev{font-size:15px;line-height:1.5;color:var(--muted);opacity:.55}
.lec-now{font-size:20px;line-height:1.45;color:var(--ink);font-weight:500}
.chat-slot{min-height:118px;max-width:72ch}
.chat{border:1.5px solid var(--border-emphasis-brand-default);background:var(--accent-soft);border-radius:12px;padding:12px 14px;display:flex;flex-direction:column;gap:8px}
.chat-from{font-size:12px;font-weight:650;color:var(--accent-ink);letter-spacing:.4px}
.chat-msg{font-size:16px;line-height:1.4;color:var(--ink)}
.chat-row{display:flex;gap:8px}
.chat-row input{flex:1 1 auto;min-width:0;font:inherit;font-size:16px;min-height:40px;padding:6px 12px;border:1px solid var(--hairline-2);border-radius:8px;background:var(--ground);color:var(--ink);outline:0}
.chat-row input:focus{border-color:var(--border-emphasis-brand-default)}
.chat-row .btn{min-height:40px}
.my-notes{white-space:pre-wrap}`,
  MSG: [
    'Where are you? Are you coming to the canteen after class?',
    'Did you finish the maths assignment? When do we have to give it in?',
    'We are going for a movie on Saturday. Which one do you want to see?',
    'What did you eat this morning? I had nothing and I am very hungry.',
    'Do you have the notes from yesterday? Can you send me a photo?',
    'Which bus are you taking home today?'
  ],
  L: {
    station: {
      title: 'The International Space Station',
      lines: [
        'The International Space Station goes around the Earth at a height of about 400 kilometres.',
        'It moves at about 28,000 kilometres an hour.',
        'So it goes once around the Earth in about 90 minutes.',
        'The crew sees about 16 sunrises every day.',
        'The first part of the station was called Zarya, and it was sent up in 1998.',
        'People have lived on the station without a break since November 2000.',
        'It was built by the United States, Russia, Europe, Japan and Canada together.',
        'The station is about as large as a football field.',
        'It weighs about 420 tonnes.',
        'Nothing has weight inside, so the crew sleep in bags that are tied to the wall.',
        'Almost all the water is used again. Sweat and urine are cleaned and become drinking water.',
        'Without weight, bones and muscles get weak. So each person exercises for about two hours every day.'
      ],
      details: ['It is about 400 kilometres above the Earth', 'It moves at about 28,000 kilometres an hour', 'One trip around the Earth takes about 90 minutes', 'The crew sees about 16 sunrises a day', 'The first part was called Zarya and went up in 1998', 'People have lived there without a break since November 2000', 'Built by the United States, Russia, Europe, Japan and Canada', 'It is about as large as a football field', 'It weighs about 420 tonnes', 'The crew sleep in bags tied to the wall', 'Sweat and urine are cleaned and become drinking water', 'Each person exercises for about two hours a day'],
      qs: [
        { id: 's1', q: 'How high above the Earth does the station fly?', options: ['About 400 kilometres', 'About 100 kilometres', 'About 4,000 kilometres', 'About 36,000 kilometres'], right: 0 },
        { id: 's2', q: 'How long does one trip around the Earth take?', options: ['About 90 minutes', 'About 45 minutes', 'About 12 hours', 'About 24 hours'], right: 0 },
        { id: 's3', q: 'What was the first part of the station called?', options: ['Zarya', 'Mir', 'Skylab', 'Soyuz'], right: 0 },
        { id: 's4', q: 'How do the crew sleep?', options: ['In bags tied to the wall', 'In beds with belts', 'Floating free in the middle of a room', 'In a room that spins'], right: 0 },
        { id: 's5', q: 'Where does much of the drinking water come from?', options: ['From sweat and urine that are cleaned', 'From ice collected outside the station', 'From a tank that is never refilled', 'From the fuel of the engines'], right: 0 },
        { id: 's6', q: 'How long does each person exercise every day?', options: ['About two hours', 'About half an hour', 'About one hour', 'About four hours'], right: 0 }
      ]
    },
    bees: {
      title: 'How honeybees live',
      lines: [
        'A honeybee colony has one queen, and she is the mother of almost every bee in it.',
        'In summer she can lay more than 1,500 eggs in one day.',
        'The workers are all female. They build, clean, guard and collect food.',
        'The males are called drones, and they do no work in the hive.',
        'A worker that is born in summer lives for only about six weeks.',
        'When a worker finds flowers, she tells the others with a dance.',
        'She runs in a straight line and shakes her body. Then she circles back and does it again.',
        'The angle of the line shows the direction of the flowers, measured from the sun.',
        'The time she spends shaking shows how far away the flowers are.',
        'Karl von Frisch worked this out, and he got a Nobel Prize for it in 1973.',
        'Bees keep the middle of the hive at about 35 degrees, in summer and in winter.',
        'Bees can see ultraviolet light, but they cannot see red.'
      ],
      details: ['A colony has one queen, the mother of almost every bee', 'In summer she can lay more than 1,500 eggs in a day', 'The workers are all female', 'The males are called drones and do no work', 'A summer worker lives for about six weeks', 'A worker tells the others about flowers with a dance', 'She runs in a straight line and shakes her body', 'The angle of the line shows the direction, measured from the sun', 'The time she spends shaking shows the distance', 'Karl von Frisch worked it out and got a Nobel Prize in 1973', 'The middle of the hive is kept at about 35 degrees', 'Bees see ultraviolet light but not red'],
      qs: [
        { id: 'b1', q: 'How long does a worker bee that is born in summer live?', options: ['About six weeks', 'About six days', 'About six months', 'About two years'], right: 0 },
        { id: 'b2', q: 'In the dance, what shows the direction of the flowers?', options: ['The angle of the straight line', 'The speed of the dance', 'The sound of the wings', 'The number of circles'], right: 0 },
        { id: 'b3', q: 'In the dance, what shows how far away the flowers are?', options: ['The time she spends shaking', 'The angle of the straight line', 'The number of bees that watch', 'The size of the circles'], right: 0 },
        { id: 'b4', q: 'Who worked out what the dance means?', options: ['Karl von Frisch', 'Charles Darwin', 'Gregor Mendel', 'Louis Pasteur'], right: 0 },
        { id: 'b5', q: 'At what temperature do bees keep the middle of the hive?', options: ['About 35 degrees', 'About 15 degrees', 'About 25 degrees', 'About 45 degrees'], right: 0 },
        { id: 'b6', q: 'Which colour can bees not see?', options: ['Red', 'Blue', 'Yellow', 'Green'], right: 0 }
      ]
    }
  },
  /* a lecture, one sentence at a time, with a notes box. With msgs, a friend's messages appear and must be answered.
     Returns { notes, sent, answered }. */
  async lecture(g, L, label, msgs, p0, p1) {
    const ms = s => Math.max(2600, s.split(/\s+/).length / this.WPM * 60000);
    g.html(`<div class="q-eyebrow">${label}</div><h2 class="q-title">${L.title}</h2>
      <div class="lec" aria-live="polite"><p class="lec-prev" id="lecPrev">&nbsp;</p><p class="lec-now" id="lecNow">&nbsp;</p></div>
      ${msgs ? `<div class="chat-slot"><div class="chat" id="chat" hidden><div class="chat-from">Message from your friend Rohan</div><div class="chat-msg" id="chatMsg"></div><div class="chat-row"><input id="chatIn" maxlength="80" autocomplete="off" placeholder="Type a reply"><button class="btn" id="chatSend" type="button">Send</button></div><div class="timebar"><i id="chatBar"></i></div></div></div>` : ''}
      <textarea class="write" id="lecNotes" rows="5" placeholder="Type your notes here while the lecture runs" autocomplete="off" spellcheck="false"></textarea>
      <p class="q-note">${msgs ? 'Answer every message before its bar runs out. Keep taking notes.' : 'No messages in this lecture. Short notes are fine.'}</p>`);
    const box = $('#lecNotes'); box.focus();
    let sent = 0, answered = 0, open = false, timer = 0;
    const chat = $('#chat'), inp = $('#chatIn');
    const close = ok => { if (!open) return; open = false; if (timer) g.cancel(timer); timer = 0; if (ok) answered++; chat.hidden = true; inp.value = ''; };
    const send = () => { if (open && inp.value.trim().length >= 2) close(true); };
    if (msgs) {
      $('#chatSend').addEventListener('click', send);
      inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); send(); } });
      this.AT.forEach((sec, i) => g.later(() => {
        if (open) close(false);
        open = true; sent++; $('#chatMsg').textContent = msgs[i]; chat.hidden = false;
        const bar = $('#chatBar'); bar.style.transition = 'none'; bar.style.width = '100%'; void bar.offsetWidth; bar.style.transition = `width ${this.HOLD * 1000}ms linear`; bar.style.width = '0%';
        timer = g.later(() => { timer = 0; close(false); }, this.HOLD * 1000);
      }, sec * 1000));
    }
    g.bot = () => { if (!box.value) box.value = 'notes typed by the test bot'; if (open && Math.random() < 0.9) { inp.value = 'ok later'; send(); } };
    let prev = '';
    for (let i = 0; i < L.lines.length; i++) {
      $('#lecPrev').textContent = prev || '\u00a0'; $('#lecNow').textContent = L.lines[i]; prev = L.lines[i];
      g.progress(p0 + (p1 - p0) * i / L.lines.length);
      await g.wait(ms(L.lines[i]));
    }
    $('#lecPrev').textContent = prev; $('#lecNow').textContent = 'The lecture is over. Finish the line you are writing.';
    await g.wait(4000);
    close(false);
    g.bot = null;
    return { notes: box.value.trim(), sent, answered };
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two lectures, and you take notes on both', body: `<p>Each lecture is a little over one minute long. It comes one sentence at a time, at the speed of a teacher who is speaking. You cannot go back.</p><p>Type notes in the box under the lecture, the way you would in class. After each lecture there are six questions.</p><p>In one of the two lectures your friend Rohan will send you messages. Type a short reply to each one and press Send. You have ${this.HOLD} seconds for each reply.</p>`, btn: 'Go on' });
    const order = shuffle(['station', 'bees']), withMsg = pick(order), out = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], L = this.L[k], has = k === withMsg, base = i * 0.5;
      g.status(`Lecture ${i + 1} of 2`);
      await g.say({ eyebrow: `Lecture ${i + 1} of 2`, title: has ? 'In this lecture Rohan will message you' : 'In this lecture there are no messages', body: has ? '<p>Answer every message. A reply of two or three words is enough. Keep taking notes on the lecture.</p>' : '<p>Your phone is away. Take notes on the lecture.</p>', btn: `Start lecture ${i + 1}` });
      await g.countdown(`Lecture ${i + 1} of 2`);
      const r = await this.lecture(g, L, `Lecture ${i + 1} of 2`, has ? shuffle(this.MSG).slice(0, this.AT.length) : null, base, base + 0.28);
      g.status(`Questions on lecture ${i + 1}`);
      const q = await g.questions(shuffle(L.qs), { label: 'Question', progress: [base + 0.28, base + 0.42] });
      const t = await g.tick({ eyebrow: `Lecture ${i + 1} of 2 · check your notes`, title: 'Tick every detail that is in your notes', body: '<p>Tick a detail only when your notes have it, in any words. Be strict with yourself.</p>', keep: `<h4>Your notes</h4><p class="my-notes">${r.notes ? esc(r.notes) : '(You wrote no notes in this lecture.)'}</p>`, items: L.details, btn: 'Done' });
      out[k] = { quiz: q.filter(x => x.right).length, details: t.filter(Boolean).length, sent: r.sent, answered: r.answered, position: i + 1 };
    }
    const a = out[withMsg], b = out[withMsg === 'station' ? 'bees' : 'station'];
    return { lectureWithMessages: withMsg, detailsWithMessages: a.details, detailsNoMessages: b.details, quizWithMessages: a.quiz, quizNoMessages: b.quiz, messagesSent: a.sent, messagesAnswered: a.answered, messagesCame: a.position === 1 ? 'first' : 'second' };
  },
  verdict(d) {
    const worse = d.detailsWithMessages + d.quizWithMessages < d.detailsNoMessages + d.quizNoMessages;
    return { showed: worse, line: `With messages, your notes had ${d.detailsWithMessages} of 12 details and you got ${d.quizWithMessages} of 6 questions right. Without messages it was ${d.detailsNoMessages} of 12 and ${d.quizNoMessages} of 6.` };
  },
  result(d) {
    const pc = v => Math.round(v * 100) + '%', name = this.L[d.lectureWithMessages].title;
    return `
    <div class="block"><h3>The share of the details that reached your notes</h3>
      ${vsBars([
        { label: 'No messages', you: d.detailsNoMessages / 12, pub: 25.05 / 76, max: 1, fmt: pc },
        { label: 'With messages', you: d.detailsWithMessages / 12, pub: 15.5 / 76, max: 1, fmt: pc }
      ], { pub: 'Kuznekoff and Titsworth (2013), 19 and 14 students, of 76 details' })}
    </div>
    <div class="block"><h3>The share of the questions you got right</h3>
      ${vsBars([
        { label: 'No messages', you: d.quizNoMessages / 6, pub: 10.58 / 16, max: 1, fmt: pc },
        { label: 'With messages', you: d.quizWithMessages / 6, pub: 8.43 / 16, max: 1, fmt: pc }
      ], { pub: 'The same study, of 16 questions' })}
      <div class="reading">
        <p>Rohan sent you ${d.messagesSent} messages during the lecture "${name}", which came ${d.messagesCame}. You answered ${d.messagesAnswered} of them. The other lecture had no messages.</p>
        <p>Look at the grey bar for "No messages" in the first chart. Students who were left in peace still wrote down only about a third of the details. Notes are never complete. With a message about every 30 seconds, the share dropped to about a fifth.</p>
        <p>You can't write a reply and listen at the same moment. Each reply takes a few seconds, and the lecture does not wait. What the teacher said in those seconds is not in your notes, and you can't revise something that is not in your notes.</p>
        <p><strong>What this means for your notes.</strong> Keep the phone in your bag in class, on silent. Don't keep it on the desk with the screen down, because you will still pick it up. If you have to answer something, do it in the break.</p>
        <p>Your two lectures were different, and each had only six questions. So one result from one person can go either way. In the study, the result is the average of a group.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You took notes on two lectures. During one of them you had to answer messages that had nothing to do with the lecture. We wanted to see what that does to your notes and to what you remember.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Kuznekoff and Titsworth (2013)</b> showed a 12-minute video lecture to 47 students in three groups. One group put their phones away. One group got a text message about every 60 seconds and had to answer it. One group got a message about every 30 seconds.</li>
      <li>The group with no phone wrote down 25.05 of the 76 details in the lecture. The group with a message every 30 seconds wrote down 15.50.</li>
      <li>On a test of 16 questions with choices, the group with no phone got 10.58 right and the group with a message every 30 seconds got 8.43. When they wrote down everything they could remember, they scored 12.84 against 6.21.</li>
      <li>The group with one message a minute was in the middle on every measure (20.36 details, 9.50 questions). The difference from the group with no phone was too small to be sure of.</li>
      <li>Students with fuller notes scored higher: the link between details in the notes and the test score was 0.36 on a scale where 0 is no link and 1 is a perfect link.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>Yes. The same researchers did it again with 145 students (Kuznekoff, Munz and Titsworth, 2015). Messages that had nothing to do with the lecture, or that came very often, hurt learning. Messages about the lecture itself did not. Flanigan and Titsworth (2020) found the same harm, and it was larger for students who typed their notes on a laptop.</span></div>
      <div class="status-row"><b>Challenged</b><span>Not the direction. But the groups in the first study were small (19, 14 and 14 students), and its test with choices was not a very steady measure. A few messages in a lecture did not clearly hurt. Many messages did.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It held up. Answering messages that have nothing to do with the lecture, again and again, costs you notes and marks.</span></div>
    </div></section>
  <section><h2>More results about screens and notes in class</h2>
    <ul>
      <li><b>Other things on your laptop.</b> In Sana, Weston and Cepeda (2013), 20 students who did other small jobs on a laptop during a 45-minute lecture got 0.55 of the test questions right. 20 students who only took notes got 0.66.</li>
      <li><b>A whole course.</b> At the United States Military Academy, classes were chosen by chance to allow laptops and tablets or to forbid them. In the classes that allowed them, the final exam score was lower by 0.18 of the usual spread between students (Carter, Greenberg and Walker, 2017). That is a small drop, but it is from a real course.</li>
      <li><b>A phone that only lies on the desk.</b> One well-known study said that a silent phone on your desk lowers your thinking even when you don't touch it. When other researchers did that study again, they did not find it. So the harm comes from using the phone.</li>
      <li><b>How much of a lecture reaches the notes.</b> Reviews of many studies say that students write down about a third of the ideas in a lecture. They catch most of the main ideas and most of what is on the board, and they lose most of the spoken detail (Kiewra, Colliot and Lu, 2018; Williams and Eggert, 2002).</li>
    </ul></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Kuznekoff, J. H., and Titsworth, S. (2013). The impact of mobile phone usage on student learning. <em>Communication Education, 62</em>(3), 233–252. Read in full. The shares in the charts (33% and 20% of the details, 66% and 53% of the questions) are our own division of its group averages by 76 and by 16.</li>
      <li>Kuznekoff, J. H., Munz, S., and Titsworth, S. (2015). <em>Communication Education, 64</em>(3), 344–365. Not opened. Seen only in a summary.</li>
      <li>Flanigan, A. E., and Titsworth, S. (2020). <em>Instructional Science.</em> Abstract only.</li>
      <li>Sana, F., Weston, T., and Cepeda, N. J. (2013). <em>Computers and Education, 62</em>, 24–31. Read in full. Carter, S. P., Greenberg, K., and Walker, M. S. (2017). <em>Economics of Education Review, 56</em>, 118–132. Read in full (726 students in 50 classes).</li>
      <li>The phone that only lies on the desk: Ward and others (2017), and the repeat by Ruiz Pardo and Minda (2022). Seen only in summaries.</li>
      <li>Kiewra, K. A., Colliot, T., and Lu, J. (2018). Note this. <em>IDEA Paper 73.</em> Read in full. Williams, R. L., and Eggert, A. C. (2002). <em>Journal of General Education, 51</em>(3). Read in full.</li>
      <li>The two lectures, the twelve details and six questions for each, the messages, and the timing (four messages in about 75 seconds, 12 seconds to reply) are the lab's own. Our messages come more often than in the study. You mark your own notes, so your count is not as exact as in the study, where a trained person marked every sheet.</li>
    </ul></section>`
};
