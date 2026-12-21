// Runs every lesson's solution against the simulated shell and checks each task.
// Usage: node tests/run-tests.js
const path = require('path');
const { Shell, LineEditor } = require(path.join(__dirname, '..', 'js', 'shell.js'));
const { lessons, ctx } = require(path.join(__dirname, '..', 'js', 'lessons.js'));

let failures = 0, passed = 0;
function fail(msg) { failures++; console.log('  FAIL ' + msg); }

function newShell(lesson) {
  const sh = new Shell({ history: lesson.history, clipboard: lesson.clipboard });
  return sh;
}
function step(sh, ed, s) {
  if (typeof s === 'string') { ed.set(s); const r = ed.key('enter'); sh.run(r.line); return; }
  if (s.t != null) { for (const ch of s.t) ed.insert(ch); return; }
  if (s.k) {
    const r = ed.key(s.k);
    if (r && r.type === 'submit') sh.run(r.line);
  }
}

for (const lesson of lessons) {
  console.log(lesson.id + ': ' + lesson.title);
  const sh = newShell(lesson);
  const ed = new LineEditor(sh);
  lesson.tasks.forEach((task, i) => {
    const label = lesson.id + ' task ' + (i + 1);
    if (task.quiz) {
      const q = task.quiz;
      if (!(q.answer >= 0 && q.answer < q.options.length)) fail(label + ': quiz answer out of range'); else passed++;
      return;
    }
    const since = sh.events.length;
    if (task.prefill != null) ed.set(task.prefill, task.cursor);
    else ed.set('');
    // must not already be complete before doing anything
    if (task.check(ctx(sh, since))) fail(label + ': passes before any action');
    let doneAt = -1;
    task.solution.forEach((s, k) => {
      step(sh, ed, s);
      if (doneAt < 0 && task.check(ctx(sh, since))) doneAt = k;
    });
    if (doneAt < 0) {
      fail(label + ': solution does not pass. Last events:');
      sh.events.slice(since).filter(e => e.type === 'command').slice(-3).forEach(e => console.log('      $ ' + e.expanded + '\n      ' + (e.out + e.err).split('\n').slice(0, 4).join('\n      ')));
    } else if (doneAt < task.solution.length - 1 && typeof task.solution[task.solution.length - 1] === 'string') {
      // fine: passed early (e.g. a final "ls" just for looking)
      passed++;
    } else passed++;
    // errors from solution commands are suspicious unless expected
    sh.events.slice(since).filter(e => e.type === 'command' && e.err && !task.expectError).forEach(e => {
      if (!/permission denied|not found|No such file|not a git|Operation not permitted|Permission denied/i.test(e.err)) console.log('    note: stderr from "' + e.expanded + '": ' + e.err.trim());
    });
  });
}
console.log('\n' + passed + ' tasks passed, ' + failures + ' failures');
process.exit(failures ? 1 : 0);
