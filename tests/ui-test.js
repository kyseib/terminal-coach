const { JSDOM } = require('jsdom');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').replace(/<script src="([^"]+)"><\/script>/g, (m, src) => '<script>' + fs.readFileSync(path.join(root, src), 'utf8') + '</script>');
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'http://localhost/', pretendToBeVisual: true });
const w = dom.window;
w.HTMLElement.prototype.scrollIntoView = function () {};
w.scrollTo = () => {}; w.scrollBy = () => {}; w.Element.prototype.scrollIntoView = function(){};
const errors = [];
w.addEventListener('error', (e) => errors.push(e.message));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const $ = (s) => w.document.querySelector(s);

const keyMap = {
  enter: { key: 'Enter' }, tab: { key: 'Tab' }, up: { key: 'ArrowUp' }, down: { key: 'ArrowDown' }, left: { key: 'ArrowLeft' }, right: { key: 'ArrowRight' },
  esc: { key: 'Escape' }, backspace: { key: 'Backspace' }, 'alt-left': { key: 'ArrowLeft', altKey: true }, 'alt-right': { key: 'ArrowRight', altKey: true },
  'alt-.': { key: '≥', altKey: true, code: 'Period' }, 'ctrl-_': { key: '_', ctrlKey: true }
};
function key(k) {
  const opts = keyMap[k] || (k.startsWith('ctrl-') ? { key: k.slice(5), ctrlKey: true } : null);
  if (!opts) throw new Error('no key ' + k);
  const input = $('.term-input');
  input.dispatchEvent(new w.KeyboardEvent('keydown', Object.assign({ bubbles: true, cancelable: true }, opts)));
}
function type(text) {
  const input = $('.term-input');
  for (const ch of text) {
    const ev = new w.InputEvent('beforeinput', { bubbles: true, cancelable: true, inputType: 'insertText', data: ch });
    input.dispatchEvent(ev);
  }
}
async function step(s) {
  if (typeof s === 'string') { type(s); key('enter'); }
  else if (s.t != null) type(s.t);
  else if (s.k) key(s.k);
  await sleep(30);
}

(async () => {
  await sleep(100);
  const { lessons } = w.TerminalLessons;
  let bad = 0;
  if (!$('.lesson-list')) { console.log('home did not render'); bad++; }
  for (const lesson of lessons) {
    w.location.hash = '#lesson/' + lesson.id;
    await sleep(80);
    for (let i = 0; i < lesson.tasks.length; i++) {
      const task = lesson.tasks[i];
      const activeIdx = [...w.document.querySelectorAll('.task')].findIndex((li) => li.classList.contains('active'));
      if (activeIdx !== i) { console.log(lesson.id + ': expected active task ' + i + ' but got ' + activeIdx); bad++; break; }
      if (task.quiz) {
        // click a wrong one first, then the right one
        const wrong = (task.quiz.answer + 1) % task.quiz.options.length;
        $('.task.active [data-opt="' + wrong + '"]').click();
        $('.task.active [data-opt="' + task.quiz.answer + '"]').click();
        await sleep(1000);
        continue;
      }
      for (const s of task.solution) await step(s);
      await sleep(420);
    }
    const doneBox = $('.done-box');
    if (!doneBox || doneBox.hidden) { console.log('FAIL ' + lesson.id + ' not finished via UI. Terminal tail:\n' + $('.term-out').textContent.slice(-400)); bad++; }
    else console.log('ok ' + lesson.id);
  }
  const prog = JSON.parse(w.localStorage.getItem('tc.progress') || '{}');
  console.log('lessons marked done:', Object.keys(prog).length);
  // review page
  w.location.hash = '#review'; await sleep(50);
  console.log('review shows card:', !!$('.flash-front'));
  $('.reveal').click(); $('.good').click(); await sleep(20);
  console.log('after grading, meta:', ($('.flash-meta') || {}).textContent);
  // cheats
  w.location.hash = '#cheats'; await sleep(50);
  const s = $('.search'); s.value = 'history'; s.dispatchEvent(new w.Event('input'));
  console.log('cheat rows for "history":', w.document.querySelectorAll('.cheat-list .row').length);
  // explain
  w.location.hash = '#explain'; await sleep(50);
  $('.cmd-in').value = 'rm -rf ~ /Documents/old'; $('.go').click();
  console.log('explain warnings:', w.document.querySelectorAll('.warnings p').length);
  // drill
  w.location.hash = '#drill'; await sleep(50);
  let drillOk = 0;
  const { DRILLS } = w.TerminalRef;
  for (let n = 0; n < DRILLS.length; n++) {
    const qtext = $('.drill-q').textContent;
    const d = DRILLS.find((x) => qtext.endsWith(x.p));
    if (!d) { console.log('drill: no match for', qtext); bad++; break; }
    const k = d.expect[0];
    if (k === 'alt-.') { key('esc'); type('.'); } else key(k);
    await sleep(20);
    if (/Yes/.test($('.drill-feedback').textContent)) drillOk++; else console.log('drill miss', d.p, $('.drill-feedback').textContent);
    await sleep(950);
  }
  console.log('drill correct:', drillOk, '/', DRILLS.length, '|', $('.drill-q').textContent);
  // play + mac pages render
  w.location.hash = '#play'; await sleep(50); type('ls ~/Desktop'); key('enter'); await sleep(20);
  console.log('play output has todo.txt:', /todo\.txt/.test($('.term-out').textContent));
  w.location.hash = '#mac'; await sleep(50);
  console.log('mac copy buttons:', w.document.querySelectorAll('.copy').length);
  console.log('errors:', errors);
  console.log(bad ? 'UI FAILURES: ' + bad : 'UI OK');
  process.exit(bad || errors.length ? 1 : 0);
})();
