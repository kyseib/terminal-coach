/*
 * Terminal Coach lessons. Each lesson leads with WHY and WHEN, then HOW.
 * Tasks are checked against the practice terminal's events and files.
 *
 * Task fields:
 *   goal      what to do (HTML)
 *   hint      shown on request
 *   solution  steps for the automated tests: "text" = type + Enter, {k:'ctrl-a'} = key, {t:'x'} = type without Enter
 *   check(t)  returns true when done (see ctx() below)
 *   prefill   optional text placed on the command line when the task starts
 *   cursor    optional cursor position for prefill
 *   quiz      optional {q, options, answer, explain} for a multiple-choice task (no terminal)
 */
(function () {
  'use strict';
  const HOME = '/Users/you';

  function ctx(shell, since) {
    const evs = shell.events.slice(since);
    const cmds = evs.filter((e) => e.type === 'command');
    const keys = evs.filter((e) => e.type === 'key').map((e) => e.key);
    const last = cmds[cmds.length - 1] || null;
    const t = {
      shell,
      cwd: shell.cwd,
      cmds,
      last,
      exists: (p) => shell.exists(p),
      isDir: (p) => shell.isDir(p),
      isFile: (p) => shell.isFile(p),
      read: (p) => shell.read(p),
      list: (p) => shell.list(p) || [],
      ran: (re) => cmds.some((c) => re.test(c.expanded || c.line)),
      ranOk: (re) => cmds.some((c) => re.test(c.expanded || c.line) && c.code === 0),
      typed: (re) => cmds.some((c) => re.test(c.line)),
      out: (re) => cmds.some((c) => re.test(c.out)),
      key: (k) => keys.indexOf(k) >= 0,
      keyCount: (k) => keys.filter((x) => x === k).length,
      alias: (n) => shell.aliases[n],
      env: (n) => shell.env[n],
      clipboard: () => shell.clipboard
    };
    return t;
  }

  const L = [];

  // 1 -------------------------------------------------------------------
  L.push({
    id: 'why',
    title: 'What the Terminal is actually for',
    short: 'When to reach for it, and how to read any command',
    why: `<p>The Terminal is a way to tell your Mac exactly what to do by typing. Finder is great for looking at a few things. The Terminal wins when you need to do something <strong>precise</strong>, <strong>repeated</strong>, or <strong>to a lot of files at once</strong>.</p>`,
    sections: [
      { h: 'Reach for the Terminal when you want to…', html: `
<table class="when">
<tr><td>Rename or move 200 photos</td><td>One line instead of 200 drags</td></tr>
<tr><td>Find every PDF that mentions "invoice"</td><td>Search names <em>and</em> contents in seconds</td></tr>
<tr><td>See what's filling your disk</td><td><code>du -sh * | sort -h</code></td></tr>
<tr><td>Install developer tools</td><td>Homebrew, git, Node, Python all live here</td></tr>
<tr><td>Read a log to see why something broke</td><td>Filter thousands of lines down to the errors</td></tr>
<tr><td>Work on code with git or Claude Code</td><td>They run in the Terminal</td></tr>
<tr><td>Repeat a chore every week</td><td>Save it as a script and run it with one word</td></tr>
</table>
<p>Stick with Finder for browsing, previewing, and one-off drags. Use whichever is faster.</p>` },
      { h: 'How to read any command', html: `
<p>Almost every command has the same shape:</p>
<pre class="anatomy"><span class="a-cmd">ls</span> <span class="a-opt">-l</span> <span class="a-arg">Documents</span></pre>
<ul>
<li><span class="a-cmd">ls</span> is the <strong>command</strong>, the verb: "list".</li>
<li><span class="a-opt">-l</span> is an <strong>option</strong> (also called a flag). It changes how the command behaves: "long form". Options start with a dash and can be combined: <code>-la</code> means <code>-l -a</code>.</li>
<li><span class="a-arg">Documents</span> is an <strong>argument</strong>, the thing to act on.</li>
</ul>
<p>Spaces separate the parts, which is why names with spaces need quotes (you'll see that later).</p>` },
      { h: 'The prompt', html: `
<p>The line ending in <code>%</code> is the <strong>prompt</strong>. On a Mac it shows <code>you@mac ~ %</code>: your user name, the computer's name, and the folder you are in (<code>~</code> means your home folder). It's waiting for you to type. Nothing happens until you press <kbd>Enter</kbd>.</p>
<p>The program reading what you type is called the <strong>shell</strong>. Macs use one called <strong>zsh</strong>. Everything in this course is zsh.</p>` }
    ],
    tasks: [
      { goal: 'Type <code>pwd</code> and press Enter. It prints the folder you are in ("print working directory").', hint: 'Just the three letters: pwd', solution: ['pwd'], check: (t) => t.ranOk(/^pwd\b/) },
      { goal: 'Type <code>ls</code> to list what is in this folder. These are the same folders you see in Finder under your name.', hint: 'ls is short for "list".', solution: ['ls'], check: (t) => t.ranOk(/^ls\s*$/) },
      { goal: 'Now add an option: <code>ls -l</code>. Same list, but with details: permissions, owner, size and date.', hint: 'A space, then a dash and a lowercase L: ls -l', solution: ['ls -l'], check: (t) => t.ranOk(/^ls\s+-[a-zA-Z]*l/) },
      { goal: 'Add an argument: <code>ls -l Documents</code>. Now it lists what is inside Documents.', hint: 'Capital D. Command, option, argument.', solution: ['ls -l Documents'], check: (t) => t.ranOk(/^ls\s+-[a-zA-Z]*l[a-zA-Z]*\s+(\.\/)?Documents\/?$/) }
    ],
    real: ['Open Terminal: press <kbd>Cmd-Space</kbd>, type <em>Terminal</em>, press Enter.', 'Run <code>pwd</code> and <code>ls</code>. Compare with your home folder in Finder.', 'Press <kbd>Cmd-+</kbd> a few times if the text is small. <kbd>Cmd-T</kbd> opens a new tab.'],
    cards: [
      ['In <code>ls -l Documents</code>, what is <code>-l</code>?', 'An <strong>option</strong> (flag). It changes how the command works. Here: long, detailed listing.'],
      ['What does the <code>%</code> at the end of the prompt mean?', 'The shell (zsh) is ready for your next command.'],
      ['When is the Terminal better than Finder?', 'Precise, repeated, or bulk work: many files at once, searching contents, installing tools, reading logs, git and Claude Code.']
    ]
  });

  // 2 -------------------------------------------------------------------
  L.push({
    id: 'nav',
    title: 'Moving around: where am I?',
    short: 'pwd, ls, cd, ~, .. and paths',
    why: `<p>Every command runs <strong>in a folder</strong>. Most "file not found" errors simply mean you're in a different folder than you think. Knowing where you are, and how to get somewhere fast, fixes that.</p>`,
    sections: [
      { h: 'Three commands', html: `<ul>
<li><code>pwd</code>: where am I?</li>
<li><code>ls</code>: what's here?</li>
<li><code>cd folder</code>: go there ("change directory"). <em>Directory</em> is just the old word for folder.</li>
</ul>` },
      { h: 'Shortcuts for places', html: `<table class="when">
<tr><td><code>~</code></td><td>your home folder, <code>/Users/you</code></td></tr>
<tr><td><code>.</code></td><td>the folder you're in</td></tr>
<tr><td><code>..</code></td><td>the folder above this one</td></tr>
<tr><td><code>/</code></td><td>the very top of the disk</td></tr>
<tr><td><code>cd</code> alone</td><td>go home</td></tr>
<tr><td><code>cd -</code></td><td>go back to where you just were (like a Back button)</td></tr>
</table>` },
      { h: 'Relative vs absolute paths', html: `<p>A <strong>relative</strong> path starts from where you are: <code>cd Documents</code> only works if Documents is right here.</p>
<p>An <strong>absolute</strong> path starts from the top, with <code>/</code> or <code>~</code>: <code>cd ~/Documents</code> works from anywhere. When a command from Claude or a website starts with <code>~/</code> or <code>/</code>, it doesn't matter where you are.</p>
<p class="tip">Mac trick: drag a file or folder from Finder into the Terminal window and its full path gets typed for you.</p>` }
    ],
    tasks: [
      { goal: 'Go into your Documents folder: <code>cd Documents</code>. Watch the prompt change.', hint: 'cd Documents (capital D)', solution: ['cd Documents'], check: (t) => t.cwd === HOME + '/Documents' },
      { goal: 'Look around with <code>ls</code>, then go into <code>recipes</code>.', hint: 'cd recipes', solution: ['ls', 'cd recipes'], check: (t) => t.cwd === HOME + '/Documents/recipes' },
      { goal: 'Go up two levels at once with <code>cd ../..</code>. You should be home again.', hint: '.. means "up one". ../.. means up two.', solution: ['cd ../..'], check: (t) => t.cwd === HOME && t.ran(/^cd\s+\.\.\/\.\.\/?$/) },
      { goal: 'Jump straight to a place from anywhere with an absolute path: <code>cd ~/Desktop</code>.', hint: '~ is your home folder, so ~/Desktop is your Desktop wherever you are.', solution: ['cd ~/Desktop'], check: (t) => t.cwd === HOME + '/Desktop' },
      { goal: 'Go back to where you were with <code>cd -</code>.', hint: 'cd, space, dash.', solution: ['cd -'], check: (t) => t.ran(/^cd\s+-$/) },
      { goal: 'Type <code>cd</code> by itself to go home from anywhere. Check with <code>pwd</code>.', hint: 'Just cd, then pwd', solution: ['cd /usr/bin', 'cd', 'pwd'], check: (t) => t.cwd === HOME && t.ranOk(/^pwd/) }
    ],
    real: ['Run <code>cd ~/Desktop</code> then <code>ls</code>. Same files as your Desktop.', 'Type <code>cd </code> (with a space), drag a folder from Finder into the window, press Enter.', 'Run <code>open .</code> to open the current folder in Finder.'],
    cards: [
      ['What does <code>..</code> mean?', 'The folder above the one you are in.'],
      ['Fastest way home?', '<code>cd</code> on its own (or <code>cd ~</code>).'],
      ['What does <code>cd -</code> do?', 'Goes back to the previous folder, like a Back button.'],
      ['Relative vs absolute path?', 'Relative starts from where you are (<code>Documents</code>). Absolute starts from the top (<code>/</code>) or home (<code>~/Documents</code>) and works from anywhere.'],
      ['How do you paste a file\'s full path without typing it?', 'Drag it from Finder into the Terminal window.']
    ]
  });

  // 3 -------------------------------------------------------------------
  L.push({
    id: 'tab',
    title: 'Type less: Tab, Up arrow and Ctrl-R',
    short: 'The three habits that make you fast',
    why: `<p>Fast Terminal users don't type faster. They type <strong>less</strong>. Three keys do most of the work: <kbd>Tab</kbd> finishes names for you, <kbd>↑</kbd> brings back old commands, and <kbd>Ctrl-R</kbd> searches everything you've ever run. Tab also prevents typos: if Tab won't complete it, the name probably isn't there.</p>`,
    sections: [
      { h: 'Tab completion', html: `<p>Type the first few letters of a file, folder or command and press <kbd>Tab</kbd>.</p><ul>
<li>One match: it finishes the name (and adds <code>\\</code> before spaces for you).</li>
<li>Several matches: it fills in what they share. Press <kbd>Tab</kbd> again to see the choices.</li>
<li>Nothing happens: there's no match. Check the spelling or where you are.</li></ul>
<p class="tip">On iPhone, use the <strong>Tab</strong> key in the bar above the keyboard.</p>` },
      { h: 'History', html: `<table class="when">
<tr><td><kbd>↑</kbd> / <kbd>↓</kbd></td><td>step back and forward through past commands</td></tr>
<tr><td><kbd>Ctrl-R</kbd></td><td>search history: type any part of an old command. <kbd>Ctrl-R</kbd> again for older matches, <kbd>Enter</kbd> runs it, <kbd>→</kbd> lets you edit it first</td></tr>
<tr><td><code>!!</code></td><td>the whole last command. Most useful as <code>sudo !!</code></td></tr>
<tr><td><code>!$</code></td><td>the last word of the last command (often a file name)</td></tr>
<tr><td><code>history</code></td><td>numbered list; run one again with <code>!42</code></td></tr>
</table>` }
    ],
    history: ['cat ~/Documents/recipes/pancakes.txt', 'grep -i error ~/logs/app.log', 'du -sh ~/Downloads/*', 'ls -la ~/Desktop'],
    tasks: [
      { goal: 'Type <code>cd ~/Doc</code> and press <kbd>Tab</kbd>. It completes to <code>~/Documents/</code>. Press Enter.', hint: 'Type c d space ~ / D o c, then the Tab key.', solution: [{ t: 'cd ~/Doc' }, { k: 'tab' }, { k: 'enter' }], check: (t) => t.key('tab') && t.cwd === HOME + '/Documents' },
      { goal: 'Now try an ambiguous one: type <code>ls ~/Do</code> and press <kbd>Tab</kbd> twice. It shows <em>Documents</em> and <em>Downloads</em>. Type <code>w</code>, press <kbd>Tab</kbd> again, then Enter.', hint: 'After the list appears, add a w so only Downloads matches.', solution: [{ t: 'ls ~/Do' }, { k: 'tab' }, { k: 'tab' }, { t: 'w' }, { k: 'tab' }, { k: 'enter' }], check: (t) => t.keyCount('tab') >= 2 && t.ranOk(/^ls\s+~?\/?.*Downloads\/?$/) },
      { goal: 'Press <kbd>↑</kbd> to bring back that last command, then Enter to run it again.', hint: 'The up arrow is in the key bar on iPhone.', solution: [{ k: 'up' }, { k: 'enter' }], check: (t) => t.key('up') && t.cmds.length >= 1 },
      { goal: 'Earlier "you" looked at a pancake recipe. Find it without retyping: press <kbd>Ctrl-R</kbd>, type <code>pan</code>, then Enter.', hint: 'Ctrl-R starts a search. On iPhone tap Ctrl in the key bar, then r.', solution: [{ k: 'ctrl-r' }, { t: 'pan' }, { k: 'enter' }], check: (t) => t.key('ctrl-r') && t.ran(/pancakes/) },
      { goal: 'Type <code>!!</code> and press Enter. The shell shows the command it is repeating, then runs it.', hint: 'Two exclamation marks.', solution: ['!!'], check: (t) => t.typed(/^!!$/) },
      { goal: 'Run <code>history</code>, pick any number from the list, and run that one with <code>!</code> and the number, like <code>!2</code>.', hint: 'history, then for example !3', solution: ['history', '!2'], check: (t) => t.typed(/^!\d+$/) && !t.last.failed }
    ],
    real: ['Type <code>cd ~/Des</code> and press Tab.', 'Press Ctrl-R and type part of any command you ran this week.', 'Run <code>history | tail -20</code> to see your last 20 commands.'],
    cards: [
      ['Finish a file or folder name for you', '<kbd>Tab</kbd>. Press it twice to see all choices.'],
      ['Search your command history', '<kbd>Ctrl-R</kbd>, then type part of the command. <kbd>Ctrl-R</kbd> again for older matches.'],
      ['Repeat the last command', '<kbd>↑</kbd> then <kbd>Enter</kbd>, or <code>!!</code>'],
      ['What is <code>!$</code>?', 'The last word of the previous command, usually the file you just used. <code>mkdir photos</code> then <code>cd !$</code>.'],
      ['Tab does nothing. What does that tell you?', 'Nothing matches: a typo, or you are in a different folder than you think.']
    ]
  });

  // 4 -------------------------------------------------------------------
  L.push({
    id: 'edit',
    title: 'Fix a command without retyping it',
    short: 'Ctrl-A, Ctrl-E, Ctrl-W, Ctrl-U, Ctrl-C, Ctrl-L',
    why: `<p>You can't click into the middle of a command like in a document (well, sort of: Option-click works in Terminal). Holding the arrow key is slow. These shortcuts jump and delete in big chunks. They are the same in most Mac text boxes too, so they pay off everywhere.</p>`,
    sections: [
      { h: 'The shortcuts', html: `<table class="when keys">
<tr><td><kbd>Ctrl-A</kbd></td><td>jump to the start of the line (<strong>A</strong> is the start of the alphabet)</td></tr>
<tr><td><kbd>Ctrl-E</kbd></td><td>jump to the <strong>E</strong>nd</td></tr>
<tr><td><kbd>Ctrl-W</kbd></td><td>delete the <strong>W</strong>ord before the cursor</td></tr>
<tr><td><kbd>Ctrl-U</kbd></td><td>delete the whole line (in zsh)</td></tr>
<tr><td><kbd>Ctrl-K</kbd></td><td><strong>K</strong>ill everything after the cursor</td></tr>
<tr><td><kbd>Ctrl-Y</kbd></td><td>paste back what you just deleted (<strong>Y</strong>ank)</td></tr>
<tr><td><kbd>Option-←</kbd> / <kbd>Option-→</kbd></td><td>jump a word at a time (if not, <kbd>Esc</kbd> then <kbd>B</kbd> or <kbd>F</kbd>)</td></tr>
<tr><td><kbd>Ctrl-C</kbd></td><td><strong>C</strong>ancel: abandon this line, or stop a running command</td></tr>
<tr><td><kbd>Ctrl-L</kbd></td><td>c<strong>L</strong>ear the screen (in Terminal, <kbd>Cmd-K</kbd> clears the scrollback too)</td></tr>
</table>
<p class="tip">It's the <strong>Control</strong> key, not Command. Ctrl-C in the Terminal means "stop", not "copy". To copy, select text and use <kbd>Cmd-C</kbd> as usual.</p>` }
    ],
    tasks: [
      { prefill: 'cho Hello from the Terminal', goal: 'The command below is missing its first letter. Press <kbd>Ctrl-A</kbd> to jump to the start, type <code>e</code>, then Enter.', hint: 'Ctrl-A, then e, then Enter. On iPhone: tap Ctrl, then a.', solution: [{ k: 'ctrl-a' }, { t: 'e' }, { k: 'enter' }], check: (t) => (t.key('ctrl-a') || t.key('home')) && t.ranOk(/^echo Hello from the Terminal$/) },
      { prefill: 'grep ERROR ~/logs/app.log', cursor: 0, goal: 'The cursor is at the start. Press <kbd>Ctrl-E</kbd> to jump to the end, then add <code> | wc -l</code> and Enter (it counts the error lines).', hint: 'Ctrl-E, then type a space, a pipe | , space, wc -l', solution: [{ k: 'ctrl-e' }, { t: ' | wc -l' }, { k: 'enter' }], check: (t) => (t.key('ctrl-e') || t.key('end')) && t.ranOk(/grep ERROR .*\|\s*wc -l/) },
      { prefill: 'cat ~/Documents/wrong-file.txt', goal: 'Wrong file. Press <kbd>Ctrl-W</kbd> once to delete the whole path, then type <code>~/Documents/notes.txt</code> (try Tab!) and Enter.', hint: 'Ctrl-W deletes back to the previous space.', solution: [{ k: 'ctrl-w' }, { t: '~/Documents/notes.txt' }, { k: 'enter' }], check: (t) => (t.key('ctrl-w') || t.key('alt-backspace')) && t.ranOk(/^cat ~\/Documents\/notes\.txt$/) },
      { prefill: 'cp -r ~/Pictures ~/Desktop/old-pictures-backup-from-last-year', goal: 'Changed your mind about this long command? Press <kbd>Ctrl-U</kbd> to wipe the line, then run <code>pwd</code>.', hint: 'Ctrl-U clears everything, then type pwd.', solution: [{ k: 'ctrl-u' }, 'pwd'], check: (t) => t.key('ctrl-u') && t.ranOk(/^pwd$/) && !t.ran(/^cp /) },
      { prefill: 'mv ~/Desktop/todo.txt ~/Documents/', goal: 'Move the cursor back one word at a time with <kbd>Option-←</kbd> (or <kbd>Esc</kbd> then <kbd>B</kbd>). Then press <kbd>Ctrl-E</kbd> and Enter.', hint: 'Option plus the left arrow. On iPhone: Esc, then b.', solution: [{ k: 'alt-left' }, { k: 'ctrl-e' }, { k: 'enter' }], check: (t) => (t.key('alt-left') || t.key('alt-b')) && t.cmds.length >= 1 },
      { goal: 'Run <code>ping apple.com</code>. It never stops on its own. Press <kbd>Ctrl-C</kbd> to stop it.', hint: 'Ctrl-C is the universal "stop". On iPhone: Ctrl, then c.', solution: ['ping apple.com', { k: 'ctrl-c' }], check: (t) => t.ran(/^ping /) && t.key('ctrl-c') },
      { goal: 'Clear the screen with <kbd>Ctrl-L</kbd>.', hint: 'Ctrl, then L.', solution: [{ k: 'ctrl-l' }], check: (t) => t.key('ctrl-l') }
    ],
    real: ['Type a long command, then practice Ctrl-A, Ctrl-E, Ctrl-W and Ctrl-U on it without pressing Enter.', 'Hold Option and click in the middle of a command to move the cursor there.', 'Run <code>ping apple.com</code> and stop it with Ctrl-C.'],
    cards: [
      ['Jump to the start of the line', '<kbd>Ctrl-A</kbd>'],
      ['Jump to the end of the line', '<kbd>Ctrl-E</kbd>'],
      ['Delete the word before the cursor', '<kbd>Ctrl-W</kbd> (or <kbd>Option-Delete</kbd>)'],
      ['Wipe the whole line', '<kbd>Ctrl-U</kbd>'],
      ['Delete from the cursor to the end', '<kbd>Ctrl-K</kbd>'],
      ['Paste back what you just deleted', '<kbd>Ctrl-Y</kbd>'],
      ['Stop a running command', '<kbd>Ctrl-C</kbd>'],
      ['Clear the screen', '<kbd>Ctrl-L</kbd> (or <kbd>Cmd-K</kbd> in Terminal)'],
      ['Move by whole words', '<kbd>Option-←</kbd> / <kbd>Option-→</kbd>, or <kbd>Esc</kbd> then <kbd>B</kbd> / <kbd>F</kbd>']
    ]
  });

  // 5 -------------------------------------------------------------------
  L.push({
    id: 'files',
    title: 'Make, copy, move, rename and delete',
    short: 'mkdir, touch, cp, mv, rm, and why rm is different',
    why: `<p>This is everyday file work, the same things you do in Finder, but scriptable and exact. One big difference: <strong><code>rm</code> does not use the Trash</strong>. Deleted means gone.</p>`,
    sections: [
      { h: 'The commands', html: `<table class="when">
<tr><td><code>mkdir photos</code></td><td>make a folder (<code>-p</code> makes nested folders: <code>mkdir -p a/b/c</code>)</td></tr>
<tr><td><code>touch notes.txt</code></td><td>make an empty file</td></tr>
<tr><td><code>cp a.txt b.txt</code></td><td>copy (<code>cp -r</code> for folders)</td></tr>
<tr><td><code>mv a.txt b.txt</code></td><td>rename</td></tr>
<tr><td><code>mv a.txt Documents/</code></td><td>move into a folder</td></tr>
<tr><td><code>rm a.txt</code></td><td>delete a file, permanently</td></tr>
<tr><td><code>rm -r folder</code></td><td>delete a folder and everything in it, permanently</td></tr>
</table>
<p>Notice: <code>mv</code> is both move and rename. Renaming is just moving to a new name.</p>` },
      { h: 'Staying safe with rm', html: `<ul>
<li>Run <code>ls</code> with the same name first. Whatever <code>ls</code> shows is what <code>rm</code> will delete.</li>
<li><code>rm -i</code> asks before each file.</li>
<li>Be very careful with <code>rm -rf</code>: <code>-r</code> means everything inside, <code>-f</code> means never ask. It's fine on a folder you just made; it's how people lose work when the path is wrong.</li>
<li>Want a safety net? <code>brew install trash</code> gives you a <code>trash</code> command that uses the real Trash.</li>
</ul>
<p class="tip">No news is good news: when these commands work, they print nothing.</p>` }
    ],
    tasks: [
      { goal: 'Make a folder called <code>practice</code> and go into it.', hint: 'mkdir practice, then cd practice', solution: ['mkdir practice', 'cd practice'], check: (t) => t.cwd === HOME + '/practice' },
      { goal: 'Create an empty file: <code>touch ideas.txt</code>. Check it with <code>ls</code>.', hint: 'touch ideas.txt', solution: ['touch ideas.txt', 'ls'], check: (t) => t.isFile(HOME + '/practice/ideas.txt') },
      { goal: 'Copy it: <code>cp ideas.txt ideas-backup.txt</code>.', hint: 'cp, the original, then the new name.', solution: ['cp ideas.txt ideas-backup.txt'], check: (t) => t.isFile(HOME + '/practice/ideas-backup.txt') && t.isFile(HOME + '/practice/ideas.txt') },
      { goal: 'Rename <code>ideas.txt</code> to <code>plans.txt</code> with <code>mv</code>.', hint: 'mv ideas.txt plans.txt', solution: ['mv ideas.txt plans.txt'], check: (t) => t.isFile(HOME + '/practice/plans.txt') && !t.exists(HOME + '/practice/ideas.txt') },
      { goal: 'Move <code>plans.txt</code> into your Documents folder: <code>mv plans.txt ~/Documents/</code>.', hint: 'The trailing / makes it clear the target is a folder.', solution: ['mv plans.txt ~/Documents/'], check: (t) => t.isFile(HOME + '/Documents/plans.txt') },
      { goal: 'Delete the backup copy with <code>rm ideas-backup.txt</code>. Then <code>ls</code> to confirm. (Remember: no Trash.)', hint: 'rm ideas-backup.txt', solution: ['rm ideas-backup.txt', 'ls'], check: (t) => !t.exists(HOME + '/practice/ideas-backup.txt') && t.ran(/^rm /) },
      { goal: 'Go home, then remove the now-empty practice folder with <code>rmdir practice</code> (or <code>rm -r practice</code>).', hint: 'cd, then rmdir practice', solution: ['cd', 'rmdir practice'], check: (t) => !t.exists(HOME + '/practice') }
    ],
    real: ['Make a playground: <code>mkdir ~/terminal-practice</code> and <code>cd ~/terminal-practice</code>.', 'Try <code>touch a.txt</code>, <code>cp a.txt b.txt</code>, <code>mv b.txt c.txt</code>, <code>ls</code>.', 'Delete with <code>rm -i c.txt</code> so it asks first.'],
    cards: [
      ['Rename a file', '<code>mv old-name new-name</code>'],
      ['Copy a whole folder', '<code>cp -r folder copy-of-folder</code>'],
      ['Make nested folders in one go', '<code>mkdir -p a/b/c</code>'],
      ['Does <code>rm</code> use the Trash?', 'No. It deletes permanently. Check with <code>ls</code> first, or use <code>rm -i</code>.'],
      ['What do <code>-r</code> and <code>-f</code> mean in <code>rm -rf</code>?', '<code>-r</code>: the folder and everything inside. <code>-f</code>: never ask, ignore errors. Double-check the path.']
    ]
  });

  // 6 -------------------------------------------------------------------
  L.push({
    id: 'batch',
    title: 'Wildcards: many files at once',
    short: '* ? {} and names with spaces',
    why: `<p>This is where the Terminal beats Finder by a mile. A <strong>wildcard</strong> describes many names at once, so one command can move every screenshot, list every PDF, or make ten folders.</p>`,
    sections: [
      { h: 'Wildcards', html: `<table class="when">
<tr><td><code>*</code></td><td>any characters: <code>*.pdf</code> is every PDF here</td></tr>
<tr><td><code>?</code></td><td>exactly one character: <code>photo-00?.jpg</code></td></tr>
<tr><td><code>**/</code></td><td>in this folder and every folder below: <code>ls **/*.pdf</code></td></tr>
<tr><td><code>{a,b}</code></td><td>makes several words: <code>mkdir {2025,2026}</code> makes two folders</td></tr>
<tr><td><code>{1..5}</code></td><td>a range: <code>touch day{1..5}.txt</code></td></tr>
</table>
<p>The shell expands these <em>before</em> the command runs, so <code>mv *.png Pics/</code> becomes <code>mv a.png b.png c.png Pics/</code>. Tip: run <code>ls</code> or <code>echo</code> with the same pattern first to preview what it matches.</p>
<p>If nothing matches, zsh stops with <code>zsh: no matches found</code> and runs nothing.</p>` },
      { h: 'Names with spaces', html: `<p>Spaces separate arguments, so <code>cat meeting notes.txt</code> means two files: "meeting" and "notes.txt". Fix it with quotes or a backslash:</p>
<pre>cat "meeting notes.txt"
cat meeting\\ notes.txt</pre>
<p>Tab completion adds the backslashes for you.</p>` }
    ],
    tasks: [
      { goal: 'Go to your Desktop and list only the PDFs: <code>ls *.pdf</code>.', hint: 'cd ~/Desktop, then ls *.pdf', solution: ['cd ~/Desktop', 'ls *.pdf'], check: (t) => t.ranOk(/^ls\s+\*\.pdf$/) && t.cwd === HOME + '/Desktop' },
      { goal: 'Preview the screenshots first: <code>ls Screenshot*</code>.', hint: 'The * matches the rest of each name, spaces and all.', solution: ['ls Screenshot*'], check: (t) => t.ranOk(/^ls\s+Screenshot\*/) },
      { goal: 'Make a folder called <code>Screenshots</code>, then move them all in one go: <code>mv Screenshot*.png Screenshots/</code>.', hint: 'mkdir Screenshots, then mv Screenshot*.png Screenshots/. The .png part keeps the folder itself from matching.', solution: ['mkdir Screenshots', 'mv Screenshot*.png Screenshots/'], check: (t) => t.list(HOME + '/Desktop/Screenshots').length === 3 && !t.list(HOME + '/Desktop').some((n) => /^Screenshot .*\.png$/.test(n)) },
      { goal: 'Read the file with a space in its name: <code>cat "meeting notes.txt"</code>.', hint: 'Quotes keep the two words together.', solution: ['cat "meeting notes.txt"'], check: (t) => t.ranOk(/^cat\s+("meeting notes\.txt"|'meeting notes\.txt'|meeting\\ notes\.txt)$/) },
      { goal: 'Make a folder for each month of a project in one line: <code>mkdir -p trip/{march,april,may}</code>. Then <code>ls trip</code>.', hint: 'No spaces inside the braces.', solution: ['mkdir -p trip/{march,april,may}', 'ls trip'], check: (t) => ['march', 'april', 'may'].every((m) => t.isDir(HOME + '/Desktop/trip/' + m)) },
      { goal: 'Find every PDF anywhere under your home folder with <code>ls ~/**/*.pdf</code>.', hint: '** means "any folders in between".', solution: ['ls ~/**/*.pdf'], check: (t) => t.ranOk(/^ls\s+~\/\*\*\/\*\.pdf$/) }
    ],
    real: ['In your <code>~/terminal-practice</code> folder, run <code>touch photo{1..20}.jpg</code>.', 'Run <code>mkdir photos</code> then <code>mv *.jpg photos/</code>.', 'Clean up your real Desktop: <code>cd ~/Desktop</code>, <code>ls Screenshot*</code> to preview, then <code>mkdir -p ~/Pictures/Screenshots</code> and <code>mv Screenshot*.png ~/Pictures/Screenshots/</code>.'],
    cards: [
      ['Every .pdf in this folder', '<code>*.pdf</code>'],
      ['Every .pdf here and in all subfolders (zsh)', '<code>**/*.pdf</code>'],
      ['Make day1.txt to day5.txt in one command', '<code>touch day{1..5}.txt</code>'],
      ['Open a file named <em>meeting notes.txt</em>', '<code>cat "meeting notes.txt"</code> or <code>cat meeting\\ notes.txt</code>'],
      ['How to preview what a wildcard will match before mv or rm?', 'Run <code>ls</code> (or <code>echo</code>) with the same pattern first.']
    ]
  });

  // 7 -------------------------------------------------------------------
  L.push({
    id: 'read',
    title: 'Reading files and logs',
    short: 'cat, head, tail, tail -f, wc, less',
    why: `<p>When an app, a server or an install goes wrong, the answer is usually in a text file called a <strong>log</strong>. Logs can be thousands of lines long. These commands let you peek at just the part that matters: the start, the end, or new lines as they appear.</p>`,
    sections: [
      { h: 'The commands', html: `<table class="when">
<tr><td><code>cat file</code></td><td>print the whole thing (good for short files)</td></tr>
<tr><td><code>less file</code></td><td>scroll a long file: Space, b, <code>/word</code> to search, <kbd>q</kbd> to quit</td></tr>
<tr><td><code>head -n 5 file</code></td><td>the first 5 lines</td></tr>
<tr><td><code>tail -n 5 file</code></td><td>the last 5 lines (logs add to the end, so the newest stuff is here)</td></tr>
<tr><td><code>tail -f file</code></td><td>keep watching and print new lines as they come in. <kbd>Ctrl-C</kbd> to stop</td></tr>
<tr><td><code>wc -l file</code></td><td>count the lines</td></tr>
</table>
<p class="tip">Stuck inside <code>less</code> or <code>man</code>? Press <kbd>q</kbd>. Stuck in anything else? Try <kbd>Ctrl-C</kbd>.</p>` }
    ],
    tasks: [
      { goal: 'Go to <code>~/logs</code> and see how long <code>app.log</code> is with <code>wc -l app.log</code>.', hint: 'cd ~/logs, then wc -l app.log', solution: ['cd ~/logs', 'wc -l app.log'], check: (t) => t.ranOk(/^wc\s+-l\s+(\.\/)?app\.log$/) },
      { goal: 'Look at the first 5 lines: <code>head -n 5 app.log</code>.', hint: 'head -n 5 app.log', solution: ['head -n 5 app.log'], check: (t) => t.ranOk(/^head\s+(-n\s*5|-5)\s+app\.log$/) },
      { goal: 'Now the newest 3 lines, at the end: <code>tail -n 3 app.log</code>.', hint: 'tail -n 3 app.log', solution: ['tail -n 3 app.log'], check: (t) => t.ranOk(/^tail\s+(-n\s*3|-3)\s+app\.log$/) },
      { goal: 'Watch the log live: <code>tail -f app.log</code>. New lines appear every couple of seconds. When you have seen a few, press <kbd>Ctrl-C</kbd>.', hint: 'tail -f app.log, wait, then Ctrl-C.', solution: ['tail -f app.log', { k: 'ctrl-c' }], check: (t) => t.ran(/^tail\s+-f/) && t.key('ctrl-c') },
      { goal: 'Print a short file in full with line numbers: <code>cat -n ~/Desktop/todo.txt</code>.', hint: 'cat -n adds numbers.', solution: ['cat -n ~/Desktop/todo.txt'], check: (t) => t.ranOk(/^cat\s+-n\s+.*todo\.txt$/) }
    ],
    real: ['Watch your Mac\'s install log: <code>tail -f /var/log/install.log</code> (Ctrl-C to stop).', 'Read a long file with <code>less</code>, search it with <code>/</code>, quit with <kbd>q</kbd>.', 'Count lines in any file: <code>wc -l ~/.zshrc</code>.'],
    cards: [
      ['See the newest lines of a log', '<code>tail -n 20 file</code>'],
      ['Watch a log as it grows', '<code>tail -f file</code>, and <kbd>Ctrl-C</kbd> to stop'],
      ['Count lines in a file', '<code>wc -l file</code>'],
      ['How do you get out of <code>less</code> or <code>man</code>?', 'Press <kbd>q</kbd>.'],
      ['First 5 lines of a file', '<code>head -n 5 file</code>']
    ]
  });

  // 8 -------------------------------------------------------------------
  L.push({
    id: 'search',
    title: 'Finding files and text',
    short: 'find, grep, mdfind',
    why: `<p>"Where did I save that?" and "Which file mentions this?" are two of the best reasons to open the Terminal. <code>find</code> searches by <strong>name</strong>. <code>grep</code> searches <strong>inside</strong> files. <code>mdfind</code> asks Spotlight, which is instant.</p>`,
    sections: [
      { h: 'find: by name', html: `<pre>find . -name "*.pdf"         every PDF here and below
find ~ -iname "*resume*"     ignore upper/lower case
find . -type d -name "src"   folders only
find . -size +100M           files over 100 MB</pre>
<p>Put the pattern in quotes so the shell doesn't expand the <code>*</code> itself.</p>
<p class="tip">Searching from <code>/</code> prints lots of "Permission denied". Add <code>2>/dev/null</code> to hide those errors.</p>` },
      { h: 'grep: inside files', html: `<pre>grep ERROR app.log        lines containing ERROR
grep -i error app.log     any capitalization
grep -n ERROR app.log     with line numbers
grep -c ERROR app.log     just the count
grep -v INFO app.log      lines that DON'T match
grep -r "TODO" .          every file in this folder and below
grep -rl "TODO" .         just the file names</pre>` },
      { h: 'mdfind: Spotlight (Mac only)', html: `<p><code>mdfind invoice</code> finds files whose name <em>or contents</em> match, across your whole Mac, instantly. <code>mdfind -name resume</code> matches names only.</p>` }
    ],
    tasks: [
      { goal: 'From home, find every PDF: <code>find . -name "*.pdf"</code>.', hint: 'The quotes matter.', solution: ['find . -name "*.pdf"'], check: (t) => t.ranOk(/^find\s+\S+\s+-i?name\s+["']?\*\.pdf["']?$/) },
      { goal: 'Find anything with "report" in its name, ignoring case: <code>find ~ -iname "*report*"</code>.', hint: '-iname ignores case.', solution: ['find ~ -iname "*report*"'], check: (t) => t.ranOk(/^find\s+\S+\s+-iname\s+["']\*report\*["']$/) },
      { goal: 'Show every ERROR line in the log, with line numbers: <code>grep -n ERROR ~/logs/app.log</code>.', hint: 'grep -n ERROR ~/logs/app.log', solution: ['grep -n ERROR ~/logs/app.log'], check: (t) => t.ranOk(/^grep\s+-n\s+["']?ERROR["']?\s+\S*app\.log$/) },
      { goal: 'Count the warnings: <code>grep -c WARN ~/logs/app.log</code>.', hint: '-c counts matching lines.', solution: ['grep -c WARN ~/logs/app.log'], check: (t) => t.out(/^3$/m) && t.ran(/grep\s+-c\s+["']?WARN/) },
      { goal: 'Which files in your home folder mention "Terminal"? <code>grep -rl Terminal ~</code>.', hint: '-r searches folders, -l lists just names.', solution: ['grep -rl Terminal ~'], check: (t) => t.ran(/^grep\s+-(rl|lr|r\s+-l|l\s+-r)\s+["']?Terminal["']?\s+\S+$/) && t.out(/notes\.txt/) },
      { goal: 'Ask Spotlight: <code>mdfind invoice</code>.', hint: 'mdfind, then the word.', solution: ['mdfind invoice'], check: (t) => t.ranOk(/^mdfind\s+.*invoice/i) }
    ],
    real: ['Find big files: <code>find ~/Downloads -size +100M</code>.', 'Search your notes: <code>grep -ri "password" ~/Documents</code> (useful for finding old notes).', 'Try Spotlight from the Terminal: <code>mdfind -name resume</code>.'],
    cards: [
      ['Find files by name under the current folder', '<code>find . -name "*.txt"</code>'],
      ['Search inside files for a word', '<code>grep word file</code>, or <code>grep -r word .</code> for a whole folder'],
      ['grep, ignoring upper/lower case', '<code>grep -i</code>'],
      ['Lines that do NOT match', '<code>grep -v</code>'],
      ['Hide "Permission denied" errors from find', 'Add <code>2>/dev/null</code>'],
      ['Spotlight search from the Terminal', '<code>mdfind query</code>']
    ]
  });

  // 9 -------------------------------------------------------------------
  L.push({
    id: 'pipes',
    title: 'Pipes and redirection: combine commands',
    short: '| > >> and building answers step by step',
    why: `<p>This is the Terminal's real superpower. Each command does one small job. The pipe <code>|</code> sends one command's output into the next, so you can build an answer step by step: "find the errors, then count them, then sort them". <code>&gt;</code> saves the result to a file.</p>`,
    sections: [
      { h: 'The symbols', html: `<table class="when">
<tr><td><code>a | b</code></td><td>send a's output into b</td></tr>
<tr><td><code>a &gt; file</code></td><td>save output to a file, <strong>replacing</strong> what was there</td></tr>
<tr><td><code>a &gt;&gt; file</code></td><td>add output to the end of a file</td></tr>
<tr><td><code>a &lt; file</code></td><td>use a file as input</td></tr>
<tr><td><code>2&gt;/dev/null</code></td><td>throw away error messages</td></tr>
</table>
<p class="warn">Careful: <code>&gt;</code> replaces the file without asking. Use <code>&gt;&gt;</code> to add.</p>` },
      { h: 'Handy helpers to pipe into', html: `<table class="when">
<tr><td><code>sort</code></td><td>sort lines (<code>-r</code> reverse, <code>-n</code> by number, <code>-h</code> by size)</td></tr>
<tr><td><code>uniq -c</code></td><td>count repeated lines (sort first)</td></tr>
<tr><td><code>head</code> / <code>tail</code></td><td>keep the top or bottom few</td></tr>
<tr><td><code>wc -l</code></td><td>count lines</td></tr>
<tr><td><code>grep</code></td><td>keep matching lines</td></tr>
<tr><td><code>cut -d , -f 2</code></td><td>pick a column</td></tr>
</table>
<p>Build pipelines one step at a time: run the first part, look, add <code>| next</code>, look again. <kbd>↑</kbd> makes that quick.</p>` }
    ],
    tasks: [
      { goal: 'Count the errors in the log by piping: <code>grep ERROR ~/logs/app.log | wc -l</code>.', hint: 'grep finds them, wc -l counts them.', solution: ['grep ERROR ~/logs/app.log | wc -l'], check: (t) => t.ranOk(/grep\s+.*ERROR.*\|\s*wc\s+-l/) },
      { goal: 'Which city has the most visitors? Build it up: <code>sort ~/logs/visitors.txt</code>, then add <code>| uniq -c</code>, then <code>| sort -rn</code>, then <code>| head -3</code>.', hint: 'Final: sort ~/logs/visitors.txt | uniq -c | sort -rn | head -3', solution: ['sort ~/logs/visitors.txt', 'sort ~/logs/visitors.txt | uniq -c', 'sort ~/logs/visitors.txt | uniq -c | sort -rn | head -3'], check: (t) => t.ranOk(/sort .*visitors\.txt\s*\|\s*uniq -c\s*\|\s*sort -(rn|nr)\s*\|\s*head/) },
      { goal: 'Save just the errors to a new file: <code>grep ERROR ~/logs/app.log &gt; ~/errors.txt</code>. Then <code>cat ~/errors.txt</code>.', hint: '> writes the output into a file instead of the screen.', solution: ['grep ERROR ~/logs/app.log > ~/errors.txt', 'cat ~/errors.txt'], check: (t) => (t.read(HOME + '/errors.txt') || '').split('\n').filter(Boolean).length === 6 },
      { goal: 'Add a line to the end of your to-do list: <code>echo "buy milk" &gt;&gt; ~/Desktop/todo.txt</code>, then <code>cat</code> it.', hint: 'Two arrows add instead of replacing.', solution: ['echo "buy milk" >> ~/Desktop/todo.txt', 'cat ~/Desktop/todo.txt'], check: (t) => /call the dentist[\s\S]*buy milk/.test(t.read(HOME + '/Desktop/todo.txt') || '') },
      { goal: 'Search your own history: <code>history 1 | grep grep</code> lists every grep you have run.', hint: 'history 1 shows all of it.', solution: ['history 1 | grep grep'], check: (t) => t.ranOk(/^history.*\|\s*grep/) },
      { goal: 'Pick a column from a CSV: <code>cut -d , -f 2 ~/Downloads/data.csv | sort | uniq -c</code> counts customers per city.', hint: '-d , splits on commas, -f 2 keeps the 2nd column.', solution: ['cut -d , -f 2 ~/Downloads/data.csv | sort | uniq -c'], check: (t) => t.ranOk(/cut\s+-d\s*,?\s*,?\s*-f\s*2.*data\.csv\s*\|\s*sort\s*\|\s*uniq\s+-c/) || t.out(/2 Denver/) }
    ],
    real: ['See your most-used commands: <code>history 1 | awk \'{print $2}\' | sort | uniq -c | sort -rn | head</code>.', 'Save a listing: <code>ls -la ~ &gt; ~/Desktop/home-listing.txt</code>.', 'Count files in Downloads: <code>ls ~/Downloads | wc -l</code>.'],
    cards: [
      ['What does <code>|</code> do?', 'Sends the output of the command on the left into the command on the right.'],
      ['<code>&gt;</code> vs <code>&gt;&gt;</code>', '<code>&gt;</code> replaces the file. <code>&gt;&gt;</code> adds to the end.'],
      ['Count how many times each line appears', '<code>sort | uniq -c</code> (then <code>| sort -rn</code> for most first)'],
      ['Count matching lines', '<code>grep word file | wc -l</code> or <code>grep -c word file</code>'],
      ['Throw away error messages', '<code>2&gt;/dev/null</code>']
    ]
  });

  // 10 ------------------------------------------------------------------
  L.push({
    id: 'mac',
    title: 'Mac-only superpowers',
    short: 'open, pbcopy, pbpaste, say, du, caffeinate',
    why: `<p>macOS adds commands that connect the Terminal to the rest of your Mac. They're small, but they're the ones you'll use every day: jump to Finder, copy output straight to the clipboard, or see what's eating your disk.</p>`,
    sections: [
      { h: 'The commands', html: `<table class="when">
<tr><td><code>open .</code></td><td>open this folder in Finder</td></tr>
<tr><td><code>open file.pdf</code></td><td>open with the default app, like double-clicking</td></tr>
<tr><td><code>open -a "Visual Studio Code" .</code></td><td>open with a specific app</td></tr>
<tr><td><code>open https://…</code></td><td>open a link in your browser</td></tr>
<tr><td><code>… | pbcopy</code></td><td>copy output to the clipboard</td></tr>
<tr><td><code>pbpaste</code></td><td>print what's on the clipboard (pipe it or save it)</td></tr>
<tr><td><code>say "done"</code></td><td>speak out loud. Try <code>long-command; say done</code></td></tr>
<tr><td><code>du -sh * | sort -h</code></td><td>size of everything here, biggest last</td></tr>
<tr><td><code>caffeinate</code></td><td>keep the Mac awake until <kbd>Ctrl-C</kbd></td></tr>
<tr><td><code>mdfind</code></td><td>Spotlight search (from the last lesson)</td></tr>
</table>` }
    ],
    clipboard: 'Maria\nDevon\nPriya\nSam\nDevon\n',
    tasks: [
      { goal: 'Open your Downloads folder in Finder: <code>cd ~/Downloads</code> then <code>open .</code>.', hint: 'The dot means "here".', solution: ['cd ~/Downloads', 'open .'], check: (t) => t.ranOk(/^open\s+(\.|~\/Downloads\/?)$/) },
      { goal: 'What is taking up space? <code>du -sh * | sort -h</code>. The biggest item is at the bottom.', hint: 'du = disk usage, -s summary, -h human sizes.', solution: ['du -sh * | sort -h'], check: (t) => t.ranOk(/^du\s+-(sh|hs)\s+.*\|\s*sort\s+-h/) },
      { goal: 'Pretend you copied a list of names from an email. See it with <code>pbpaste</code>, then de-duplicate it: <code>pbpaste | sort -u</code>.', hint: 'Press ↑ after the first one and add | sort -u', solution: ['pbpaste', 'pbpaste | sort -u'], check: (t) => t.ranOk(/^pbpaste\s*\|\s*sort\s+-u/) || t.ranOk(/^pbpaste\s*\|\s*sort\s*\|\s*uniq/) },
      { goal: 'Copy the current path to the clipboard: <code>pwd | pbcopy</code>.', hint: 'pwd prints it, pbcopy copies it.', solution: ['pwd | pbcopy'], check: (t) => /\/Users\/you/.test(t.clipboard()) && t.ran(/pbcopy/) },
      { goal: 'Make your Mac talk: <code>say "all done"</code>. Chained after a long command, it tells you when it finishes.', hint: 'say, then the words in quotes.', solution: ['say "all done"'], check: (t) => t.ran(/^say\s+/) }
    ],
    real: ['Run <code>open .</code> in any folder.', 'Copy a long path: <code>pwd | pbcopy</code>, then paste it into Notes.', 'Find your biggest folders: <code>cd ~ &amp;&amp; du -sh * | sort -h</code>.', 'Before a long download, run <code>caffeinate</code> in a separate tab.'],
    cards: [
      ['Open the current folder in Finder', '<code>open .</code>'],
      ['Copy a command\'s output to the clipboard', '<code>command | pbcopy</code>'],
      ['Save the clipboard to a file', '<code>pbpaste &gt; file.txt</code>'],
      ['Sizes of everything here, sorted', '<code>du -sh * | sort -h</code>'],
      ['Keep the Mac awake for a while', '<code>caffeinate</code> (Ctrl-C to stop)'],
      ['Open a folder in VS Code', '<code>open -a "Visual Studio Code" .</code> (or <code>code .</code> once set up)']
    ]
  });

  // 11 ------------------------------------------------------------------
  L.push({
    id: 'perms',
    title: 'Permissions, sudo and "Permission denied"',
    short: 'Reading ls -l, chmod +x, and using sudo safely',
    why: `<p>"Permission denied" is one of the most common errors, and the fix is usually small. Every file says who may <strong>read</strong> it, <strong>write</strong> it, and <strong>run</strong> it. <code>sudo</code> runs one command as the administrator, which is powerful and occasionally necessary, but it's also how mistakes get big.</p>`,
    sections: [
      { h: 'Reading ls -l', html: `<pre>-rwxr-xr-x  1 you  staff  120 Dec 1 09:14 backup.sh</pre>
<p>The first part, <code>-rwxr-xr-x</code>, reads in groups:</p>
<ul><li>first character: <code>-</code> file or <code>d</code> folder</li>
<li><code>rwx</code>: what <strong>you</strong> (the owner) can do: read, write, execute (run)</li>
<li><code>r-x</code>: the group</li><li><code>r-x</code>: everyone else</li></ul>
<p>A dash means "not allowed".</p>` },
      { h: 'Fixes', html: `<table class="when">
<tr><td><code>chmod +x script.sh</code></td><td>let a script run</td></tr>
<tr><td><code>sudo command</code></td><td>run one command as admin. It asks for your Mac password; <strong>nothing shows while you type</strong>, that's normal</td></tr>
<tr><td><code>sudo !!</code></td><td>"do that again, as admin"</td></tr>
</table>
<p class="warn">Before using sudo, ask: <em>why</em> does this need admin? Changing system files, yes. Installing with Homebrew, never (<code>brew</code> refuses sudo). Commands from a random website that start with <code>sudo</code> deserve a second look.</p>
<p class="tip">Avoid <code>chmod 777</code>. It lets every user and program change the file. <code>chmod +x</code> is almost always what you wanted.</p>` }
    ],
    tasks: [
      { goal: 'Go to <code>~/scripts</code> and look at the details: <code>ls -l</code>. Notice <code>backup.sh</code> has no <code>x</code>.', hint: 'cd ~/scripts, then ls -l', solution: ['cd ~/scripts', 'ls -l'], check: (t) => t.cwd === HOME + '/scripts' && t.ranOk(/^ls\s+-[a-zA-Z]*l/) },
      { goal: 'Try to run it: <code>./backup.sh</code>. You get "permission denied". The <code>./</code> means "the file right here".', hint: 'dot, slash, backup.sh', solution: ['./backup.sh'], check: (t) => t.ran(/^\.\/backup\.sh/) },
      { goal: 'Make it runnable: <code>chmod +x backup.sh</code>, check with <code>ls -l</code>, then run <code>./backup.sh</code> again.', hint: 'chmod +x backup.sh', solution: ['chmod +x backup.sh', 'ls -l', './backup.sh'], check: (t) => t.ranOk(/^\.\/backup\.sh/) && t.isDir(HOME + '/Backups') },
      { goal: 'System files belong to the admin (root). Try <code>touch /etc/my-setting</code> and see it fail.', hint: '/etc holds system settings.', solution: ['touch /etc/my-setting'], check: (t) => t.ran(/^touch\s+\/etc\//) },
      { goal: 'Repeat it as admin with <code>sudo !!</code>. Read the note about the password.', hint: 'sudo, space, two exclamation marks.', solution: ['touch /etc/my-setting', 'sudo !!'], check: (t) => t.ranOk(/^sudo\s+touch\s+\/etc\//) }
    ],
    real: ['Run <code>ls -l ~</code> and read the permissions column.', 'Make a script: <code>echo \'echo hello\' &gt; ~/terminal-practice/hi.sh</code>, then <code>chmod +x</code> it and run <code>./hi.sh</code> from that folder.', 'Run <code>sudo -v</code> once to see the password prompt with no dots.'],
    cards: [
      ['Make a script runnable', '<code>chmod +x script.sh</code>'],
      ['In <code>-rwxr-xr--</code>, what can everyone else do?', 'Read only (<code>r--</code>).'],
      ['Run the last command again as admin', '<code>sudo !!</code>'],
      ['You type your sudo password and nothing shows. Problem?', 'No, that\'s normal. Type it and press Enter.'],
      ['Should you use sudo with brew?', 'Never. Homebrew is built to run as you.'],
      ['What does <code>./</code> in <code>./backup.sh</code> mean?', 'Run the file in this folder (not a command from PATH).']
    ]
  });

  // 12 ------------------------------------------------------------------
  L.push({
    id: 'env',
    title: 'PATH, which and "command not found"',
    short: 'How the shell finds programs',
    why: `<p>When you type <code>git</code>, how does the shell know where git is? It looks through a list of folders called your <strong>PATH</strong>. "command not found" usually means one of two things: the tool isn't installed, or it is installed in a folder that isn't on your PATH. Understanding this solves a whole class of install problems.</p>`,
    sections: [
      { h: 'Variables', html: `<p>The shell keeps settings in <strong>variables</strong>. Read one with a <code>$</code>:</p>
<pre>echo $HOME      /Users/you
echo $USER      you
echo $PATH      /opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:…</pre>
<p><code>PATH</code> is a list of folders separated by <code>:</code>. The shell checks them left to right and runs the first match.</p>` },
      { h: 'Tools', html: `<table class="when">
<tr><td><code>which git</code></td><td>which file runs when I type git?</td></tr>
<tr><td><code>type cd</code></td><td>is it a program, a built-in, or an alias?</td></tr>
<tr><td><code>export NAME=value</code></td><td>set a variable for this window</td></tr>
<tr><td><code>export PATH="$HOME/bin:$PATH"</code></td><td>add a folder to the front of PATH</td></tr>
</table>
<p class="tip">Installers often say "add this line to your ~/.zshrc". That line usually adds a folder to PATH. Next lesson shows how.</p>` }
    ],
    tasks: [
      { goal: 'Print your PATH: <code>echo $PATH</code>.', hint: 'Capital letters matter.', solution: ['echo $PATH'], check: (t) => t.ranOk(/^echo\s+"?\$PATH"?$/) },
      { goal: 'Ask where <code>ls</code> and <code>brew</code> live: <code>which ls brew</code>.', hint: 'which takes several names.', solution: ['which ls brew'], check: (t) => t.ran(/^which\s+.*\bls\b/) && t.ran(/^which\s+.*\bbrew\b/) || (t.ran(/^which\s+ls$/) && t.ran(/^which\s+brew$/)) },
      { goal: 'Some commands are built into the shell itself: <code>type cd</code>.', hint: 'type, then cd', solution: ['type cd'], check: (t) => t.ranOk(/^type\s+cd$/) },
      { goal: 'Try a tool that isn\'t installed: <code>tree</code>. Read the hint under the error.', hint: 'Just tree.', solution: ['tree'], check: (t) => t.ran(/^tree/) },
      { goal: 'Set your own variable and use it: <code>export PROJECT=~/projects/my-app</code>, then <code>cd $PROJECT</code>.', hint: 'No spaces around the =.', solution: ['export PROJECT=~/projects/my-app', 'cd $PROJECT'], check: (t) => !!t.env('PROJECT') && t.cwd === HOME + '/projects/my-app' }
    ],
    real: ['Run <code>echo $PATH | tr : "\\n"</code> to see each folder on its own line.', 'Run <code>which -a python3</code> to see every python3 on your Mac.', 'Run <code>type ls</code> and <code>type cd</code>.'],
    cards: [
      ['What is PATH?', 'A list of folders the shell searches, left to right, when you type a command.'],
      ['"command not found" usually means…', 'Not installed, or installed in a folder that isn\'t on your PATH.'],
      ['Which file runs when I type python3?', '<code>which python3</code>'],
      ['Print a variable', '<code>echo $NAME</code>'],
      ['Add a folder to PATH', '<code>export PATH="/new/folder:$PATH"</code> (put it in ~/.zshrc to keep it)']
    ]
  });

  // 13 ------------------------------------------------------------------
  L.push({
    id: 'zshrc',
    title: 'Make it yours: aliases and ~/.zshrc',
    short: 'Short names for long commands that stick',
    why: `<p>Anything you type often can get a nickname. An <strong>alias</strong> like <code>ll</code> for <code>ls -la</code> saves a few keys a hundred times a day. Aliases and settings you type disappear when you close the window, unless you put them in <code>~/.zshrc</code>, a file zsh runs every time a new window opens.</p>`,
    sections: [
      { h: 'Aliases', html: `<pre>alias ll='ls -la'
alias desk='cd ~/Desktop'
alias gs='git status'</pre>
<p>Use single quotes around the command. <code>alias</code> alone lists yours. <code>unalias ll</code> removes one.</p>` },
      { h: '~/.zshrc', html: `<p>It's a plain text file in your home folder (hidden, because the name starts with a dot). Ways to add to it:</p>
<pre>echo "alias ll='ls -la'" &gt;&gt; ~/.zshrc     add one line (note the &gt;&gt;!)
open -e ~/.zshrc                          edit it in TextEdit
nano ~/.zshrc                             edit it in the Terminal</pre>
<p>After editing, run <code>source ~/.zshrc</code> (or open a new tab) to load the changes.</p>
<p class="warn">Use <code>&gt;&gt;</code>, not <code>&gt;</code>. A single <code>&gt;</code> would replace your whole .zshrc with one line.</p>` },
      { h: 'Starter aliases worth having', html: `<pre>alias ll='ls -lah'
alias ..='cd ..'
alias ...='cd ../..'
alias reload='source ~/.zshrc'
alias myip='curl -s ifconfig.me'
alias cleanup-ds='find . -name ".DS_Store" -delete'</pre>` }
    ],
    tasks: [
      { goal: 'Make an alias: <code>alias ll=\'ls -la\'</code>, then try <code>ll</code>.', hint: 'Single quotes, no spaces around =.', solution: ["alias ll='ls -la'", 'll'], check: (t) => /ls -l?a|ls -al/.test(t.alias('ll') || '') && t.ranOk(/^ll\b/) },
      { goal: 'Make one that jumps to your Desktop: <code>alias desk=\'cd ~/Desktop\'</code>, then run <code>desk</code>.', hint: "alias desk='cd ~/Desktop'", solution: ["alias desk='cd ~/Desktop'", 'desk'], check: (t) => !!t.alias('desk') && t.cwd === HOME + '/Desktop' },
      { goal: 'Look at your .zshrc: <code>cat ~/.zshrc</code>.', hint: 'cat ~/.zshrc', solution: ['cat ~/.zshrc'], check: (t) => t.ranOk(/^cat\s+~\/\.zshrc$/) },
      { goal: 'Save an alias permanently by adding it to the file: <code>echo "alias gs=\'git status\'" &gt;&gt; ~/.zshrc</code>.', hint: 'Double quotes outside, single inside, and two arrows.', solution: ["echo \"alias gs='git status'\" >> ~/.zshrc"], check: (t) => /alias gs=/.test(t.read(HOME + '/.zshrc') || '') && /Homebrew/.test(t.read(HOME + '/.zshrc') || '') },
      { goal: 'Load it with <code>source ~/.zshrc</code>, then check with <code>alias</code>.', hint: 'source runs the file in this window.', solution: ['source ~/.zshrc', 'alias'], check: (t) => !!t.alias('gs') && t.ran(/^(source|\.)\s+~\/\.zshrc/) }
    ],
    real: ['Open your real config: <code>open -e ~/.zshrc</code> (if it says the file doesn\'t exist, run <code>touch ~/.zshrc</code> first).', 'Add <code>alias ll=\'ls -lah\'</code> on its own line, save, then run <code>source ~/.zshrc</code>.', 'Run <code>alias</code> to see what you have.'],
    cards: [
      ['Make an alias', '<code>alias name=\'command\'</code>'],
      ['Where do permanent aliases go?', '<code>~/.zshrc</code>'],
      ['Load .zshrc changes without opening a new window', '<code>source ~/.zshrc</code>'],
      ['Add a line to .zshrc safely', '<code>echo "line" &gt;&gt; ~/.zshrc</code>, with two arrows, never one'],
      ['Edit .zshrc in TextEdit', '<code>open -e ~/.zshrc</code>']
    ]
  });

  // 14 ------------------------------------------------------------------
  L.push({
    id: 'brew',
    title: 'Installing tools with Homebrew',
    short: 'brew install, list, upgrade, and reading install commands',
    why: `<p>Homebrew is the App Store for Terminal tools. Most developer tools (git, node, python, gh, wget, jq) install with one line: <code>brew install name</code>. It keeps them in <code>/opt/homebrew</code>, out of the system's way, and can update everything at once.</p>`,
    sections: [
      { h: 'Everyday brew', html: `<table class="when">
<tr><td><code>brew search word</code></td><td>look for a tool</td></tr>
<tr><td><code>brew info name</code></td><td>what is it?</td></tr>
<tr><td><code>brew install name</code></td><td>install it</td></tr>
<tr><td><code>brew list</code></td><td>what have I installed?</td></tr>
<tr><td><code>brew update &amp;&amp; brew upgrade</code></td><td>update everything</td></tr>
<tr><td><code>brew uninstall name</code></td><td>remove it</td></tr>
<tr><td><code>brew doctor</code></td><td>check for problems</td></tr>
</table>
<p class="tip">Apps with a window are "casks": <code>brew install --cask visual-studio-code</code>.</p>` },
      { h: 'Installing Homebrew itself', html: `<p>Homebrew's own install line, from <a href="https://brew.sh" target="_blank" rel="noopener">brew.sh</a>, downloads a script and runs it. That pattern, <code>curl … | bash</code>, means "run whatever this website sends". It's fine for brew.sh because you chose to trust it. Be suspicious when you see it from a source you don't know. At the end, Homebrew prints two lines to add it to your PATH. Run them; that's the PATH lesson in action.</p>` },
      { h: 'Worth installing', html: `<table class="when">
<tr><td><code>tree</code></td><td>draws folders as a tree</td></tr>
<tr><td><code>tldr</code></td><td>short example-first help: <code>tldr tar</code></td></tr>
<tr><td><code>trash</code></td><td>delete to the Trash instead of forever</td></tr>
<tr><td><code>fzf</code></td><td>fuzzy search; makes Ctrl-R much nicer</td></tr>
<tr><td><code>gh</code></td><td>GitHub from the Terminal</td></tr>
</table>` }
    ],
    tasks: [
      { goal: 'Search for a tool that draws folder trees: <code>brew search tree</code>.', hint: 'brew search tree', solution: ['brew search tree'], check: (t) => t.ranOk(/^brew\s+search\s+tree/) },
      { goal: 'Install it: <code>brew install tree</code>.', hint: 'brew install tree', solution: ['brew install tree'], check: (t) => t.isDir('/opt/homebrew/Cellar/tree') },
      { goal: 'Use it on your projects folder: <code>tree ~/projects</code>.', hint: 'tree, then a folder.', solution: ['tree ~/projects'], check: (t) => t.ranOk(/^tree\b/) },
      { goal: 'Install <code>tldr</code> and look up how to unpack a .tar.gz file: <code>tldr tar</code>.', hint: 'brew install tldr, then tldr tar', solution: ['brew install tldr', 'tldr tar'], check: (t) => t.ranOk(/^tldr\s+tar/) },
      { goal: 'See what you installed: <code>brew list</code>.', hint: 'brew list', solution: ['brew list'], check: (t) => t.ranOk(/^brew\s+(list|ls)/) }
    ],
    real: ['If you don\'t have Homebrew yet, follow the one-line install on <a href="https://brew.sh" target="_blank" rel="noopener">brew.sh</a>, then run the two "Next steps" lines it prints.', 'Run <code>brew install tree tldr</code>, then <code>tree -L 2 ~/Documents</code> and <code>tldr find</code>.', 'Once a month: <code>brew update &amp;&amp; brew upgrade</code>.'],
    cards: [
      ['Install a tool with Homebrew', '<code>brew install name</code>'],
      ['Update everything Homebrew installed', '<code>brew update &amp;&amp; brew upgrade</code>'],
      ['Install an app (with a window) via Homebrew', '<code>brew install --cask name</code>'],
      ['What does <code>curl … | bash</code> do?', 'Downloads a script and runs it immediately. Only do it for sources you trust.'],
      ['Short, example-first help for a command', '<code>tldr command</code> (after <code>brew install tldr</code>)']
    ]
  });

  // 15 ------------------------------------------------------------------
  L.push({
    id: 'scripts',
    title: 'Chaining commands and running scripts',
    short: '&& ; || $( ) and saving a routine as a script',
    why: `<p>Once a few commands work together, you can put them on one line or in a file and run them with one word. That's how chores get automated, and it's how a lot of instructions from Claude and websites are written.</p>`,
    sections: [
      { h: 'Chaining', html: `<table class="when">
<tr><td><code>a &amp;&amp; b</code></td><td>run b only if a <strong>worked</strong> (safest; use this by default)</td></tr>
<tr><td><code>a ; b</code></td><td>run b no matter what</td></tr>
<tr><td><code>a || b</code></td><td>run b only if a <strong>failed</strong></td></tr>
<tr><td><code>$(command)</code></td><td>drop a command's output into another: <code>echo "Today is $(date)"</code></td></tr>
</table>
<p>Example: <code>mkdir photos &amp;&amp; cd photos</code>. If the folder can't be made, you won't end up somewhere unexpected.</p>` },
      { h: 'Scripts', html: `<p>A script is a text file of commands. The first line, <code>#!/bin/zsh</code>, says which shell runs it. Run it two ways:</p>
<pre>zsh myscript.sh       works any time
./myscript.sh         after chmod +x myscript.sh</pre>
<p>Check whether the last command worked with <code>echo $?</code>: <code>0</code> means success, anything else means it failed.</p>` }
    ],
    tasks: [
      { goal: 'Make a folder and step into it in one line: <code>mkdir -p ~/reports &amp;&amp; cd ~/reports</code>.', hint: '&& means "and then, if that worked".', solution: ['mkdir -p ~/reports && cd ~/reports'], check: (t) => t.cwd === HOME + '/reports' && t.ran(/&&/) },
      { goal: 'See && stop on failure: <code>cd ~/nowhere &amp;&amp; ls</code>. The ls never runs.', hint: 'The folder doesn\'t exist, so cd fails.', solution: ['cd ~/nowhere && ls'], check: (t) => t.ran(/^cd\s+\S*nowhere\s*&&/) },
      { goal: 'Check the last exit code: run <code>ls ~/nowhere</code>, then <code>echo $?</code>. Not zero means it failed.', hint: 'Two commands.', solution: ['ls ~/nowhere', 'echo $?'], check: (t) => t.ran(/^echo\s+\$\?$/) && t.out(/^[1-9]\d*$/m) },
      { goal: 'Write a tiny script: <code>echo \'echo "Report for $(date)" &gt; report.txt\' &gt; make-report.sh</code>.', hint: 'Copy it exactly; the single quotes keep the inner part as text.', solution: ["echo 'echo \"Report for $(date)\" > report.txt' > make-report.sh"], check: (t) => /\$\(date\)/.test(t.read(HOME + '/reports/make-report.sh') || '') },
      { goal: 'Run it with <code>zsh make-report.sh</code>, then <code>cat report.txt</code>.', hint: 'zsh, then the file name.', solution: ['zsh make-report.sh', 'cat report.txt'], check: (t) => /Report for/.test(t.read(HOME + '/reports/report.txt') || '') }
    ],
    real: ['Run something long and get a spoken alert: <code>sleep 5 &amp;&amp; say "finished"</code>.', 'Make a dated folder: <code>mkdir ~/terminal-practice/backup-$(date +%Y-%m-%d)</code>.', 'Check exit codes: <code>ls /nope; echo $?</code>.'],
    cards: [
      ['Run the second command only if the first worked', '<code>first &amp;&amp; second</code>'],
      ['Run the second command only if the first failed', '<code>first || second</code>'],
      ['Insert the output of a command into another', '<code>$(command)</code>, like <code>echo "Today is $(date)"</code>'],
      ['Did the last command succeed?', '<code>echo $?</code>: 0 means yes'],
      ['Two ways to run a script', '<code>zsh script.sh</code>, or <code>chmod +x script.sh</code> then <code>./script.sh</code>']
    ]
  });

  // 16 ------------------------------------------------------------------
  L.push({
    id: 'safety',
    title: 'Read a command before you run it',
    short: 'Decode commands from Claude or the web, and spot the risky ones',
    why: `<p>You'll often paste commands from Claude, a README or a forum. Most are harmless. A few patterns can delete files, change system settings, or run code from the internet. With a 10-second check you'll know which is which, and you'll learn something from every command you paste.</p>`,
    sections: [
      { h: 'A 10-second check', html: `<ol>
<li><strong>Split it</strong> at <code>|</code>, <code>&amp;&amp;</code>, <code>;</code> and read each part. What's the command (first word) and what's it acting on?</li>
<li><strong>Look up what you don't know</strong>: <code>man cmd</code>, <code>tldr cmd</code>, or the <a href="#explain">Explain a command</a> tool on this site.</li>
<li><strong>Scan for the risky patterns</strong> below.</li>
<li><strong>Preview</strong> when you can: <code>ls</code> before <code>rm</code>, <code>find</code> without <code>-delete</code> first, <code>echo</code> before running with a wildcard.</li>
<li>Still unsure? Ask Claude: "explain this command piece by piece and tell me what could go wrong".</li>
</ol>` },
      { h: 'Patterns that deserve a pause', html: `<table class="when">
<tr><td><code>rm -rf</code></td><td>deletes everything under a path, no Trash, no questions. Check the path character by character. A stray space in <code>rm -rf ~/ Documents</code> means "delete my home folder AND Documents"</td></tr>
<tr><td><code>sudo</code></td><td>runs as admin: nothing is off-limits</td></tr>
<tr><td><code>curl … | sh</code></td><td>runs whatever a website sends. Fine for sources you trust (brew.sh)</td></tr>
<tr><td><code>&gt; file</code></td><td>replaces the file's contents</td></tr>
<tr><td><code>chmod -R 777</code></td><td>makes files writable by anyone. Almost never the right fix</td></tr>
<tr><td><code>find … -delete</code>, <code>xargs rm</code></td><td>deletes every match. Run without the delete part first</td></tr>
<tr><td><code>git reset --hard</code>, <code>git push --force</code></td><td>throws away work</td></tr>
<tr><td><code>defaults write</code></td><td>changes hidden macOS settings. Usually harmless, but note how to undo it</td></tr>
</table>` }
    ],
    tasks: [
      { goal: 'Before deleting by pattern, preview: run <code>find ~/Downloads -name "*.pkg"</code> to see exactly which installers a cleanup would remove.', hint: 'Same command you would delete with, minus the delete.', solution: ['find ~/Downloads -name "*.pkg"'], check: (t) => t.ranOk(/^find\s+.*Downloads.*-name\s+["']?\*\.pkg/) },
      { goal: 'Look up a command you don\'t know with <code>man</code>: <code>man rm</code>.', hint: 'man, then the command.', solution: ['man rm'], check: (t) => t.ranOk(/^man\s+rm$/) },
      { quiz: { q: 'Claude suggests: <code>find . -name "*.log" -mtime +30 -delete</code>. What does it do?', options: ['Shows log files older than 30 days', 'Deletes every .log file in this folder and below that is older than 30 days', 'Deletes every file older than 30 days', 'Moves old logs to the Trash'], answer: 1, explain: '<code>find .</code> searches here and below, <code>-name "*.log"</code> keeps .log files, <code>-mtime +30</code> keeps ones modified over 30 days ago, and <code>-delete</code> deletes them for good. Run it without <code>-delete</code> first to preview.' } },
      { quiz: { q: 'Which of these could wipe your entire home folder?', options: ['<code>rm -rf ~/Documents/old</code>', '<code>rm -rf ~ /Documents/old</code>', '<code>rm -r ./old</code>', '<code>rm ~/Documents/old.txt</code>'], answer: 1, explain: 'The space after <code>~</code> splits it into two arguments: <code>~</code> (your whole home folder) and <code>/Documents/old</code>. One stray space changes everything. Always reread paths in <code>rm -rf</code>.' } },
      { quiz: { q: 'A website says to run <code>curl -fsSL https://example.com/install.sh | bash</code>. What is the honest summary?', options: ['It only downloads a file', 'It downloads a script and runs it right away with your permissions', 'It is always dangerous and you should never do it', 'It installs from the App Store'], answer: 1, explain: 'The pipe sends the downloaded script straight into bash, which runs it. That\'s normal for trusted tools (Homebrew, Claude Code) and risky for sites you don\'t know. You can download it first with <code>curl -fsSL URL -o install.sh</code>, read it, then run it.' } },
      { quiz: { q: 'You see <code>echo "export PATH=$HOME/.local/bin:$PATH" &gt;&gt; ~/.zshrc</code>. Safe?', options: ['No: it replaces your .zshrc', 'Yes: it adds one line to the end of .zshrc that puts ~/.local/bin on your PATH', 'No: it deletes your PATH', 'It runs a program called export'], answer: 1, explain: 'Two arrows (<code>&gt;&gt;</code>) append. It adds a folder to your PATH for future windows. With a single <code>&gt;</code> it would have replaced the whole file.' } },
      { quiz: { q: 'Which is the safest way to fix "Permission denied" when running <code>./deploy.sh</code> (your own script)?', options: ['<code>sudo ./deploy.sh</code>', '<code>chmod 777 deploy.sh</code>', '<code>chmod +x deploy.sh</code>', '<code>sudo chmod -R 777 .</code>'], answer: 2, explain: 'The script just isn\'t marked as runnable. <code>chmod +x</code> adds exactly that. sudo and 777 hand out far more power than needed.' } }
    ],
    real: ['Next time Claude gives you a command, paste it into the <a href="#explain">Explain a command</a> tool first.', 'Ask Claude: "explain this command piece by piece and tell me what could go wrong".', 'Practice previewing: <code>find ~/Downloads -name "*.dmg"</code> before deleting old installers.'],
    cards: [
      ['How to preview a <code>find … -delete</code>', 'Run the same find without <code>-delete</code> and read the list.'],
      ['Why is <code>rm -rf ~ /something</code> dangerous?', 'The space makes <code>~</code> (your whole home folder) its own argument.'],
      ['What does <code>curl URL | bash</code> do?', 'Runs whatever that URL returns, immediately.'],
      ['Three ways to look up a command', '<code>man cmd</code>, <code>tldr cmd</code>, or <code>cmd --help</code> (newer tools)'],
      ['The usual right fix for "Permission denied" on your own script', '<code>chmod +x script.sh</code> (not sudo, not 777)']
    ]
  });

  // 17 ------------------------------------------------------------------
  L.push({
    id: 'projects',
    title: 'Projects: git and Claude Code',
    short: 'Where coding tools fit in the Terminal',
    why: `<p>git and Claude Code both work on <strong>the folder you're in</strong>. Most confusion ("not a git repository", Claude editing the wrong files) comes from starting them in the wrong place. The habit: <code>cd</code> into the project first, check with <code>pwd</code>, then run the tool.</p>`,
    sections: [
      { h: 'A typical session', html: `<pre>cd ~/projects/my-app       go to the project
git status                 what changed since the last save point?
claude                     start Claude Code here
…work…
git add .                  stage the changes
git commit -m "Add login"  save a checkpoint
git push                   upload it (if it's on GitHub)</pre>` },
      { h: 'Tips for working with Claude Code', html: `<ul>
<li>Start <code>claude</code> from the project folder. It can see that folder and everything inside it.</li>
<li><code>claude -c</code> continues your last conversation in that folder.</li>
<li>Run <code>git status</code> before and after, so you can see exactly what changed.</li>
<li>When it suggests a command, you can ask "what does this do?" before approving. You now know enough to read most of them.</li>
<li>Open a second Terminal tab (<kbd>Cmd-T</kbd>) to run your own commands while Claude works in the first.</li>
</ul>` }
    ],
    tasks: [
      { goal: 'Try git from your home folder: <code>git status</code>. It fails, because home isn\'t a project.', hint: 'Make sure you are home: cd', solution: ['git status'], check: (t) => t.ran(/^git\s+status/) && t.cwd === HOME },
      { goal: 'Go into the project and try again: <code>cd ~/projects/my-app</code>, then <code>git status</code>.', hint: 'cd ~/projects/my-app', solution: ['cd ~/projects/my-app', 'git status'], check: (t) => t.cwd === HOME + '/projects/my-app' && t.ranOk(/^git\s+status/) },
      { goal: 'Make a change: <code>echo "Built with care." &gt;&gt; README.md</code>, then <code>git status</code> to see it listed as modified.', hint: 'Two arrows add a line.', solution: ['echo "Built with care." >> README.md', 'git status'], check: (t) => /Built with care/.test(t.read(HOME + '/projects/my-app/README.md') || '') && t.out(/modified:\s+README\.md/) },
      { goal: 'Save a checkpoint: <code>git add .</code> then <code>git commit -m "Update README"</code>, then <code>git log --oneline</code>.', hint: 'Three commands.', solution: ['git add .', 'git commit -m "Update README"', 'git log --oneline'], check: (t) => t.out(/Update README/) && t.ran(/^git\s+log/) },
      { goal: 'Start Claude Code here: <code>claude</code>. (In this practice terminal it just explains what would happen.)', hint: 'claude', solution: ['claude'], check: (t) => t.ran(/^claude\b/) && t.cwd === HOME + '/projects/my-app' }
    ],
    real: ['<code>cd</code> into one of your own projects and run <code>git status</code> and <code>git log --oneline | head</code>.', 'Open a second tab with <kbd>Cmd-T</kbd> next time you use Claude Code, and watch <code>git status</code> as it works.', 'Run <code>claude -c</code> in a project to pick up where you left off.'],
    cards: [
      ['First thing to do before running git or claude', '<code>cd</code> into the project folder (check with <code>pwd</code>).'],
      ['"fatal: not a git repository" means…', 'You are not inside a project folder that uses git.'],
      ['See what changed in a project', '<code>git status</code> (and <code>git diff</code> for the details)'],
      ['Save a checkpoint in git', '<code>git add .</code> then <code>git commit -m "message"</code>'],
      ['Continue your last Claude Code conversation', '<code>claude -c</code>']
    ]
  });

  const API = { lessons: L, ctx };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof window !== 'undefined') window.TerminalLessons = API;
})();
