/* Reading and Notes Lab — game: A manual page and not enough time.
   Two pages of documentation, one with enough time and one with about half of it; questions on main ideas and on details
   (Duggan & Payne 2009, 2011). The two tools and their manual pages are made up by the lab. */
const GAME = {
  id: 'rn-half-the-time',
  title: 'A manual page and not enough time',
  kind: 'Read two manual pages, then questions',
  time: 'About 5 minutes',
  does: 'You read the manual page of two small computer tools. For one page you get enough time. For the other you get about half of that. After each page you answer six questions about it.',
  card: 'Read the manual page of two small computer tools. One page comes with enough time and one with about half of it. Six questions follow each page.',
  steps: [
    'A manual page appears, with a bar that shows how much time you have.',
    'When the time is over, the page goes away. You answer six questions about it from memory.',
    'Then you do the same with a second page. The time is not the same for the two pages.'
  ],
  FULL: 100, HALF: 45,
  DOCS: {
    pack: {
      name: 'packlite',
      html: `<h4>packlite: pack a folder into one file</h4>
<p><b>What it does.</b> packlite takes a folder and makes one file from it, called a pack. The pack is smaller than the folder, so it is quicker to send and it takes less space on a drive. packlite never changes or deletes the folder you give it. To get the folder back, you unpack the pack.</p>
<p><b>Basic use.</b> <code>packlite pack notes</code> makes the file <code>notes.plk</code> next to the folder. <code>packlite unpack notes.plk</code> builds the folder again.</p>
<p><b>How small the pack will be.</b> Text, program code and spreadsheets shrink a lot, often to a quarter of their size. Photos, videos and music hardly shrink at all, because these files are already compressed.</p>
<p><b>Options.</b></p>
<ul><li><code>--level 1</code> to <code>--level 9</code> sets how hard packlite tries. The default is 5. Level 9 gives the smallest pack, and it takes about four times as long as level 5.</li>
<li><code>--skip "*.tmp"</code> leaves out the files that match the pattern.</li>
<li><code>--split 100</code> cuts the pack into pieces of 100 MB each, for websites that limit the size of an upload.</li>
<li><code>--check</code> reads the pack again after packing and compares it with the folder.</li></ul>
<p><b>Warning.</b> A pack that was made with <code>--split</code> can be unpacked only when all its pieces are in the same folder. If one piece is missing, nothing can be recovered from the others.</p>
<p><b>Limits.</b> One file inside the folder can be at most 4 GB. Files with a name longer than 255 characters are skipped, and packlite lists them at the end.</p>
<p><b>If something goes wrong.</b> Error code 3 means that the drive is full. packlite then deletes the unfinished pack by itself.</p>`,
      qs: [
        { id: 'm1', kind: 'main', q: 'What does packlite do?', options: ['It makes one smaller file out of a folder', 'It copies a folder to a second drive', 'It finds and deletes files you don\'t need', 'It sends a folder to another computer'], right: 0 },
        { id: 'm2', kind: 'main', q: 'What happens to the folder that you give to packlite?', options: ['It stays as it is', 'It is deleted after packing', 'It is moved inside the pack', 'It is renamed'], right: 0 },
        { id: 'm3', kind: 'main', q: 'Which files hardly get smaller when they are packed?', options: ['Photos, videos and music', 'Text files', 'Program code', 'Spreadsheets'], right: 0 },
        { id: 'd1', kind: 'detail', q: 'What is the default level?', options: ['1', '3', '5', '9'], right: 2, fixed: true },
        { id: 'd2', kind: 'detail', q: 'What does error code 3 mean?', options: ['The drive is full', 'A piece of the pack is missing', 'A file name is too long', 'The folder was not found'], right: 0 },
        { id: 'd3', kind: 'detail', q: 'How big can one file inside the folder be, at most?', options: ['100 MB', '255 MB', '2 GB', '4 GB'], right: 3, fixed: true }
      ]
    },
    keep: {
      name: 'keepsafe',
      html: `<h4>keepsafe: copy your folders to a backup drive by itself</h4>
<p><b>What it does.</b> keepsafe copies the folders you choose to a second drive at fixed times. After the first run it copies only the files that have changed since the last run, so the later runs are quick. It also keeps older versions of a file, so you can go back to how a file was last week.</p>
<p><b>Basic use.</b> <code>keepsafe add projects</code> puts the folder on the list. <code>keepsafe run</code> copies everything on the list now. <code>keepsafe restore report.docx</code> brings back the newest copy of that file.</p>
<p><b>How long a run takes.</b> The first run copies every file and can take hours. A later run usually takes a few minutes.</p>
<p><b>Options.</b></p>
<ul><li><code>--every 6</code> makes keepsafe run every 6 hours. The default is every 24 hours.</li>
<li><code>--keep 30</code> keeps older versions for 30 days. The default is 14 days.</li>
<li><code>--quiet</code> shows no messages unless there is an error.</li>
<li><code>--verify</code> compares every copy with its original after a run.</li></ul>
<p><b>Warning.</b> keepsafe follows your deletions. If you delete a file from a folder on the list, its copies are removed from the backup drive when the keep period ends. So the backup drive is not a place to store files that you have removed from your computer.</p>
<p><b>Limits.</b> The backup drive needs at least twice as much space as the folders on the list. A file that is open in another program is skipped and tried again in the next run.</p>
<p><b>If something goes wrong.</b> Error code 7 means that the backup drive is not connected. keepsafe then waits and tries again after 10 minutes.</p>`,
      qs: [
        { id: 'm1', kind: 'main', q: 'What does keepsafe do?', options: ['It copies chosen folders to a second drive at fixed times', 'It makes one smaller file out of a folder', 'It removes old files to free space', 'It shares folders with other people'], right: 0 },
        { id: 'm2', kind: 'main', q: 'What does keepsafe copy in the runs after the first one?', options: ['Only the files that have changed', 'Every file, each time', 'Only the files you name', 'Only the largest files'], right: 0 },
        { id: 'm3', kind: 'main', q: 'You delete a file from a folder on the list. What happens to its copies on the backup drive?', options: ['They are removed when the keep period ends', 'They stay on the backup drive for ever', 'They are removed at once', 'They are moved to a folder for deleted files'], right: 0 },
        { id: 'd1', kind: 'detail', q: 'How often does keepsafe run by default?', options: ['Every 6 hours', 'Every 12 hours', 'Every 24 hours', 'Every 14 days'], right: 2, fixed: true },
        { id: 'd2', kind: 'detail', q: 'What does error code 7 mean?', options: ['The backup drive is not connected', 'The backup drive is full', 'A file is open in another program', 'The folder is not on the list'], right: 0 },
        { id: 'd3', kind: 'detail', q: 'How much space does the backup drive need?', options: ['The same as the folders', 'At least twice as much as the folders', 'At least four times as much as the folders', 'At least 30 GB'], right: 1 }
      ]
    }
  },
  async play(g) {
    await g.say({ eyebrow: 'Before you start', title: 'Two manual pages, six questions each', body: `<p>Each page describes a small command-line tool. You will not use the tool. You only read about it.</p><p>A bar shows how much time you have. When it is over, the page goes away and the questions come. You can't go back to the page.</p><p>For one page you get ${this.FULL} seconds. For the other you get ${this.HALF} seconds. Before each page we tell you which it is.</p>`, btn: 'Go on' });
    const order = shuffle(['pack', 'keep']), times = shuffle(['full', 'half']), out = {};
    for (let i = 0; i < 2; i++) {
      const k = order[i], doc = this.DOCS[k], t = times[i], secsFor = t === 'full' ? this.FULL : this.HALF;
      g.status(`Page ${i + 1} of 2`); g.progress(i * 0.5);
      await g.say({ eyebrow: `Page ${i + 1} of 2`, title: t === 'full' ? `You have ${secsFor} seconds for this page` : `You have only ${secsFor} seconds for this page`, body: t === 'full' ? '<p>That is enough to read all of it once at a normal pace. If you finish early, you can go on.</p>' : '<p>That is about half of what you need to read all of it. Decide for yourself how to use the time.</p>', btn: 'Start reading' });
      await g.read({ eyebrow: `The manual page of ${doc.name}`, text: doc.html, secs: secsFor, early: t === 'full', btn: 'I have read it, ask me the questions' });
      const ans = await g.questions(shuffle(doc.qs), { progress: [i * 0.5 + 0.25, i * 0.5 + 0.5] });
      const n = kind => ans.filter(a => a.right && doc.qs.find(q => q.id === a.id).kind === kind).length;
      out[t] = { doc: doc.name, main: n('main'), detail: n('detail'), position: i + 1 };
    }
    return { mainFull: out.full.main, detailFull: out.full.detail, mainHalf: out.half.main, detailHalf: out.half.detail, pageWithFullTime: out.full.doc, pageWithHalfTime: out.half.doc, halfCame: out.half.position === 1 ? 'first' : 'second' };
  },
  verdict(d) {
    const dropMain = d.mainFull - d.mainHalf, dropDetail = d.detailFull - d.detailHalf;
    return { showed: dropDetail > dropMain ? true : dropDetail < dropMain ? false : null, tag: 'The short time cost you the same on both kinds of question', line: `With half the time you got ${d.mainHalf} of 3 main ideas and ${d.detailHalf} of 3 details. With enough time you got ${d.mainFull} of 3 and ${d.detailFull} of 3.` };
  },
  result(d) {
    const f = v => Math.round(v * 3) + ' of 3';
    return `
    <div class="block"><h3>Questions you answered correctly</h3>
      ${vsBars([
        { label: 'Main ideas, enough time', you: d.mainFull / 3, pub: null, max: 1, fmt: f },
        { label: 'Main ideas, half the time', you: d.mainHalf / 3, pub: null, max: 1, fmt: f },
        { label: 'Details, enough time', you: d.detailFull / 3, pub: null, max: 1, fmt: f },
        { label: 'Details, half the time', you: d.detailHalf / 3, pub: null, max: 1, fmt: f }
      ], { pub: false })}
      <div class="reading">
        <p>You had ${this.FULL} seconds for the page of ${d.pageWithFullTime} and ${this.HALF} seconds for the page of ${d.pageWithHalfTime}. The short page came ${d.halfCame}. Three questions on each page were about main ideas, such as what the tool does. Three were about details, such as a default value or an error code.</p>
        <p>There are no grey bars here, because we saw the published studies only as summaries without numbers. In words, they found this: when readers have about half the time they need, they still pick up the main ideas, and they lose the details and the things you have to work out from the text.</p>
        <p>The same studies found something that should make you careful. Readers who skimmed freely did no better than readers who were made to read only the first half of every paragraph. So a clever way of skimming did not beat a very simple rule.</p>
        <p>With three questions of each kind, one lucky or unlucky guess changes your result. Look at the pattern for the whole class.</p>
        <p><strong>What this means for your reading.</strong> Skimming a manual is a fair way to find out what a tool is for and if it can do what you need. Do that first. But don't trust a skim for the exact things: the default value, the unit, the limit, the warning. Go back and read that one part slowly at the moment you need it, with the tool open in front of you. Surveys of users find that this is what most people do with manuals: they don't read them first, and they open them when they are stuck.</p>
      </div></div>`;
  },
  guide: `
  <section><h2>What the game tested</h2>
    <p>You read two manual pages of the same length and the same layout. For one you had enough time. For the other you had about half. We asked about main ideas and about details. We wanted to see what you lose first when you have to skim.</p></section>
  <section><h2>What the studies found</h2>
    <ul>
      <li><b>Duggan and Payne (2009)</b> ran three experiments with texts that explain something. Readers got only enough time to read half of each text. Skimming improved their memory for the important ideas. It did not improve their memory for less important details, or for things that had to be worked out from the text.</li>
      <li>In their second experiment, skimming freely was no better than reading the first half of every paragraph, or the second half.</li>
      <li><b>Duggan and Payne (2011)</b> looked at the eye movements from the same readers. Readers stayed with a part of the text while it kept giving them something new, and jumped ahead when it stopped doing so.</li>
      <li><b>Fitzsimmons and others (2020)</b>, a different laboratory, followed readers' eyes on web pages. When people skim, they read the linked words fully and use them as signs of what is important.</li>
    </ul></section>
  <section><h2>Was it checked again, and was it challenged?</h2>
    <div>
      <div class="status-row"><b>Checked again</b><span>In part. The result came out the same way in three experiments, but all three are from one laboratory. A second laboratory found a picture that fits, with a different task. We found no repeat of the same study by another group.</span></div>
      <div class="status-row"><b>Challenged</b><span>We found no study that contradicts it. We read these papers only as abstracts, and the abstracts give no numbers.</span></div>
      <div class="status-row"><b>Our verdict</b><span>It holds in part. "With half the time you keep the main ideas and lose the details" is well supported inside one laboratory. That is why this game shows your own bars without published bars next to them.</span></div>
    </div></section>
  <section><h2>Do people read manuals at all?</h2>
    <p>You may have heard "nobody reads the manual". That is false as it stands. Van Loggem (2014) collected surveys in which people were asked if they use manuals. Between 58.9% and 99% said yes, depending on the product and the survey. What the studies do show is that people don't read the manual first. They start to use the thing, and they open the manual when they are stuck. These are surveys of what people say they do, and not experiments.</p></section>
  <section><h2>Sources, and how each one was read</h2>
    <ul class="src">
      <li>Duggan, G. B., and Payne, S. J. (2009). Text skimming: The process and effectiveness of foraging through text under time pressure. <em>Journal of Experimental Psychology: Applied, 15</em>(3), 228–242. Abstract only.</li>
      <li>Duggan, G. B., and Payne, S. J. (2011). Skim reading by satisficing: Evidence from eye tracking. <em>Proceedings of CHI 2011</em>. Abstract only.</li>
      <li>Fitzsimmons, G., Jayes, L. T., Weal, M. J., and Drieghe, D. (2020). The impact of skim reading and navigation when reading hyperlinks on the web. <em>PLoS ONE, 15</em>(9), e0239134. Abstract only.</li>
      <li>van Loggem, B. (2014). 'Nobody reads the documentation': true or not? <em>Information Research, 19</em>(4). Read in full. The surveys in her table were not opened.</li>
      <li>The two tools (packlite and keepsafe) do not exist. Their manual pages, the 100 and 45 seconds and the twelve questions are the lab's own.</li>
    </ul></section>`
};
