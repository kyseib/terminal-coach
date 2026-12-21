/* Terminal Coach app: routing, the terminal view, lessons, drill, review, cheat sheet, explainer. */
(function () {
  'use strict';
  const { Shell, LineEditor, HOME } = window.TerminalSim;
  const { lessons, ctx } = window.TerminalLessons;
  const { CHEATS, DRILLS, explain } = window.TerminalRef;

  const $ = (sel, el) => (el || document).querySelector(sel);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const isTouch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;

  // ---------- storage ----------
  const store = {
    get(k, d) { try { const v = localStorage.getItem('tc.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('tc.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };
  const progress = () => store.get('progress', {});
  function markLesson(id) { const p = progress(); p[id] = { done: true, at: Date.now() }; store.set('progress', p); }

  // ---------- terminal view ----------
  class TermView {
    constructor(host, shell, opts) {
      opts = opts || {};
      this.shell = shell;
      this.ed = new LineEditor(shell);
      this.onEvent = opts.onEvent || (() => {});
      this.ctrlArmed = false;
      this.proc = null;
      this.host = host;
      host.classList.add('term-wrap');
      host.innerHTML = `
        <div class="term" tabindex="-1" aria-label="Practice terminal">
          <div class="term-bar"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="term-title">you — zsh</span>${opts.reset ? '<button class="term-reset" type="button">Reset</button>' : ''}</div>
          <div class="term-screen"><div class="term-out" aria-live="polite"></div><div class="term-line"></div></div>
          <input class="term-input" type="text" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-label="Type commands here">
        </div>
        <div class="keybar" role="toolbar" aria-label="Terminal keys">
          <button data-k="tab">Tab</button><button data-k="ctrl" class="mod">Ctrl</button><button data-k="esc">Esc</button>
          <button data-k="up" aria-label="Up arrow">↑</button><button data-k="down" aria-label="Down arrow">↓</button><button data-k="left" aria-label="Left arrow">←</button><button data-k="right" aria-label="Right arrow">→</button>
          <button data-t="|">|</button><button data-t="~">~</button><button data-t="/">/</button><button data-t="-">-</button><button data-t="*">*</button><button data-t="&gt;">&gt;</button><button data-t="&amp;">&amp;</button><button data-t="$">$</button><button data-t="'">'</button><button data-t='"'>"</button>
        </div>`;
      this.term = $('.term', host);
      this.out = $('.term-out', host);
      this.line = $('.term-line', host);
      this.screen = $('.term-screen', host);
      this.input = $('.term-input', host);
      this.keybar = $('.keybar', host);
      this.input.value = '\u200b';
      this.bind();
      if (opts.reset) $('.term-reset', host).addEventListener('click', () => opts.reset());
      if (opts.welcome) this.print([{ s: 'note', t: opts.welcome + '\n' }]);
      this.render();
    }
    bind() {
      const focus = (e) => {
        if (e && e.target && e.target.closest && e.target.closest('button')) return;
        this.input.focus({ preventScroll: true });
      };
      this.term.addEventListener('mousedown', (e) => { if (!e.target.closest('.term-out') || !window.getSelection().toString()) setTimeout(() => focus(e), 0); });
      this.term.addEventListener('click', (e) => {
        const ch = e.target.closest('[data-pos]');
        if (ch && !this.ed.search) { this.ed.cur = parseInt(ch.dataset.pos, 10); this.render(); }
        if (!window.getSelection().toString()) focus(e);
      });
      this.input.addEventListener('focus', () => { this.term.classList.add('focused'); this.floatKeybar(true); });
      this.input.addEventListener('blur', () => { this.term.classList.remove('focused'); setTimeout(() => { if (document.activeElement !== this.input) this.floatKeybar(false); }, 150); });
      this.input.addEventListener('keydown', (e) => this.keydown(e));
      this.input.addEventListener('beforeinput', (e) => this.beforeinput(e));
      this.input.addEventListener('input', () => {
        // fallback for browsers that didn't let us cancel beforeinput
        const v = this.input.value.replace(/\u200b/g, '');
        if (v) this.typeText(v);
        this.resetInput();
      });
      this.keybar.addEventListener('pointerdown', (e) => {
        const b = e.target.closest('button');
        if (!b) return;
        e.preventDefault();
        this.input.focus({ preventScroll: true });
        if (b.dataset.k === 'ctrl') { this.ctrlArmed = !this.ctrlArmed; b.classList.toggle('on', this.ctrlArmed); return; }
        if (b.dataset.k) this.press(b.dataset.k);
        else if (b.dataset.t) this.typeText(b.dataset.t);
      });
      if (window.visualViewport) {
        const pos = () => this.positionKeybar();
        window.visualViewport.addEventListener('resize', pos);
        window.visualViewport.addEventListener('scroll', pos);
      }
    }
    floatKeybar(on) {
      if (!isTouch) return;
      this.keybar.classList.toggle('floating', on);
      document.body.classList.toggle('keybar-up', on);
      this.positionKeybar();
      if (on) setTimeout(() => this.scrollIntoView(), 350);
    }
    positionKeybar() {
      if (!this.keybar.classList.contains('floating') || !window.visualViewport) { this.keybar.style.top = ''; return; }
      const vv = window.visualViewport;
      this.keybar.style.top = (vv.offsetTop + vv.height - this.keybar.offsetHeight) + 'px';
    }
    scrollIntoView() {
      const r = this.line.getBoundingClientRect();
      const vv = window.visualViewport;
      const bottom = vv ? vv.height - (this.keybar.classList.contains('floating') ? this.keybar.offsetHeight : 0) : window.innerHeight;
      if (r.bottom > bottom - 8 || r.top < 0) window.scrollBy({ top: r.bottom - bottom + 24, behavior: 'smooth' });
    }
    resetInput() { this.input.value = '\u200b'; try { this.input.setSelectionRange(1, 1); } catch (e) { /* ignore */ } }
    keydown(e) {
      if (e.isComposing) return;
      let k = null;
      const key = e.key;
      if (e.metaKey) {
        if (key === 'k' || key === 'K') { e.preventDefault(); this.clearScreen(); this.ed.record('cmd-k'); this.after('key', 'cmd-k'); }
        if (key === 'ArrowLeft') k = 'home';
        else if (key === 'ArrowRight') k = 'end';
        else if (key === 'Backspace') k = 'ctrl-u';
        if (!k) return;
      } else if (e.ctrlKey && !e.altKey) {
        if (/^[a-zA-Z]$/.test(key)) k = 'ctrl-' + key.toLowerCase();
        else if (key === '_' || key === '-' || key === '/') k = 'ctrl-_';
        else if (key === 'ArrowLeft') k = 'alt-left';
        else if (key === 'ArrowRight') k = 'alt-right';
      } else if (e.altKey) {
        if (key === 'ArrowLeft') k = 'alt-left';
        else if (key === 'ArrowRight') k = 'alt-right';
        else if (key === 'Backspace') k = 'alt-backspace';
        else if (e.code === 'Period') k = 'alt-.';
        else if (e.code === 'KeyB') k = 'alt-b';
        else if (e.code === 'KeyF') k = 'alt-f';
        else if (e.code === 'KeyD') k = 'alt-d';
      } else {
        k = { Enter: 'enter', Tab: 'tab', Backspace: 'backspace', Delete: 'delete', ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Home: 'home', End: 'end', Escape: 'esc' }[key] || null;
      }
      if (!k) return;
      e.preventDefault();
      this.press(k);
    }
    beforeinput(e) {
      const t = e.inputType;
      if (t === 'insertCompositionText') return;
      e.preventDefault();
      if (t === 'insertText' || t === 'insertReplacementText' || t === 'insertFromPaste' || t === 'insertFromDrop') {
        let data = e.data;
        if (data == null && e.dataTransfer) data = e.dataTransfer.getData('text/plain');
        if (data) this.typeText(data);
      } else if (t === 'deleteContentBackward') this.press('backspace');
      else if (t === 'deleteContentForward') this.press('delete');
      else if (t === 'deleteWordBackward') this.press('alt-backspace');
      else if (t === 'deleteSoftLineBackward' || t === 'deleteHardLineBackward') this.press('ctrl-u');
      else if (t === 'insertLineBreak' || t === 'insertParagraph') this.press('enter');
      this.resetInput();
    }
    typeText(text) {
      if (this.ctrlArmed && text.length === 1) {
        this.ctrlArmed = false;
        $('[data-k="ctrl"]', this.keybar).classList.remove('on');
        const c = text.toLowerCase();
        if (/[a-z]/.test(c)) return this.press('ctrl-' + c);
        if (c === '_' || c === '-') return this.press('ctrl-_');
      }
      if (this.proc || this.busy) return;
      if (this.ed.esc && text.length === 1 && '.bfd'.indexOf(text) >= 0) { this.ed.esc = false; return this.press('alt-' + text); }
      // paste with newlines: run each line
      const parts = text.replace(/\r/g, '').split('\n');
      parts.forEach((p, i) => {
        if (p) this.ed.insert(p);
        if (i < parts.length - 1) this.press('enter');
      });
      this.render();
    }
    press(k) {
      if (this.proc) {
        if (k === 'ctrl-c') { this.stopProc(); this.ed.record('ctrl-c'); this.after('key', 'ctrl-c'); }
        return;
      }
      if (this.busy && k !== 'ctrl-c') return;
      const r = this.ed.key(k);
      if (r) {
        if (r.type === 'submit') this.submit(r.line);
        else if (r.type === 'cancel') { this.echoLine(r.line, '^C'); }
        else if (r.type === 'clear') this.clearScreen();
        else if (r.type === 'list') { this.echoLine(this.ed.buf, ''); this.print([{ s: 'out', t: columnsFor(r.items) }]); }
        else if (r.type === 'eof') this.print([{ s: 'note', t: 'Ctrl-D on an empty line ends the shell session. In Terminal that closes the tab (or shows [Process completed]).\n' }]);
      }
      this.render();
      this.after('key', k);
    }
    after(type, detail) { this.onEvent(type, detail); }
    setLine(text, cur) { this.ed.set(text || '', cur); this.render(); }
    echoLine(line, suffix) {
      const div = document.createElement('div');
      div.className = 'cmdline';
      div.innerHTML = '<span class="prompt">' + esc(this.shell.prompt()) + '</span>' + esc(line) + (suffix ? '<span class="dim">' + esc(suffix) + '</span>' : '');
      this.out.appendChild(div);
    }
    submit(line) {
      this.echoLine(line, '');
      const res = this.shell.run(line);
      this.print(res.parts);
      (res.effects || []).forEach((fx) => {
        if (fx.type === 'clear') this.clearScreen();
        if (fx.type === 'say' && window.speechSynthesis && fx.text) { try { window.speechSynthesis.speak(new SpeechSynthesisUtterance(fx.text)); } catch (e) { /* ignore */ } }
      });
      if (res.process) this.startProc(res.process);
      this.render();
      this.after('command', line);
    }
    startProc(p) {
      this.proc = p;
      if (p.start) this.print([{ s: 'out', t: p.start }]);
      this.procTimer = setInterval(() => { const l = p.line(); if (l) { this.print([{ s: 'out', t: l }]); this.trim(); } }, p.interval || 1500);
      this.render();
    }
    stopProc() {
      clearInterval(this.procTimer);
      const p = this.proc;
      this.proc = null;
      this.print([{ s: 'out', t: p.stop ? p.stop() : '^C\n' }]);
      this.render();
    }
    destroy() { if (this.procTimer) clearInterval(this.procTimer); this.floatKeybar(false); }
    clearScreen() { this.out.innerHTML = ''; this.render(); }
    print(parts) {
      parts.forEach((p) => {
        if (!p.t) return;
        const div = document.createElement('div');
        div.className = 'o-' + p.s;
        div.textContent = p.s === 'note' ? p.t.replace(/\n$/, '') : p.t.replace(/\n$/, '');
        if (p.t === '\n') div.innerHTML = '&nbsp;';
        this.out.appendChild(div);
      });
      this.trim();
    }
    trim() {
      while (this.out.childNodes.length > 400) this.out.removeChild(this.out.firstChild);
      this.screen.scrollTop = this.screen.scrollHeight;
    }
    render() {
      if (this.proc) { this.line.innerHTML = '<span class="cursor idle">&nbsp;</span>'; this.screen.scrollTop = this.screen.scrollHeight; return; }
      const v = this.ed.view();
      const chars = (s, offset) => Array.from(s).map((c, i) => '<span data-pos="' + (offset + i) + '">' + esc(c) + '</span>').join('');
      const before = v.before, after = v.after;
      let html = '<span class="prompt">' + esc(this.shell.prompt()) + '</span>' +
        (v.mode === 'normal' ? chars(before, 0) : esc(before)) +
        '<span class="cursor">' + (v.at === ' ' ? '&nbsp;' : esc(v.at)) + '</span>' +
        (v.mode === 'normal' ? chars(after, before.length + 1) : esc(after));
      if (v.mode === 'search') html += '<div class="search-label">' + esc(v.label) + '</div>';
      this.line.innerHTML = html;
      this.screen.scrollTop = this.screen.scrollHeight;
    }
    // types a step for "Show me"
    async play(steps, speed) {
      this.busy = true;
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      for (const s of steps) {
        if (typeof s === 'string') {
          this.ed.set('');
          for (const ch of s) { this.ed.insert(ch); this.render(); await wait(speed); }
          await wait(250);
          this.busy = false; this.press('enter'); this.busy = true;
        } else if (s.t != null) {
          for (const ch of s.t) { this.ed.insert(ch); this.render(); await wait(speed); }
        } else if (s.k) {
          await wait(300);
          this.flashKey(s.k);
          this.busy = false; this.press(s.k); this.busy = true;
          await wait(s.k === 'enter' ? 200 : 450);
        }
        if (this.proc) { await wait(2600); this.busy = false; this.press('ctrl-c'); this.busy = true; }
        await wait(200);
      }
      this.busy = false;
    }
    flashKey(k) {
      const tag = document.createElement('div');
      tag.className = 'keyflash';
      tag.textContent = keyName(k);
      this.term.appendChild(tag);
      setTimeout(() => tag.remove(), 900);
    }
  }

  function keyName(k) {
    const m = { enter: 'Enter', tab: 'Tab', up: '↑', down: '↓', left: '←', right: '→', esc: 'Esc', 'alt-left': 'Option-←', 'alt-right': 'Option-→', 'alt-b': 'Esc, B', 'alt-f': 'Esc, F', 'alt-.': 'Esc, .', 'alt-backspace': 'Option-Delete', home: 'Home', end: 'End', backspace: 'Delete', 'ctrl-_': 'Ctrl-_', 'cmd-k': 'Cmd-K' };
    if (m[k]) return m[k];
    if (/^ctrl-[a-z]$/.test(k)) return 'Ctrl-' + k.slice(5).toUpperCase();
    return k;
  }

  function columnsFor(items) {
    const w = Math.max.apply(null, items.map((s) => s.length)) + 2;
    const cols = Math.max(1, Math.floor(46 / w));
    let out = '';
    items.forEach((it, i) => { out += (i % cols === cols - 1 || i === items.length - 1) ? it + '\n' : (it + ' '.repeat(w - it.length)); });
    return out;
  }

  // ---------- routing ----------
  const app = $('#app');
  let current = null; // active TermView to clean up
  function cleanup() { if (current) { current.destroy(); current = null; } try { window.scrollTo(0, 0); } catch (e) { /* ignore */ } }

  function route() {
    cleanup();
    const h = location.hash.replace(/^#\/?/, '');
    const [page, arg] = h.split('/');
    document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', a.getAttribute('href') === '#' + (page || '')));
    if (page === 'lesson' && arg) return renderLesson(arg);
    if (page === 'play') return renderPlay();
    if (page === 'drill') return renderDrill();
    if (page === 'review') return renderReview();
    if (page === 'cheats') return renderCheats();
    if (page === 'explain') return renderExplain();
    if (page === 'mac') return renderMac();
    return renderHome();
  }
  window.addEventListener('hashchange', route);

  // ---------- review cards ----------
  function allCards() {
    const p = progress();
    const cards = [];
    lessons.forEach((l) => {
      if (!p[l.id]) return;
      (l.cards || []).forEach((c, i) => cards.push({ id: l.id + '#' + i, lesson: l, front: c[0], back: c[1] }));
    });
    return cards;
  }
  const BOX_DAYS = [0, 1, 3, 7, 14, 30, 60];
  function dueCards() {
    const st = store.get('cards', {});
    const now = Date.now();
    return allCards().filter((c) => !st[c.id] || st[c.id].due <= now);
  }

  // ---------- home ----------
  function renderHome() {
    const p = progress();
    const doneCount = lessons.filter((l) => p[l.id]).length;
    const next = lessons.find((l) => !p[l.id]) || lessons[0];
    const due = dueCards().length;
    app.innerHTML = `
      <section class="hero">
        <h1>Learn your Mac's Terminal by doing it</h1>
        <p class="lede">Short lessons that start with <strong>why</strong> and <strong>when</strong> you'd use the Terminal, then let you practice in a safe pretend terminal right here. Nothing you type can touch your real Mac.</p>
        <div class="hero-actions">
          <a class="btn primary" href="#lesson/${next.id}">${doneCount ? 'Continue: ' + esc(next.title) : 'Start lesson 1'}</a>
          ${due ? `<a class="btn" href="#review">Review ${due} card${due > 1 ? 's' : ''}</a>` : ''}
        </div>
        <div class="progress"><div class="bar"><span style="width:${Math.round(doneCount / lessons.length * 100)}%"></span></div><span>${doneCount} of ${lessons.length} lessons done</span></div>
      </section>
      <section class="stick">
        <h2>How to make it stick</h2>
        <ol class="steps">
          <li><strong>One lesson a day.</strong> Each takes about 5 to 10 minutes.</li>
          <li><strong>Two minutes of review.</strong> <a href="#review">Review cards</a> come back right before you'd forget them.</li>
          <li><strong>Drill the shortcuts.</strong> The <a href="#drill">shortcut drill</a> builds muscle memory for Ctrl-A, Ctrl-R and friends.</li>
          <li><strong>Use one trick for real.</strong> Every lesson ends with a few things to <a href="#mac">try in your real Terminal</a>.</li>
        </ol>
      </section>
      <section>
        <h2>Lessons</h2>
        <ol class="lesson-list">
          ${lessons.map((l, i) => `<li class="${p[l.id] ? 'done' : ''}"><a href="#lesson/${l.id}"><span class="num">${p[l.id] ? '✓' : i + 1}</span><span class="lt"><strong>${esc(l.title)}</strong><small>${esc(l.short)}</small></span></a></li>`).join('')}
        </ol>
      </section>
      <section class="tools">
        <h2>Tools</h2>
        <div class="tool-grid">
          <a href="#explain"><strong>Explain a command</strong><span>Paste a command from Claude or the web. See what each part does and whether anything is risky.</span></a>
          <a href="#cheats"><strong>Cheat sheet</strong><span>Every shortcut and command from the lessons, searchable.</span></a>
          <a href="#drill"><strong>Shortcut drill</strong><span>Quick-fire practice for the keys that make you fast.</span></a>
          <a href="#play"><strong>Free practice</strong><span>A pretend Mac with files to explore. Break anything; it resets.</span></a>
          <a href="#mac"><strong>Try it on your Mac</strong><span>Safe exercises for your real Terminal, in a throwaway folder.</span></a>
        </div>
      </section>`;
  }

  // ---------- lesson ----------
  function renderLesson(id) {
    const idx = lessons.findIndex((l) => l.id === id);
    if (idx < 0) { location.hash = ''; return; }
    const lesson = lessons[idx];
    const prev = lessons[idx - 1], next = lessons[idx + 1];
    const wasDone = !!progress()[lesson.id];
    app.innerHTML = `
      <article class="lesson">
        <header class="lesson-head">
          <a class="back" href="#">← All lessons</a>
          <p class="eyebrow">Lesson ${idx + 1} of ${lessons.length}${wasDone ? ' · <span class="ok">done</span>' : ''}</p>
          <h1>${esc(lesson.title)}</h1>
        </header>
        <div class="lesson-grid">
          <div class="lesson-text">
            <section class="why"><h2>Why this matters</h2>${lesson.why}</section>
            ${lesson.sections.map((s, i) => `<details class="sec" ${i < 2 || !isTouch ? 'open' : ''}><summary>${esc(s.h)}</summary><div class="sec-body">${s.html}</div></details>`).join('')}
          </div>
          <div class="lesson-practice">
            <h2 class="practice-h">Practice</h2>
            <ol class="tasks"></ol>
            <div class="term-host"></div>
            <div class="done-box" hidden></div>
            <section class="real"><h3>Try it on your Mac</h3><ul>${(lesson.real || []).map((r) => '<li>' + r + '</li>').join('')}</ul></section>
          </div>
        </div>
        <nav class="pager">${prev ? `<a href="#lesson/${prev.id}">← ${esc(prev.title)}</a>` : '<span></span>'}${next ? `<a href="#lesson/${next.id}">${esc(next.title)} →</a>` : '<a href="#review">Review cards →</a>'}</nav>
      </article>`;

    const shell = new Shell({ history: lesson.history, clipboard: lesson.clipboard });
    let active = 0, since = 0;
    const tasksEl = $('.tasks', app);
    const done = new Set();
    const term = new TermView($('.term-host', app), shell, {
      onEvent: () => check(),
      reset: () => renderLesson(id),
      welcome: 'Practice terminal: pretend files, real commands. Tap or click here and start typing.'
    });
    current = term;

    function renderTasks() {
      tasksEl.innerHTML = lesson.tasks.map((t, i) => {
        const state = done.has(i) ? 'done' : i === active ? 'active' : 'todo';
        if (t.quiz) {
          return `<li class="task ${state}" data-i="${i}"><div class="task-goal">${t.quiz.q}</div>${i === active || done.has(i) ? `<div class="quiz">${t.quiz.options.map((o, k) => `<button type="button" data-opt="${k}" class="${done.has(i) && k === t.quiz.answer ? 'right' : ''}">${o}</button>`).join('')}</div><div class="quiz-explain" ${done.has(i) ? '' : 'hidden'}>${t.quiz.explain}</div>` : ''}</li>`;
        }
        return `<li class="task ${state}" data-i="${i}"><div class="task-goal">${t.goal}</div>${i === active ? `<div class="task-help"><button type="button" class="link hint-btn">Hint</button><button type="button" class="link show-btn">Show me</button></div><div class="hint" hidden>${esc(t.hint || '')}</div>` : ''}</li>`;
      }).join('');
      const activeEl = $('.task.active', tasksEl);
      if (activeEl) {
        const hb = $('.hint-btn', activeEl), sb = $('.show-btn', activeEl);
        if (hb) hb.addEventListener('click', () => { $('.hint', activeEl).hidden = false; });
        if (sb) sb.addEventListener('click', () => { sb.disabled = true; term.play(lesson.tasks[active].solution, 45); });
        activeEl.querySelectorAll('[data-opt]').forEach((b) => b.addEventListener('click', () => answerQuiz(parseInt(b.dataset.opt, 10), b)));
      }
    }
    function answerQuiz(k, btn) {
      const t = lesson.tasks[active];
      if (k === t.quiz.answer) {
        btn.classList.add('right');
        const i = active;
        const ex = btn.closest('.task').querySelector('.quiz-explain');
        ex.hidden = false;
        setTimeout(() => { done.add(i); advance(); }, 900);
      } else {
        btn.classList.add('wrong');
        btn.disabled = true;
      }
    }
    function activate() {
      since = shell.events.length;
      const t = lesson.tasks[active];
      if (t && t.prefill != null) term.setLine(t.prefill, t.cursor);
      renderTasks();
    }
    function advance() {
      active++;
      while (active < lesson.tasks.length && done.has(active)) active++;
      if (active >= lesson.tasks.length) return finish();
      activate();
      const a = $('.task.active', tasksEl);
      if (a && !isTouch) a.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    function check() {
      const t = lesson.tasks[active];
      if (!t || t.quiz || done.has(active)) return;
      let ok = false;
      try { ok = t.check(ctx(shell, since)); } catch (e) { ok = false; }
      if (ok) {
        done.add(active);
        const li = $('.task.active', tasksEl);
        if (li) li.classList.add('just-done');
        setTimeout(advance, 350);
      }
    }
    function finish() {
      renderTasks();
      const first = !progress()[lesson.id];
      markLesson(lesson.id);
      const box = $('.done-box', app);
      box.hidden = false;
      box.innerHTML = `<h3>Lesson done.</h3><p>${first && lesson.cards ? lesson.cards.length + ' review cards unlocked. They\'ll come back over the next few days so this sticks.' : 'Nice work.'} Keep playing in the terminal above, or move on.</p>
        <div class="hero-actions">${next ? `<a class="btn primary" href="#lesson/${next.id}">Next: ${esc(next.title)}</a>` : '<a class="btn primary" href="#review">Review your cards</a>'}<a class="btn" href="#review">Review cards</a></div>`;
      box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    activate();
  }

  // ---------- free play ----------
  function renderPlay() {
    app.innerHTML = `<article class="page"><a class="back" href="#">← Home</a><h1>Free practice</h1>
      <p>A pretend Mac with a home folder full of files: Desktop, Documents, Downloads, logs, a project with git, and more. Try anything from the <a href="#cheats">cheat sheet</a>. <strong>Reset</strong> puts everything back.</p>
      <div class="term-host tall"></div>
      <details class="sec"><summary>Ideas to try</summary><div class="sec-body"><ul>
      <li><code>ls -la</code>, then <code>cd</code> around with Tab completion</li>
      <li><code>du -sh ~/Downloads/* | sort -h</code> to find the big files</li>
      <li><code>grep ERROR ~/logs/app.log | sort | uniq -c</code></li>
      <li><code>brew install tree</code> then <code>tree ~/Documents</code></li>
      <li><code>cd ~/projects/my-app && git status</code></li>
      <li><code>alias ll='ls -lah'</code> then <code>ll</code></li>
      <li><code>tail -f ~/logs/app.log</code> and stop it with Ctrl-C</li></ul></div></details></article>`;
    const shell = new Shell({ history: ['ls -la', 'cd ~/Desktop', 'grep -i error ~/logs/app.log', 'du -sh ~/Downloads/*'] });
    current = new TermView($('.term-host', app), shell, { reset: () => renderPlay(), welcome: 'Welcome to your pretend Mac. Type help-free: try ls, cd, cat, grep, find, brew… Press Tab to complete names.' });
  }

  // ---------- drill ----------
  function renderDrill() {
    const order = DRILLS.map((d, i) => i).sort(() => Math.random() - 0.5);
    let pos = 0, score = 0, misses = 0, streak = 0;
    const best = store.get('drillBest', 0);
    app.innerHTML = `<article class="page drill"><a class="back" href="#">← Home</a><h1>Shortcut drill</h1>
      <p>Each round asks for one action. Press the key that does it, right in the terminal line. On iPhone, use the key bar (tap <strong>Ctrl</strong>, then the letter).</p>
      <div class="drill-card"><div class="drill-q"></div><div class="drill-feedback" aria-live="polite"></div></div>
      <div class="term-host short"></div>
      <div class="drill-stats"></div></article>`;
    const q = $('.drill-q', app), fb = $('.drill-feedback', app), stats = $('.drill-stats', app);
    const shell = new Shell({ history: ['ls -la ~/Documents', 'grep ERROR ~/logs/app.log', 'cd ~/projects/my-app'] });
    let waiting = false;
    const term = new TermView($('.term-host', app), shell, { onEvent: (type, k) => onKey(type, k) });
    current = term;
    term.submit = function (line) { this.echoLine(line, ''); this.render(); }; // don't actually run commands in the drill
    function load() {
      if (pos >= order.length) return done();
      const d = DRILLS[order[pos]];
      misses = 0; waiting = true;
      q.innerHTML = '<span class="drill-n">' + (pos + 1) + ' / ' + order.length + '</span> ' + esc(d.p);
      fb.textContent = '';
      fb.className = 'drill-feedback';
      if (term.proc) { clearInterval(term.procTimer); term.proc = null; }
      term.ed.search = null;
      term.ed.kill = d.kill || '';
      term.setLine(d.line, d.cur == null ? undefined : d.cur);
      if (d.running) {
        term.ed.set('');
        term.echoLine(d.line, '');
        let n = 0;
        term.startProc({ start: 'PING apple.com (17.253.144.10): 56 data bytes\n', line: () => '64 bytes from 17.253.144.10: icmp_seq=' + n++ + ' ttl=56 time=21.' + (n % 9) + ' ms\n', stop: () => '^C\n', interval: 900 });
      }
      stats.textContent = 'Score ' + score + ' · streak ' + streak + (best ? ' · best ' + best : '');
    }
    function onKey(type, k) {
      if (!waiting || type !== 'key') return;
      const d = DRILLS[order[pos]];
      if (k === 'esc') return; // first half of Esc-B / Esc-.
      if (d.expect.indexOf(k) >= 0) {
        waiting = false;
        if (!misses) { score++; streak++; } else streak = 0;
        fb.className = 'drill-feedback good';
        fb.innerHTML = 'Yes: <kbd>' + esc(d.name) + '</kbd>';
        pos++;
        setTimeout(load, 900);
      } else if (['left', 'right', 'backspace', 'delete'].indexOf(k) >= 0 && !misses) {
        fb.className = 'drill-feedback';
        fb.innerHTML = 'That works, but there\'s a faster key. Try again.';
        misses++;
      } else {
        misses++;
        fb.className = 'drill-feedback bad';
        fb.innerHTML = misses >= 2 ? 'The answer is <kbd>' + esc(d.name) + '</kbd>. Try it.' : 'That was <kbd>' + esc(keyName(k)) + '</kbd>. Try again.';
        const dd = DRILLS[order[pos]];
        // restore the line for another attempt
        if (term.proc == null && dd.running) { /* stopped by wrong key? not possible */ }
        setTimeout(() => { if (waiting) { term.ed.search = null; term.ed.kill = dd.kill || ''; term.setLine(dd.line, dd.cur == null ? undefined : dd.cur); } }, 600);
      }
    }
    function done() {
      waiting = false;
      if (score > store.get('drillBest', 0)) store.set('drillBest', score);
      q.innerHTML = 'Done: ' + score + ' of ' + order.length + ' on the first try.';
      fb.innerHTML = '<button class="btn primary" type="button">Go again</button>';
      $('button', fb).addEventListener('click', () => renderDrill());
      stats.textContent = '';
    }
    load();
  }

  // ---------- review ----------
  function renderReview() {
    const st = store.get('cards', {});
    const queue = dueCards().sort(() => Math.random() - 0.5);
    const total = allCards().length;
    app.innerHTML = `<article class="page review"><a class="back" href="#">← Home</a><h1>Review cards</h1>
      <p class="sub">Cards unlock as you finish lessons. Cards you know come back after longer and longer gaps (1, 3, 7, 14, 30 days); ones you miss come back soon. That spacing is what makes them stick.</p>
      <div class="flash-host"></div></article>`;
    const host = $('.flash-host', app);
    if (!total) { host.innerHTML = '<p class="empty">No cards yet. Finish <a href="#lesson/' + lessons[0].id + '">lesson 1</a> to unlock some.</p>'; return; }
    let i = 0, again = [];
    function show() {
      if (i >= queue.length && again.length) { queue.push.apply(queue, again); again = []; }
      if (i >= queue.length) {
        const nextDue = allCards().map((c) => (st[c.id] ? st[c.id].due : 0)).filter((d) => d > Date.now()).sort((a, b) => a - b)[0];
        host.innerHTML = '<div class="empty"><p><strong>All caught up.</strong> ' + (nextDue ? 'The next card is due ' + whenText(nextDue) + '.' : '') + '</p><p><a class="btn" href="#drill">Do the shortcut drill</a> <a class="btn" href="#">Back to lessons</a></p></div>';
        return;
      }
      const c = queue[i];
      host.innerHTML = `<div class="flash"><p class="flash-meta">${esc(c.lesson.title)} · ${queue.length - i} left</p><div class="flash-front">${c.front}</div><div class="flash-back" hidden>${c.back}</div>
        <div class="flash-actions"><button class="btn primary reveal" type="button">Show answer</button><div class="grade" hidden><button class="btn miss" type="button">Didn't know</button><button class="btn good" type="button">Knew it</button></div></div></div>`;
      $('.reveal', host).addEventListener('click', () => { $('.flash-back', host).hidden = false; $('.reveal', host).hidden = true; $('.grade', host).hidden = false; });
      $('.miss', host).addEventListener('click', () => grade(c, false));
      $('.good', host).addEventListener('click', () => grade(c, true));
    }
    function grade(c, ok) {
      const cur = st[c.id] || { box: 0 };
      const box = ok ? Math.min(cur.box + 1, BOX_DAYS.length - 1) : 0;
      st[c.id] = { box, due: ok ? Date.now() + BOX_DAYS[box] * 86400000 : Date.now() + 60000 };
      store.set('cards', st);
      if (!ok) again.push(c);
      i++;
      show();
    }
    show();
  }
  function whenText(ms) {
    const d = Math.round((ms - Date.now()) / 86400000);
    if (d <= 0) return 'in a few minutes';
    if (d === 1) return 'tomorrow';
    return 'in ' + d + ' days';
  }

  // ---------- cheat sheet ----------
  function renderCheats() {
    const cats = [];
    CHEATS.forEach((c) => { if (cats.indexOf(c[0]) < 0) cats.push(c[0]); });
    app.innerHTML = `<article class="page cheats"><a class="back" href="#">← Home</a><h1>Cheat sheet</h1>
      <input class="search" type="search" placeholder="Search: copy, delete, history, Ctrl…" aria-label="Search the cheat sheet" autocapitalize="off" autocorrect="off">
      <div class="chips">${cats.map((c) => `<button type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join('')}</div>
      <div class="cheat-list"></div></article>`;
    const list = $('.cheat-list', app), input = $('.search', app);
    let cat = null;
    function draw() {
      const q = input.value.trim().toLowerCase();
      const words = q.split(/\s+/).filter(Boolean);
      const rows = CHEATS.filter((c) => (!cat || c[0] === cat) && words.every((w) => (c[1] + ' ' + c[2] + ' ' + c[0]).toLowerCase().indexOf(w) >= 0));
      let html = '', last = null;
      rows.forEach((c) => {
        if (c[0] !== last) { if (last) html += '</dl>'; html += '<h2>' + esc(c[0]) + '</h2><dl>'; last = c[0]; }
        const isKey = /^(Cmd|Ctrl|Option|Esc|Tab|↑|q$|Drag)/.test(c[1]);
        html += '<div class="row"><dt>' + (isKey ? '<kbd>' + esc(c[1]) + '</kbd>' : '<code>' + esc(c[1]) + '</code>') + '</dt><dd>' + esc(c[2]) + ' <a class="lref" href="#lesson/' + c[3] + '">lesson</a></dd></div>';
      });
      if (last) html += '</dl>';
      list.innerHTML = html || '<p class="empty">Nothing matches. Try a simpler word, or <a href="#explain">explain a command</a>.</p>';
    }
    input.addEventListener('input', draw);
    app.querySelectorAll('[data-cat]').forEach((b) => b.addEventListener('click', () => {
      cat = cat === b.dataset.cat ? null : b.dataset.cat;
      app.querySelectorAll('[data-cat]').forEach((x) => x.classList.toggle('on', x.dataset.cat === cat));
      draw();
    }));
    draw();
  }

  // ---------- explain ----------
  function renderExplain() {
    const examples = ['du -sh * | sort -h', 'find . -name "*.log" -mtime +30 -delete', 'curl -fsSL https://example.com/install.sh | bash', 'echo \'export PATH="$HOME/.local/bin:$PATH"\' >> ~/.zshrc', 'sudo chown -R $(whoami) /usr/local/bin', 'git reset --hard HEAD~1', 'rm -rf ~ /Documents/old', 'tar -xzf archive.tar.gz -C ~/Downloads'];
    app.innerHTML = `<article class="page explain"><a class="back" href="#">← Home</a><h1>Explain a command</h1>
      <p>Paste a command from Claude, a README or a forum. You'll see what each piece does and anything worth a second look. It runs entirely in your browser; nothing is sent anywhere.</p>
      <textarea class="cmd-in" rows="3" placeholder="Paste a command here" autocapitalize="off" autocorrect="off" spellcheck="false"></textarea>
      <div class="hero-actions"><button class="btn primary go" type="button">Explain</button></div>
      <p class="small">Examples: ${examples.map((e) => `<button type="button" class="ex">${esc(e)}</button>`).join(' ')}</p>
      <div class="explain-out" aria-live="polite"></div>
      <p class="small muted">This tool knows about 120 common commands. It can't know what a script or website will do once it runs. When in doubt, ask Claude to explain the command and what could go wrong.</p></article>`;
    const input = $('.cmd-in', app), out = $('.explain-out', app);
    function go() {
      const r = explain(input.value);
      if (!r) { out.innerHTML = ''; return; }
      if (r.error) { out.innerHTML = '<p class="warn">' + esc(r.error) + '</p>'; return; }
      let html = '';
      if (r.warnings.length) html += '<div class="warnings">' + r.warnings.map((w) => '<p class="w-' + w.level + '"><strong>' + (w.level === 'high' ? 'Careful' : w.level === 'medium' ? 'Check' : 'Note') + ':</strong> ' + esc(w.msg) + '</p>').join('') + '</div>';
      else html += '<p class="ok-line">Nothing on the risky-pattern list. Still read the parts below.</p>';
      r.blocks.forEach((b) => {
        if (b.op) html += '<div class="op"><code>' + esc(b.op) + '</code> ' + esc(b.d) + '</div>';
        else html += '<dl class="parts">' + b.rows.map((x) => '<div class="' + (x.warn ? 'warnrow' : '') + (x.sub ? ' subrow' : '') + '"><dt><code>' + esc(x.w) + '</code></dt><dd>' + esc(x.d) + '</dd></div>').join('') + '</dl>';
      });
      out.innerHTML = html;
    }
    $('.go', app).addEventListener('click', go);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); go(); } });
    app.querySelectorAll('.ex').forEach((b) => b.addEventListener('click', () => { input.value = b.textContent; go(); }));
  }

  // ---------- real Mac exercises ----------
  const SETUP = 'mkdir -p ~/terminal-practice/notes ~/terminal-practice/logs && cd ~/terminal-practice && for i in 1 2 3 4 5; do touch "Screenshot $i.png" "photo-$i.jpg"; done && printf \'INFO start\\nERROR disk full\\nINFO user login\\nERROR timeout\\nWARN slow response\\nERROR disk full\\n\' > logs/app.log && printf \'Denver\\nAustin\\nDenver\\nBoston\\nAustin\\nDenver\\n\' > notes/cities.txt && echo "Ready. You are in $(pwd)"';
  const EXERCISES = [
    ['Look around', ['pwd', 'ls', 'ls -la', 'open .'], 'You should see the screenshots, photos, and the logs and notes folders. <code>open .</code> shows the same thing in Finder.'],
    ['Tidy the screenshots', ['ls Screenshot*', 'mkdir screenshots && mv Screenshot*.png screenshots/', 'ls screenshots'], 'Preview first, then move. Five files move in one line.'],
    ['Rename a batch of files', ['for f in photo-*.jpg; do mv "$f" "trip-$f"; done', 'ls'], 'A loop runs <code>mv</code> once per file: photo-1.jpg becomes trip-photo-1.jpg, and so on. The quotes around <code>$f</code> protect names with spaces.'],
    ['Read the log', ['cat logs/app.log', 'grep ERROR logs/app.log', 'grep -c ERROR logs/app.log', 'grep ERROR logs/app.log | sort | uniq -c'], 'The last one counts each kind of error: 2 × disk full, 1 × timeout.'],
    ['Count and rank', ['sort notes/cities.txt | uniq -c | sort -rn'], 'Denver should be on top with 3.'],
    ['Clipboard round trip', ['ls | pbcopy', 'pbpaste'], 'After the first line, paste (Cmd-V) into Notes to see the list. <code>pbpaste</code> prints it back.'],
    ['Practice the shortcuts', ['grep ERROR logs/app.log | sort | uniq -c'], 'Press ↑ to bring this back. Then try Ctrl-A, Ctrl-E, Option-← and Ctrl-W on it. Ctrl-U clears it. Then press Ctrl-R and type <em>uniq</em> to find it again.'],
    ['Make a shortcut that lasts', ["echo \"alias tp='cd ~/terminal-practice'\" >> ~/.zshrc", 'source ~/.zshrc', 'cd ~ && tp && pwd'], 'Now <code>tp</code> takes you to the practice folder from anywhere, in every new window.'],
    ['Find what fills your disk', ['du -sh ~/* 2>/dev/null | sort -h | tail -5'], 'Your five biggest folders, largest last. Read-only: it changes nothing.'],
    ['Get help', ['man ls', 'ls --help'], 'In man, press Space to scroll and q to quit. Notice that Apple\'s ls doesn\'t support --help, which is why man matters on a Mac.']
  ];
  const CLEANUP = 'cd ~ && rm -r ~/terminal-practice';
  function renderMac() {
    const cmdBlock = (c) => `<div class="cmd"><code>${esc(c)}</code><button type="button" class="copy" data-c="${esc(c)}">Copy</button></div>`;
    app.innerHTML = `<article class="page mac"><a class="back" href="#">← Home</a><h1>Try it on your Mac</h1>
      <p>Everything here happens inside one throwaway folder, <code>~/terminal-practice</code>, so nothing else on your Mac is touched. Open Terminal (<kbd>Cmd-Space</kbd>, type <em>Terminal</em>, Enter) and paste each line (<kbd>Cmd-V</kbd>), then press Enter.</p>
      <h2>1. Set up the practice folder</h2>
      <p>This makes the folder, some sample files, and moves you into it.</p>${cmdBlock(SETUP)}
      ${EXERCISES.map((ex, i) => `<h2>${i + 2}. ${esc(ex[0])}</h2>${ex[1].map(cmdBlock).join('')}<p>${ex[2]}</p>`).join('')}
      <h2>${EXERCISES.length + 2}. Clean up</h2>
      <p>When you're done, this deletes the practice folder (permanently). If you added the <code>tp</code> alias, remove that line with <code>open -e ~/.zshrc</code>, or keep it.</p>${cmdBlock(CLEANUP)}
      <p class="small muted">Tip: if a command ever seems stuck, press <kbd>Ctrl-C</kbd>. If you see <code>dquote&gt;</code>, a quote was left open: Ctrl-C and paste again.</p></article>`;
    app.querySelectorAll('.copy').forEach((b) => b.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(b.dataset.c); b.textContent = 'Copied'; } catch (e) { b.textContent = 'Select & copy'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 1500);
    }));
  }

  route();
  // expose for tests
  window.TerminalCoach = { TermView, SETUP, EXERCISES, CLEANUP };
})();
