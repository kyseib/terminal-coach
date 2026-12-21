/*
 * Terminal Coach: a small simulated zsh for practice.
 * Everything here is pretend: files live in memory and reset when you reload.
 */
(function () {
  'use strict';

  const HOME = '/Users/you';
  const USER = 'you';
  const HOST = 'mac';
  const SPECIAL = '\\*?[]{},';

  // ---------- time helpers ----------
  const T = (mo, d, h, mi) => new Date(2026, mo - 1, d, h, mi).getTime();
  const BASE = T(11, 30, 9, 14);
  const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const pad = (s, n, left) => { s = String(s); while (s.length < n) s = left ? ' ' + s : s + ' '; return s; };
  const z2 = (n) => (n < 10 ? '0' : '') + n;
  function lsDate(ms) {
    const d = new Date(ms);
    return MONTHS[d.getMonth()] + ' ' + pad(d.getDate(), 2, true) + ' ' + z2(d.getHours()) + ':' + z2(d.getMinutes());
  }

  // ---------- filesystem ----------
  function F(content, opts) { return Object.assign({ type: 'file', content: content || '', mode: 0o644, owner: USER, mtime: BASE }, opts || {}); }
  function D(children, opts) { return Object.assign({ type: 'dir', children: children || {}, mode: 0o755, owner: USER, mtime: BASE }, opts || {}); }
  function SYS(children, opts) { return D(children, Object.assign({ owner: 'root' }, opts || {})); }
  function exe(names) {
    const c = {};
    names.forEach((n, i) => { c[n] = F('(compiled program)\n', { mode: 0o755, owner: 'root', size: 34000 + i * 1931 }); });
    return c;
  }

  const LOG = [
    '2026-12-20 08:00:01 INFO Server started on port 3000',
    '2026-12-20 08:00:04 INFO Connected to database',
    '2026-12-20 08:12:40 INFO User login: maria',
    '2026-12-20 08:15:22 WARN Slow response: /api/orders took 2.3s',
    '2026-12-20 08:31:10 ERROR Payment failed: card declined',
    '2026-12-20 08:44:51 INFO User login: devon',
    '2026-12-20 09:02:13 ERROR Database timeout after 30s',
    '2026-12-20 09:02:20 INFO Retrying database connection',
    '2026-12-20 09:02:22 INFO Connected to database',
    '2026-12-20 09:30:05 WARN Disk usage at 85%',
    '2026-12-20 10:01:44 ERROR Payment failed: card declined',
    '2026-12-20 10:18:09 INFO User login: priya',
    '2026-12-20 10:47:30 ERROR Image upload failed: file too large',
    '2026-12-20 11:05:00 INFO Nightly report emailed',
    '2026-12-20 11:20:16 WARN Slow response: /api/search took 3.1s',
    '2026-12-20 11:58:02 ERROR Database timeout after 30s',
    '2026-12-20 12:30:45 INFO User logout: maria',
    '2026-12-20 13:14:27 ERROR Payment failed: card declined',
    '2026-12-20 13:40:00 INFO Cache cleared',
    '2026-12-20 14:05:33 INFO Server healthy'
  ].join('\n') + '\n';

  const VISITORS = ['Denver', 'Austin', 'Denver', 'Chicago', 'Austin', 'Denver', 'Seattle', 'Boston', 'Austin', 'Denver', 'Chicago', 'Miami', 'Denver', 'Seattle'].join('\n') + '\n';

  function defaultTree() {
    const home = D({
      '.zshrc': F('# ~/.zshrc runs every time you open a new Terminal window or tab.\n# Lines starting with # are comments.\n\n# Homebrew\nexport PATH="/opt/homebrew/bin:$PATH"\n'),
      '.gitconfig': F('[user]\n\tname = You\n'),
      Desktop: D({
        'Screenshot 2026-12-01 at 9.14.02 AM.png': F('', { size: 482113, mtime: T(12, 1, 9, 14) }),
        'Screenshot 2026-12-03 at 4.40.51 PM.png': F('', { size: 391022, mtime: T(12, 3, 16, 40) }),
        'Screenshot 2026-12-09 at 11.02.17 AM.png': F('', { size: 615870, mtime: T(12, 9, 11, 2) }),
        'todo.txt': F('call the dentist\nrenew passport\nback up photos\nlearn the Terminal\n'),
        'meeting notes.txt': F('Q1 planning\n- launch date: March\n- owner: Sam\n'),
        'invoice-1042.pdf': F('', { size: 88201 })
      }),
      Documents: D({
        'notes.txt': F('Terminal tips:\n- Tab completes names\n- Up arrow brings back old commands\n'),
        'resume.pdf': F('', { size: 120544 }),
        'taxes-2025.pdf': F('', { size: 2240311 }),
        recipes: D({
          'pancakes.txt': F('2 eggs\n1 cup flour\n1 cup milk\n1 tbsp sugar\n'),
          'chili.txt': F('1 lb beans\n1 onion\n2 tbsp chili powder\n1 can tomatoes\n')
        })
      }),
      Downloads: D({
        'report-final.pdf': F('', { size: 1048576 }),
        'report-final (1).pdf': F('', { size: 1048576 }),
        'Zoom.pkg': F('', { size: 52428800 }),
        'big-video.mov': F('', { size: 2254857830 }),
        'photo-001.jpg': F('', { size: 3145728 }),
        'photo-002.jpg': F('', { size: 2936012 }),
        'photo-003.jpg': F('', { size: 3355443 }),
        'data.csv': F('name,city,plan\nMaria,Denver,pro\nDevon,Austin,free\nPriya,Chicago,pro\nSam,Denver,free\n')
      }),
      Pictures: D({ vacation: D({ 'IMG_0001.HEIC': F('', { size: 2100000 }), 'IMG_0002.HEIC': F('', { size: 1980000 }), 'IMG_0003.HEIC': F('', { size: 2240000 }) }) }),
      Music: D({}),
      Movies: D({}),
      Public: D({}),
      Library: D({ 'Application Support': D({}), Preferences: D({}) }),
      logs: D({ 'app.log': F(LOG), 'visitors.txt': F(VISITORS) }),
      scripts: D({
        'backup.sh': F('#!/bin/zsh\n# Copies Documents into a Backups folder\nmkdir -p ~/Backups\ncp -r ~/Documents ~/Backups/\necho "Backup done: $(date)"\n')
      }),
      projects: D({
        'my-app': D({
          '.git': D({}),
          '.gitignore': F('node_modules/\n.env\n'),
          'README.md': F('# My App\n\nA small web app.\n\n## Run it\n\n    npm start\n'),
          'package.json': F('{\n  "name": "my-app",\n  "version": "1.0.0",\n  "scripts": { "start": "node src/index.js" }\n}\n'),
          src: D({ 'index.js': F('console.log("Hello from my-app");\n') })
        })
      })
    });

    const root = SYS({
      Applications: D({ 'Safari.app': D({}), 'Notes.app': D({}), 'Visual Studio Code.app': D({}), 'Google Chrome.app': D({}) }, { owner: 'root', mode: 0o775 }),
      Library: SYS({}),
      System: SYS({ Applications: SYS({ Utilities: SYS({ 'Terminal.app': SYS({}) }) }) }),
      Users: SYS({ you: home, Shared: D({}, { owner: 'root', mode: 0o777 }) }),
      bin: SYS(exe(['bash', 'cat', 'chmod', 'cp', 'date', 'echo', 'ls', 'mkdir', 'mv', 'ps', 'pwd', 'rm', 'rmdir', 'sh', 'sleep', 'zsh', 'kill'])),
      sbin: SYS(exe(['ping'])),
      usr: SYS({
        bin: SYS(exe(['caffeinate', 'clear', 'curl', 'cut', 'diff', 'du', 'find', 'git', 'grep', 'head', 'less', 'man', 'mdfind', 'nano', 'open', 'pbcopy', 'pbpaste', 'python3', 'say', 'sort', 'sudo', 'tail', 'touch', 'tr', 'uniq', 'vim', 'wc', 'which', 'whoami', 'xargs', 'zip', 'unzip', 'printf', 'df', 'env', 'printenv', 'uname', 'killall'])),
        sbin: SYS({}),
        local: SYS({ bin: SYS(exe(['claude'])) })
      }),
      opt: SYS({ homebrew: D({ bin: D(exe(['brew'])), Cellar: D({}) }) }),
      etc: SYS({
        hosts: F('127.0.0.1\tlocalhost\n255.255.255.255\tbroadcasthost\n::1\tlocalhost\n', { owner: 'root' }),
        shells: F('/bin/bash\n/bin/sh\n/bin/zsh\n', { owner: 'root' })
      }),
      private: SYS({ var: SYS({}) }, { mode: 0o700 }),
      tmp: D({}, { owner: 'root', mode: 0o777 }),
      var: SYS({ log: SYS({ 'system.log': F('Dec 21 09:00:01 mac syslogd: restart\nDec 21 09:00:02 mac kernel: hello\n', { owner: 'root' }) }) })
    });
    // fix owner of brew-related binaries: Homebrew owns /opt/homebrew as the user
    Object.values(root.children.opt.children.homebrew.children.bin.children).forEach((n) => { n.owner = USER; });
    home.children.projects.children['my-app'].children['.git'].repo = null; // filled in by Shell
    return root;
  }

  function splitPath(p) { return p.split('/').filter(Boolean); }
  function normPath(p, cwd) {
    if (p === '~' || p.startsWith('~/')) p = HOME + p.slice(1);
    const parts = p.startsWith('/') ? [] : splitPath(cwd);
    for (const seg of splitPath(p)) {
      if (seg === '.') continue;
      if (seg === '..') parts.pop(); else parts.push(seg);
    }
    return '/' + parts.join('/');
  }
  function baseName(p) { const s = splitPath(p); return s.length ? s[s.length - 1] : '/'; }
  function sizeOf(n) {
    if (n.type === 'dir') return 64 + 32 * Object.keys(n.children).length;
    return n.size != null ? n.size : n.content.length;
  }
  function human(bytes) {
    if (bytes < 1024) return bytes + 'B';
    const units = ['K', 'M', 'G', 'T'];
    let v = bytes / 1024, u = 0;
    while (v >= 1024 && u < units.length - 1) { v /= 1024; u++; }
    return (v < 10 ? (Math.round(v * 10) / 10).toFixed(1) : String(Math.round(v))) + units[u];
  }
  function modeStr(n) {
    const m = n.mode;
    const r = (b, ch) => (m & b ? ch : '-');
    return (n.type === 'dir' ? 'd' : '-') +
      r(0o400, 'r') + r(0o200, 'w') + r(0o100, 'x') + r(0o040, 'r') + r(0o020, 'w') + r(0o010, 'x') + r(0o004, 'r') + r(0o002, 'w') + r(0o001, 'x');
  }
  function treeFiles(node, prefix, out) {
    // collects relative file paths (excluding .git)
    Object.keys(node.children).forEach((name) => {
      if (name === '.git') return;
      const c = node.children[name];
      const p = prefix ? prefix + '/' + name : name;
      if (c.type === 'dir') treeFiles(c, p, out); else out[p] = c.content + '|' + sizeOf(c);
    });
    return out;
  }

  // ---------- glob / brace helpers ----------
  function unescapePat(p) { return p.replace(/\\(.)/g, '$1'); }
  function hasGlob(p) {
    for (let i = 0; i < p.length; i++) {
      if (p[i] === '\\') { i++; continue; }
      if (p[i] === '*' || p[i] === '?' || p[i] === '[') return true;
    }
    return false;
  }
  function globSegToRegex(seg) {
    let re = '^';
    for (let i = 0; i < seg.length; i++) {
      const c = seg[i];
      if (c === '\\') { i++; re += (seg[i] || '').replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&'); }
      else if (c === '*') re += '[^/]*';
      else if (c === '?') re += '[^/]';
      else if (c === '[') {
        const j = seg.indexOf(']', i + 1);
        if (j < 0) { re += '\\['; continue; }
        let cls = seg.slice(i + 1, j);
        if (cls[0] === '!' || cls[0] === '^') cls = '^' + cls.slice(1);
        re += '[' + cls.replace(/\\/g, '\\\\') + ']';
        i = j;
      } else re += c.replace(/[.*+?^${}()|[\]\\\/]/g, '\\$&');
    }
    return new RegExp(re + '$');
  }
  function braceExpand(p) {
    // find first unescaped { with matching } that has a , or .. at top level
    for (let i = 0; i < p.length; i++) {
      if (p[i] === '\\') { i++; continue; }
      if (p[i] !== '{') continue;
      let depth = 0, j = i, commas = [];
      for (; j < p.length; j++) {
        if (p[j] === '\\') { j++; continue; }
        if (p[j] === '{') depth++;
        else if (p[j] === '}') { depth--; if (depth === 0) break; }
        else if (p[j] === ',' && depth === 1) commas.push(j);
      }
      if (j >= p.length) return [p];
      const pre = p.slice(0, i), post = p.slice(j + 1), body = p.slice(i + 1, j);
      let items = null;
      if (commas.length) {
        items = []; let last = i + 1;
        commas.forEach((c) => { items.push(p.slice(last, c)); last = c + 1; });
        items.push(p.slice(last, j));
      } else {
        const m = body.match(/^(-?\d+)\.\.(-?\d+)$/) || body.match(/^([a-zA-Z])\.\.([a-zA-Z])$/);
        if (m) {
          items = [];
          const num = /\d/.test(m[1]);
          let a = num ? parseInt(m[1], 10) : m[1].charCodeAt(0), b = num ? parseInt(m[2], 10) : m[2].charCodeAt(0);
          const step = a <= b ? 1 : -1;
          const width = num && (m[1].startsWith('0') || m[2].startsWith('0')) ? Math.max(m[1].length, m[2].length) : 0;
          for (let k = a; step > 0 ? k <= b : k >= b; k += step) {
            let s = num ? String(k) : String.fromCharCode(k);
            while (s.length < width) s = '0' + s;
            items.push(s);
            if (items.length > 1000) break;
          }
        }
      }
      if (!items) continue;
      const out = [];
      items.forEach((it) => braceExpand(pre + it + post).forEach((x) => out.push(x)));
      return out;
    }
    return [p];
  }

  function shellEscape(name) { return name.replace(/([ '"\\()&;|<>*?$!#`{}\[\]])/g, '\\$1'); }

  // ---------- manual pages ----------
  const MAN = {
    ls: 'ls - list what is in a folder\n\n  ls            names in this folder\n  ls -l         long form: permissions, owner, size, date\n  ls -a         include hidden files (names starting with .)\n  ls -h         with -l, sizes like 4.2K and 1.1M\n  ls -t         newest first\n  ls -r         reverse the order\n  ls -S         biggest first\n  ls -1         one name per line',
    cd: 'cd - change directory (move to another folder)\n\n  cd Documents  go into Documents\n  cd ..         go up one level\n  cd            go home (~)\n  cd -          go back to the folder you were just in\n  cd ~/Desktop  go to an exact place, from anywhere',
    pwd: 'pwd - print working directory (show where you are)',
    mkdir: 'mkdir - make a folder\n\n  mkdir photos        make one folder\n  mkdir -p a/b/c      make the whole path, no error if it exists',
    touch: 'touch - create an empty file, or update the date on an existing one',
    cat: 'cat - print a file\'s contents\n\n  cat notes.txt\n  cat -n notes.txt    with line numbers\n  cat a.txt b.txt     print both, one after the other',
    echo: 'echo - print text\n\n  echo hello\n  echo $HOME           print a variable\n  echo "hi" > file.txt write text into a file (replaces it)\n  echo "hi" >> file.txt add a line to the end of a file',
    rm: 'rm - remove files. PERMANENT: they do not go to the Trash.\n\n  rm file.txt\n  rm -i file.txt   ask before each one\n  rm -r folder     remove a folder and everything inside\n  rm -f            never ask, ignore missing files (be careful)',
    rmdir: 'rmdir - remove an empty folder',
    cp: 'cp - copy\n\n  cp a.txt b.txt          copy a file\n  cp a.txt Documents/     copy into a folder\n  cp -r folder backup     copy a whole folder',
    mv: 'mv - move or rename\n\n  mv old.txt new.txt      rename\n  mv a.txt Documents/     move into a folder\n  mv *.png Screenshots/   move many at once',
    head: 'head - show the first lines\n\n  head file          first 10 lines\n  head -n 3 file     first 3 lines',
    tail: 'tail - show the last lines\n\n  tail file          last 10 lines\n  tail -n 5 file     last 5 lines\n  tail -f file       keep watching for new lines (Ctrl-C to stop)',
    wc: 'wc - count lines, words and bytes\n\n  wc -l file      count lines\n  wc -w file      count words',
    grep: 'grep - find lines that match a pattern\n\n  grep ERROR app.log        lines containing ERROR\n  grep -i error app.log     ignore upper/lower case\n  grep -n ERROR app.log     show line numbers\n  grep -c ERROR app.log     just count them\n  grep -v INFO app.log      lines that do NOT match\n  grep -r TODO .            search every file in this folder and below\n  grep -l TODO -r .         just the names of files that match',
    find: 'find - find files by name, type and more\n\n  find . -name "*.pdf"          every PDF here and below\n  find ~ -iname "*resume*"      ignore case\n  find . -type d                folders only\n  find . -type f                files only\n  find . -maxdepth 1 -name "*.txt"  only this folder',
    sort: 'sort - sort lines\n\n  sort file      A to Z\n  sort -r        reverse\n  sort -n        numbers in number order\n  sort -h        sizes like 2K, 5M, 1G\n  sort -u        drop duplicates\n  sort -k 2      sort by the 2nd column',
    uniq: 'uniq - collapse repeated lines (sort first!)\n\n  sort names.txt | uniq        unique lines\n  sort names.txt | uniq -c     count each one',
    cut: 'cut - pick columns\n\n  cut -d , -f 1 data.csv     first column of a CSV\n  cut -d , -f 2,3 data.csv   columns 2 and 3',
    history: 'history - list commands you ran\n\n  history          the last 16 (zsh default)\n  history 1        all of them\n  !42              run number 42 again\n  !!               run the last command again\n  !$               the last word of the last command',
    clear: 'clear - clear the screen (shortcut: Ctrl-L, or Cmd-K in Terminal)',
    which: 'which - show where a command lives, or if it is an alias or built in',
    man: 'man - read the manual for a command. Space scrolls, / searches, q quits.',
    open: 'open - open a file, folder, app or link the way a double-click would (Mac only)\n\n  open .                  this folder in Finder\n  open report.pdf         in its default app\n  open -a "Visual Studio Code" .   with a chosen app\n  open -R file            show it in Finder\n  open https://apple.com  in your browser',
    pbcopy: 'pbcopy - copy input to the clipboard (Mac only)\n\n  cat notes.txt | pbcopy     copy a file\'s text\n  pwd | pbcopy               copy the current path',
    pbpaste: 'pbpaste - print what is on the clipboard (Mac only)\n\n  pbpaste > notes.txt        save clipboard to a file\n  pbpaste | wc -l            count clipboard lines',
    say: 'say - make your Mac speak (Mac only)\n\n  say "build finished"',
    mdfind: 'mdfind - search with Spotlight from the Terminal (Mac only)\n\n  mdfind invoice          files whose name or text matches\n  mdfind -name resume     match names only',
    du: 'du - disk usage\n\n  du -sh Downloads        total size of a folder\n  du -sh *                size of each thing here\n  du -sh * | sort -h      sorted, biggest last',
    df: 'df - free space on disks\n\n  df -h',
    chmod: 'chmod - change permissions\n\n  chmod +x script.sh      let it run as a program\n  chmod 644 file          owner can write, everyone can read\n  chmod 755 file          owner can write, everyone can read and run',
    sudo: 'sudo - run one command as the administrator (root)\n\nAsks for your Mac login password. Nothing shows while you type; that is normal.\nOnly use it when you know why the command needs it.',
    export: 'export - set an environment variable for this window and the programs you start\n\n  export EDITOR=nano\n  export PATH="$HOME/bin:$PATH"',
    alias: 'alias - make a short name for a longer command\n\n  alias ll=\'ls -la\'\n  alias              list your aliases\n\nPut aliases in ~/.zshrc to keep them.',
    source: 'source - run a file\'s commands in this window (use after editing ~/.zshrc)\n\n  source ~/.zshrc',
    brew: 'brew - Homebrew, the package manager for the Mac\n\n  brew install tree    install a tool\n  brew list            what you installed\n  brew search name     look for a tool\n  brew upgrade         update everything\n  brew uninstall tree  remove a tool',
    git: 'git - version control\n\n  git status      what changed\n  git add .       stage every change\n  git commit -m "message"\n  git log --oneline',
    tree: 'tree - draw a folder and everything in it (install with: brew install tree)\n\n  tree            this folder\n  tree -L 2       only 2 levels deep',
    less: 'less - scroll through a long file. Space/b page down/up, /word searches, q quits.',
    whoami: 'whoami - print your user name',
    date: 'date - print the date and time',
    ping: 'ping - check if a server answers. Runs until you press Ctrl-C.',
    caffeinate: 'caffeinate - keep the Mac awake until you press Ctrl-C (Mac only)',
    tldr: 'tldr - short, example-first help pages (install with: brew install tldr)',
    claude: 'claude - Claude Code. Run it inside a project folder.\n\n  claude              start a session in this folder\n  claude --help       options',
    nano: 'nano - a simple text editor inside the Terminal. Ctrl-O saves, Ctrl-X exits.',
    env: 'env - list environment variables',
    printenv: 'printenv - list environment variables, or print one: printenv HOME'
  };

  const TLDR = {
    tar: 'tar\nArchive and extract files.\n\n- Extract a .tar.gz into this folder:\n  tar -xzf archive.tar.gz\n- Make a .tar.gz from a folder:\n  tar -czf archive.tar.gz folder/',
    find: 'find\nFind files or folders under a path.\n\n- By name:\n  find . -name "*.pdf"\n- Folders only:\n  find . -type d',
    grep: 'grep\nFind patterns in files.\n\n- Search a file:\n  grep "text" file\n- Search a whole folder:\n  grep -r "text" .\n- Ignore case:\n  grep -i "text" file',
    chmod: 'chmod\nChange who can read, write and run a file.\n\n- Make a script runnable:\n  chmod +x script.sh',
    ls: 'ls\nList folder contents.\n\n- Everything, with details:\n  ls -la\n- Sizes in K, M, G:\n  ls -lh',
    curl: 'curl\nDownload from or send to a URL.\n\n- Save a file:\n  curl -O https://example.com/file.zip\n- Just look at the response:\n  curl https://example.com',
    ssh: 'ssh\nLog in to another computer.\n\n- Connect:\n  ssh user@host'
  };

  const BREW_PKGS = {
    tree: { v: '2.2.1', bins: ['tree'], desc: 'Display directories as trees' },
    tldr: { v: '1.6.1', bins: ['tldr'], desc: 'Simplified and community-driven man pages' },
    wget: { v: '1.25.0', bins: ['wget'], desc: 'Internet file retriever' },
    jq: { v: '1.7.1', bins: ['jq'], desc: 'Lightweight and flexible command-line JSON processor' },
    htop: { v: '3.3.0', bins: ['htop'], desc: 'Improved top (interactive process viewer)' },
    bat: { v: '0.25.0', bins: ['bat'], desc: 'Clone of cat with syntax highlighting' },
    ripgrep: { v: '14.1.1', bins: ['rg'], desc: 'Search tool like grep, but faster' },
    fzf: { v: '0.60.0', bins: ['fzf'], desc: 'Command-line fuzzy finder' },
    trash: { v: '0.9.2', bins: ['trash'], desc: 'Moves files to the Trash instead of deleting them' },
    node: { v: '23.6.0', bins: ['node', 'npm', 'npx'], desc: 'JavaScript runtime' },
    python: { v: '3.13.1', bins: ['python3.13'], desc: 'Interpreted, interactive, object-oriented programming language' },
    gh: { v: '2.65.0', bins: ['gh'], desc: 'GitHub command-line tool' }
  };

  const NOT_SIMULATED = {
    nano: 'nano is a text editor that runs inside the Terminal. It isn\'t simulated here. On your Mac: type to edit, Ctrl-O then Enter saves, Ctrl-X exits.',
    vim: 'vim is a powerful editor that confuses everyone at first. It isn\'t simulated here. If you ever get stuck in it on your Mac: press Esc, type :q! and press Enter to quit without saving.',
    vi: 'vi is vim. If you get stuck on your Mac: press Esc, type :q! and press Enter.',
    python3: 'python3 starts Python. It isn\'t simulated here. On your Mac, type exit() or press Ctrl-D to leave it.',
    node: 'node runs JavaScript. It isn\'t simulated here. On your Mac, press Ctrl-D (or Ctrl-C twice) to leave it.',
    curl: 'This practice terminal is offline, so curl can\'t download anything. On your Mac, curl fetches a web address. Be careful with "curl ... | sh": it runs whatever the website sends.',
    wget: 'This practice terminal is offline. On your Mac, wget downloads a file from a web address.',
    htop: 'htop shows running programs, live. It isn\'t simulated here. On your Mac, press q to quit it.',
    xargs: 'xargs isn\'t simulated here. It turns lines of input into arguments, for example: find . -name "*.tmp" | xargs rm',
    diff: 'diff isn\'t simulated here. On your Mac, diff a.txt b.txt shows the lines that differ.',
    zip: 'zip isn\'t simulated here. On your Mac: zip -r archive.zip folder/',
    unzip: 'unzip isn\'t simulated here. On your Mac: unzip archive.zip',
    tr: 'tr isn\'t simulated here. On your Mac, tr swaps characters, like tr a-z A-Z to make text uppercase.',
    ps: 'ps isn\'t simulated here. On your Mac, ps aux lists every running program.',
    kill: 'kill isn\'t simulated here. On your Mac, kill 1234 asks program number 1234 to quit.',
    killall: 'killall isn\'t simulated here. On your Mac, killall Finder restarts Finder.',
    jq: 'jq isn\'t simulated here. On your Mac, jq . file.json pretty-prints JSON.',
    bat: 'bat isn\'t simulated here. On your Mac it works like cat with colors and line numbers.',
    rg: 'rg (ripgrep) isn\'t simulated here. On your Mac it works like grep -r, but faster.',
    fzf: 'fzf isn\'t simulated here. On your Mac it gives you a fuzzy search box; after install it also powers a better Ctrl-R.',
    gh: 'gh isn\'t simulated here. On your Mac, gh lets you work with GitHub from the Terminal.',
    npm: 'npm isn\'t simulated here. In a project folder, npm install gets its dependencies and npm start runs it.',
    npx: 'npx isn\'t simulated here.',
    trash: null
  };

  const BUILTINS = ['true', 'false', 'cd', 'pwd', 'echo', 'export', 'alias', 'unalias', 'source', '.', 'history', 'which', 'type', 'exit', 'printf', 'unset'];

  // ---------- Shell ----------
  class Shell {
    constructor(opts) {
      opts = opts || {};
      this.root = opts.root || defaultTree();
      this.cwd = opts.cwd || HOME;
      this.oldpwd = null;
      this.env = {
        HOME, USER, LOGNAME: USER, SHELL: '/bin/zsh', TERM: 'xterm-256color', TERM_PROGRAM: 'Apple_Terminal',
        LANG: 'en_US.UTF-8', PATH: '/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin', PWD: this.cwd
      };
      this.aliases = {};
      this.history = opts.history ? opts.history.slice() : [];
      this.clipboard = opts.clipboard != null ? opts.clipboard : 'Maria\nDevon\nPriya\nSam\n';
      this.lastExit = 0;
      this.events = [];
      this.sudoNoted = false;
      this.columns = 60;
      this.depth = 0;
      this.hashCounter = 0;
      const gitDir = this.node(HOME + '/projects/my-app/.git');
      if (gitDir && gitDir.repo === null) this.initRepo(HOME + '/projects/my-app', true);
    }

    // ----- fs helpers -----
    abs(p) { return normPath(p, this.cwd); }
    node(abs) {
      let n = this.root;
      for (const s of splitPath(abs)) {
        if (!n || n.type !== 'dir') return null;
        n = n.children[s];
      }
      return n || null;
    }
    parentOf(abs) {
      const parts = splitPath(abs);
      const name = parts.pop();
      const dirPath = '/' + parts.join('/');
      return { dir: this.node(dirPath), name, dirPath };
    }
    can(n, bit, root) {
      if (root) return true;
      if (n.owner === USER) return !!(n.mode & (bit << 6));
      return !!(n.mode & bit);
    }
    exists(p) { return !!this.node(this.abs(p)); }
    isDir(p) { const n = this.node(this.abs(p)); return !!n && n.type === 'dir'; }
    isFile(p) { const n = this.node(this.abs(p)); return !!n && n.type === 'file'; }
    read(p) { const n = this.node(this.abs(p)); return n && n.type === 'file' ? n.content : null; }
    list(p) { const n = this.node(this.abs(p)); return n && n.type === 'dir' ? Object.keys(n.children).sort() : null; }
    writeFile(p, content, opts) {
      const abs = this.abs(p);
      const parts = splitPath(abs);
      let n = this.root;
      for (let i = 0; i < parts.length - 1; i++) {
        if (!n.children[parts[i]]) n.children[parts[i]] = D({});
        n = n.children[parts[i]];
      }
      n.children[parts[parts.length - 1]] = F(content, opts);
    }
    mkdirp(p) {
      let n = this.root;
      for (const s of splitPath(this.abs(p))) {
        if (!n.children[s]) n.children[s] = D({});
        n = n.children[s];
      }
    }
    remove(p) { const { dir, name } = this.parentOf(this.abs(p)); if (dir && dir.children[name]) delete dir.children[name]; }
    displayPath(abs) {
      if (abs === HOME) return '~';
      if (abs.startsWith(HOME + '/')) return '~' + abs.slice(HOME.length);
      return abs;
    }
    prompt() {
      const d = this.cwd === HOME ? '~' : (this.cwd === '/' ? '/' : baseName(this.cwd));
      return USER + '@' + HOST + ' ' + d + ' % ';
    }

    // ----- running -----
    run(line) {
      this._parts = [];
      this._effects = [];
      this._process = null;
      this._notes = [];
      const original = line;
      let expanded = line;
      if (line.trim() === '') return { parts: [], effects: [] };
      try {
        expanded = this.historyExpand(line);
      } catch (e) {
        this.out('err', e.message + '\n');
        this.lastExit = 1;
        this.events.push({ type: 'command', line: original, expanded: line, out: '', err: e.message, code: 1, failed: true });
        return { parts: this._parts, effects: [] };
      }
      if (expanded !== line) this.out('echo', expanded + '\n');
      this.history.push(expanded);
      const startLen = this._parts.length;
      this.execLine(expanded, false);
      const outText = this._parts.slice(startLen).filter((p) => p.s === 'out').map((p) => p.t).join('');
      const errText = this._parts.slice(startLen).filter((p) => p.s === 'err').map((p) => p.t).join('');
      this.events.push({ type: 'command', line: original, expanded, out: outText, err: errText, code: this.lastExit });
      this.flushNotes();
      return { parts: this._parts, effects: this._effects, process: this._process };
    }
    out(s, t) { if (t) this._parts.push({ s, t }); }
    note(t) { (this._notes || (this._notes = [])).push({ s: 'note', t: t.endsWith('\n') ? t : t + '\n' }); }
    flushNotes() { if (this._notes && this._notes.length) { this._notes.forEach((n) => this._parts.push(n)); this._notes = []; } }

    historyExpand(line) {
      if (line.indexOf('!') < 0) return line;
      let res = '', inS = false;
      for (let i = 0; i < line.length; i++) {
        const c = line[i];
        if (c === "'") { inS = !inS; res += c; continue; }
        if (c === '\\' && i + 1 < line.length) { res += c + line[i + 1]; i++; continue; }
        if (c !== '!' || inS) { res += c; continue; }
        const nx = line[i + 1];
        if (nx === undefined || nx === ' ' || nx === '=' || nx === '(') { res += c; continue; }
        const last = this.history[this.history.length - 1];
        if (nx === '!') {
          if (last == null) throw new Error('zsh: event not found: !');
          res += last; i++; continue;
        }
        if (nx === '$') {
          if (last == null) throw new Error('zsh: event not found: $');
          const w = this.lastWord(last); res += w; i++; continue;
        }
        const m = line.slice(i + 1).match(/^(-?\d+)/);
        if (m) {
          let k = parseInt(m[1], 10);
          const idx = k < 0 ? this.history.length + k : k - 1;
          const h = this.history[idx];
          if (h == null) throw new Error('zsh: event not found: ' + m[1]);
          res += h; i += m[1].length; continue;
        }
        const m2 = line.slice(i + 1).match(/^([^\s;|&]+)/);
        if (m2) {
          const found = this.history.slice().reverse().find((h) => h.startsWith(m2[1]));
          if (!found) throw new Error('zsh: event not found: ' + m2[1]);
          res += found; i += m2[1].length; continue;
        }
        res += c;
      }
      return res;
    }
    lastWord(cmd) {
      try {
        const toks = this.tokenize(cmd, true).filter((t) => t.t === 'word');
        return toks.length ? toks[toks.length - 1].raw : '';
      } catch (e) {
        const w = cmd.trim().split(/\s+/); return w[w.length - 1];
      }
    }

    // tokenize: words carry `pat` (escaped pattern) and `raw` (source text)
    tokenize(line, noExpand) {
      const toks = [];
      const n = line.length;
      let i = 0, cur = null;
      const start = () => { if (!cur) cur = { t: 'word', pat: '', start: i, quoted: false }; };
      const end = () => { if (cur) { cur.raw = line.slice(cur.start, i); toks.push(cur); cur = null; } };
      const lit = (c) => { cur.pat += SPECIAL.indexOf(c) >= 0 ? '\\' + c : c; };
      const lits = (s) => { for (const ch of s) lit(ch); };
      while (i < n) {
        const c = line[i];
        if (c === ' ' || c === '\t') { end(); i++; continue; }
        if (c === '#' && !cur) break;
        if (c === '2' && !cur && line[i + 1] === '>') {
          if (line.substr(i, 4) === '2>&1') { toks.push({ t: 'op', v: '2>&1' }); i += 4; continue; }
          if (line.substr(i, 3) === '2>>') { toks.push({ t: 'op', v: '2>>' }); i += 3; continue; }
          toks.push({ t: 'op', v: '2>' }); i += 2; continue;
        }
        if ('|&;<>'.indexOf(c) >= 0) {
          end();
          const two = line.substr(i, 2);
          let op = c;
          if (two === '||' || two === '&&' || two === '>>' || two === '&>' || two === '>|') op = two;
          if (op === '>|') op = '>';
          toks.push({ t: 'op', v: op });
          i += two === '>|' ? 2 : op.length;
          continue;
        }
        start();
        if (c === "'") {
          cur.quoted = true;
          const j = line.indexOf("'", i + 1);
          if (j < 0) throw new ShellError('quote', "'");
          lits(line.slice(i + 1, j));
          i = j + 1; continue;
        }
        if (c === '"') {
          cur.quoted = true; i++;
          while (i < n && line[i] !== '"') {
            if (line[i] === '\\' && i + 1 < n && '"\\$`'.indexOf(line[i + 1]) >= 0) { lit(line[i + 1]); i += 2; continue; }
            if (line[i] === '$' && !noExpand) {
              const r = this.expandDollar(line, i);
              if (r) { lits(r.value); i = r.end; continue; }
            }
            lit(line[i]); i++;
          }
          if (i >= n) throw new ShellError('quote', '"');
          i++; continue;
        }
        if (c === '\\') { if (i + 1 < n) { lit(line[i + 1]); i += 2; } else i++; continue; }
        if (c === '$' && !noExpand) {
          const r = this.expandDollar(line, i);
          if (r) { lits(r.value); i = r.end; continue; }
        }
        if (c === '~' && cur.pat === '' && !cur.quoted && !noExpand && (i + 1 === n || ' \t/|;&<>'.indexOf(line[i + 1]) >= 0)) {
          lits(HOME); i++; continue;
        }
        cur.pat += c; i++;
      }
      end();
      return toks;
    }
    expandDollar(line, i) {
      const rest = line.slice(i + 1);
      if (rest[0] === '?') return { value: String(this.lastExit), end: i + 2 };
      if (rest[0] === '$') return { value: '4242', end: i + 2 };
      if (rest[0] === '0') return { value: 'zsh', end: i + 2 };
      if (rest[0] === '{') {
        const j = rest.indexOf('}');
        if (j > 0) { const name = rest.slice(1, j); return { value: this.env[name] || '', end: i + 2 + j }; }
      }
      if (rest[0] === '(') {
        let depth = 0, j = 0;
        for (; j < rest.length; j++) {
          if (rest[j] === '(') depth++;
          else if (rest[j] === ')') { depth--; if (depth === 0) break; }
        }
        if (j >= rest.length) throw new ShellError('quote', '$(');
        const inner = rest.slice(1, j);
        const value = this.capture(inner).replace(/\n+$/, '');
        return { value, end: i + 2 + j };
      }
      const m = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
      if (m) return { value: this.env[m[0]] != null ? this.env[m[0]] : '', end: i + 1 + m[0].length };
      return null;
    }
    capture(line) {
      if (this.depth > 8) return '';
      this.depth++;
      try { return this.execLine(line, true) || ''; } finally { this.depth--; }
    }

    parse(toks) {
      const list = [];
      let pipeline = [], cmd = { words: [], redirs: [] }, op = null;
      const pushCmd = (sep) => {
        if (!cmd.words.length && !cmd.redirs.length) throw new Error('zsh: parse error near `' + sep + "'");
        pipeline.push(cmd); cmd = { words: [], redirs: [] };
      };
      for (let k = 0; k < toks.length; k++) {
        const t = toks[k];
        if (t.t === 'word') { cmd.words.push(t); continue; }
        if (['>', '>>', '<', '2>', '2>>', '&>'].indexOf(t.v) >= 0) {
          const target = toks[k + 1];
          if (!target || target.t !== 'word') throw new Error("zsh: parse error near `\\n'");
          cmd.redirs.push({ op: t.v, target }); k++; continue;
        }
        if (t.v === '2>&1') { cmd.redirs.push({ op: '2>&1' }); continue; }
        if (t.v === '|') { pushCmd('|'); continue; }
        if (t.v === '&&' || t.v === '||' || t.v === ';' || t.v === '&') {
          if (t.v === ';' && !cmd.words.length && !pipeline.length) continue;
          pushCmd(t.v);
          list.push({ op, pipeline, bg: t.v === '&' });
          pipeline = []; op = t.v === '&' ? ';' : t.v;
          continue;
        }
      }
      if (cmd.words.length || cmd.redirs.length) pipeline.push(cmd);
      else if (pipeline.length) throw new Error("zsh: parse error near `\\n'");
      if (pipeline.length) list.push({ op, pipeline, bg: false });
      else if (op === '&&' || op === '||') throw new Error("zsh: parse error near `\\n'");
      return list;
    }

    execLine(line, capture) {
      let toks, list;
      try {
        toks = this.tokenize(line);
        list = this.parse(toks);
      } catch (e) {
        if (e instanceof ShellError && e.kind === 'quote') {
          this.note('The quote ' + e.detail + ' was never closed. Real zsh would show a "quote>" or "dquote>" prompt and wait for the closing quote. If that happens on your Mac, press Ctrl-C to get out.');
        } else this.out('err', e.message + '\n');
        this.lastExit = 1;
        return '';
      }
      let captured = '';
      for (const item of list) {
        if (item.op === '&&' && this.lastExit !== 0) continue;
        if (item.op === '||' && this.lastExit === 0) continue;
        const out = this.execPipeline(item.pipeline, capture);
        if (capture) captured += out;
        if (item.bg) this.note('In real zsh, a trailing & runs the command in the background so you can keep typing.');
      }
      return captured;
    }

    execPipeline(cmds, capture) {
      let stdin = '';
      let finalOut = '';
      for (let k = 0; k < cmds.length; k++) {
        const isLast = k === cmds.length - 1;
        const r = this.execCommand(cmds[k], stdin, { tty: isLast && !capture });
        if (isLast) {
          finalOut = r.out || '';
          if (!capture) this.out('out', finalOut);
        } else stdin = r.out || '';
        this.lastExit = r.code || 0;
        if (r.abort) break;
      }
      return capture ? finalOut : '';
    }

    expandWords(words) {
      const argv = [];
      for (const w of words) {
        const pats = braceExpand(w.pat);
        for (const p of pats) {
          if (hasGlob(p)) {
            const matches = this.glob(p);
            if (!matches.length) throw new Error('zsh: no matches found: ' + unescapePat(p));
            matches.forEach((m) => argv.push(m));
          } else argv.push(unescapePat(p));
        }
      }
      return argv;
    }
    glob(pattern) {
      const absolute = pattern.startsWith('/');
      const segs = pattern.split('/').filter((s, idx) => s !== '' || idx === 0).filter(Boolean);
      let results = [{ abs: absolute ? '/' : this.cwd, shown: absolute ? '/' : '' }];
      const join = (shown, name) => (shown === '' ? name : shown.endsWith('/') ? shown + name : shown + '/' + name);
      const joinAbs = (a, name) => (a === '/' ? '/' + name : a + '/' + name);
      segs.forEach((seg, idx) => {
        const last = idx === segs.length - 1;
        const next = [];
        if (seg === '**') {
          results.forEach((r) => {
            const walk = (abs, shown) => {
              next.push({ abs, shown });
              const n = this.node(abs);
              if (!n || n.type !== 'dir') return;
              Object.keys(n.children).sort().forEach((name) => {
                if (name.startsWith('.')) return;
                if (n.children[name].type === 'dir') walk(joinAbs(abs, name), join(shown, name));
              });
            };
            walk(r.abs, r.shown);
          });
        } else if (hasGlob(seg)) {
          const re = globSegToRegex(seg);
          results.forEach((r) => {
            const n = this.node(r.abs);
            if (!n || n.type !== 'dir') return;
            Object.keys(n.children).sort().forEach((name) => {
              if (name.startsWith('.') && !seg.startsWith('.')) return;
              if (!re.test(name)) return;
              if (!last && n.children[name].type !== 'dir') return;
              next.push({ abs: joinAbs(r.abs, name), shown: join(r.shown, name) });
            });
          });
        } else {
          const name = unescapePat(seg);
          results.forEach((r) => {
            const a = name === '..' ? normPath('..', r.abs) : name === '.' ? r.abs : joinAbs(r.abs, name);
            if (this.node(a)) next.push({ abs: a, shown: join(r.shown, name) });
          });
        }
        results = next;
      });
      const seen = {};
      return results.map((r) => r.shown).filter((s) => s && !seen[s] && (seen[s] = true));
    }

    execCommand(cmd, stdin, io) {
      let argv;
      let rawWords = cmd.words;
      // alias expansion (first word, unquoted)
      if (rawWords.length && !rawWords[0].quoted && this.aliases[rawWords[0].raw] != null && !io.noAlias) {
        const aliasToks = this.tokenize(this.aliases[rawWords[0].raw]);
        if (aliasToks.some((t) => t.t === 'op')) {
          const text = this.aliases[rawWords[0].raw] + ' ' + rawWords.slice(1).map((w) => w.raw).join(' ');
          const out = this.execLine(text, !io.tty);
          return { out: io.tty ? '' : out, code: this.lastExit };
        }
        rawWords = aliasToks.concat(rawWords.slice(1));
      }
      try {
        argv = this.expandWords(rawWords);
      } catch (e) {
        this.out('err', e.message + '\n');
        return { out: '', code: 1, abort: true };
      }
      // variable assignment
      while (argv.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(argv[0])) {
        const eq = argv[0].indexOf('=');
        this.env[argv[0].slice(0, eq)] = argv[0].slice(eq + 1);
        argv.shift();
      }
      // redirections
      let outTarget = null, errTarget = null, errToOut = false;
      for (const r of cmd.redirs) {
        if (r.op === '2>&1') { errToOut = true; continue; }
        let t;
        try { t = this.expandWords([r.target]); } catch (e) { this.out('err', e.message + '\n'); return { out: '', code: 1 }; }
        t = t[0];
        if (r.op === '<') {
          const n = this.node(this.abs(t));
          if (!n) { this.out('err', 'zsh: no such file or directory: ' + t + '\n'); return { out: '', code: 1 }; }
          if (n.type === 'dir') { this.out('err', 'zsh: is a directory: ' + t + '\n'); return { out: '', code: 1 }; }
          stdin = n.content;
        } else if (r.op === '>' || r.op === '>>') outTarget = { path: t, append: r.op === '>>' };
        else if (r.op === '2>' || r.op === '2>>') errTarget = { path: t, append: r.op === '2>>' };
        else if (r.op === '&>') { outTarget = { path: t, append: false }; errToOut = true; }
      }
      if (outTarget) {
        const chk = this.checkWritable(outTarget.path, io.root);
        if (chk) { this.out('err', chk + '\n'); return { out: '', code: 1 }; }
        if (!outTarget.append) this.writeTo(outTarget.path, '', false);
      }
      if (errTarget && errTarget.path !== '/dev/null') {
        const chk = this.checkWritable(errTarget.path, io.root);
        if (chk) { this.out('err', chk + '\n'); return { out: '', code: 1 }; }
        if (!errTarget.append) this.writeTo(errTarget.path, '', false);
      }
      if (!argv.length) return { out: '', code: 0 };
      const cmdIo = { tty: io.tty && !outTarget, root: !!io.root };
      let r;
      try {
        r = this.dispatch(argv, stdin, cmdIo);
      } catch (e) {
        if (e instanceof ShellError) throw e;
        r = { err: (argv[0] + ': ' + (e.message || e)) + '\n', code: 1 };
      }
      r = r || {};
      let out = r.out || '', err = r.err || '';
      if (errToOut) { out = out + err; err = ''; }
      if (err) {
        if (errTarget) { if (errTarget.path !== '/dev/null') this.writeTo(errTarget.path, err, true); }
        else this.out('err', err);
      }
      if (r.note) this.note(r.note);
      if (outTarget) {
        if (outTarget.path !== '/dev/null') this.writeTo(outTarget.path, out, true);
        out = '';
      }
      return { out, code: r.code || 0 };
    }
    checkWritable(p, root) {
      if (p === '/dev/null') return null;
      const abs = this.abs(p);
      const n = this.node(abs);
      if (n) {
        if (n.type === 'dir') return 'zsh: is a directory: ' + p;
        if (!this.can(n, 2, root)) return 'zsh: permission denied: ' + p;
        return null;
      }
      const { dir } = this.parentOf(abs);
      if (!dir || dir.type !== 'dir') return 'zsh: no such file or directory: ' + p;
      if (!this.can(dir, 2, root)) return 'zsh: permission denied: ' + p;
      return null;
    }
    writeTo(p, text, append) {
      if (p === '/dev/null') return;
      const abs = this.abs(p);
      const n = this.node(abs);
      if (n && n.type === 'file') {
        n.content = append ? n.content + text : text;
        delete n.size; n.mtime = Date.now();
      } else if (!n) {
        const { dir, name } = this.parentOf(abs);
        if (dir) dir.children[name] = F(text, { mtime: Date.now() });
      }
    }

    findInPath(name) {
      for (const d of (this.env.PATH || '').split(':')) {
        if (!d) continue;
        const p = normPath(d, '/') + '/' + name;
        const n = this.node(p);
        if (n && n.type === 'file' && n.mode & 0o111) return p;
      }
      return null;
    }

    dispatch(argv, stdin, io) {
      const name = argv[0];
      const args = argv.slice(1);
      if (name.indexOf('/') >= 0) return this.runPathCommand(name, args, io);
      if (BUILTINS.indexOf(name) >= 0) return COMMANDS[name === '.' ? 'source' : name].call(this, args, stdin, io);
      const where = this.findInPath(name);
      if (!where) {
        const hint = HINTS[name];
        return { err: 'zsh: command not found: ' + name + '\n', code: 127, note: hint || null };
      }
      if (COMMANDS[name]) return COMMANDS[name].call(this, args, stdin, io);
      const msg = NOT_SIMULATED[name];
      return { note: msg || (name + ' is installed, but this practice terminal doesn\'t simulate it. Try it on your Mac.'), code: 0 };
    }

    runPathCommand(p, args, io) {
      const abs = this.abs(p);
      const n = this.node(abs);
      if (!n) return { err: 'zsh: no such file or directory: ' + p + '\n', code: 127 };
      if (n.type === 'dir') return { err: 'zsh: permission denied: ' + p + '\n', code: 126 };
      if (!this.can(n, 1, io.root)) return { err: 'zsh: permission denied: ' + p + '\n', code: 126 };
      const base = baseName(abs);
      if (n.content === '(compiled program)\n') return this.dispatch([base].concat(args), '', io);
      return this.runScript(abs, args, io);
    }
    runScript(abs, args, io) {
      const n = this.node(abs);
      if (this.depth > 8) return { err: 'zsh: too many nested scripts\n', code: 1 };
      this.depth++;
      const savedCwd = this.cwd;
      let captured = '';
      try {
        const lines = n.content.split('\n');
        for (const raw of lines) {
          const l = raw.trim();
          if (!l || l.startsWith('#')) continue;
          const o = this.execLine(l, !io.tty);
          if (!io.tty) captured += o;
        }
      } finally { this.depth--; this.cwd = savedCwd; this.env.PWD = savedCwd; }
      return { out: captured, code: this.lastExit };
    }
    sourceFile(abs) {
      const n = this.node(abs);
      this.depth++;
      try {
        n.content.split('\n').forEach((raw) => {
          const l = raw.trim();
          if (!l || l.startsWith('#')) return;
          this.execLine(l, false);
        });
      } finally { this.depth--; }
    }

    // ----- git helpers -----
    initRepo(dirAbs, withCommit) {
      const dirNode = this.node(dirAbs);
      if (!dirNode.children['.git']) dirNode.children['.git'] = D({});
      const repo = { branch: 'main', commits: [], index: {} };
      dirNode.children['.git'].repo = repo;
      if (withCommit) {
        const snap = treeFiles(dirNode, '', {});
        repo.index = Object.assign({}, snap);
        repo.commits.push({ hash: 'a1f3c9e', msg: 'First version of my-app', snap: Object.assign({}, snap) });
      }
      return repo;
    }
    findRepo() {
      let p = this.cwd;
      while (true) {
        const n = this.node(p);
        if (n && n.children && n.children['.git']) return { path: p, node: n, repo: n.children['.git'].repo || this.initRepo(p, false) };
        if (p === '/') return null;
        p = normPath('..', p);
      }
    }
    nextHash() {
      this.hashCounter++;
      const h = (this.hashCounter * 2654435761 >>> 0).toString(16);
      return ('0000000' + h).slice(-7);
    }
  }

  class ShellError extends Error { constructor(kind, detail) { super(kind); this.kind = kind; this.detail = detail; } }

  const HINTS = {
    tree: 'tree isn\'t installed yet. Install it with: brew install tree',
    tldr: 'tldr isn\'t installed yet. Install it with: brew install tldr',
    wget: 'wget isn\'t installed yet. Install it with: brew install wget',
    jq: 'Install it with: brew install jq',
    htop: 'Install it with: brew install htop',
    rg: 'rg comes from: brew install ripgrep',
    trash: 'Install it with: brew install trash',
    node: 'Install it with: brew install node',
    npm: 'npm comes with Node: brew install node',
    gh: 'Install it with: brew install gh',
    sl: 'Typo? Did you mean ls?',
    cls: 'cls is Windows. On a Mac it\'s clear (or Ctrl-L).',
    dir: 'dir is Windows. On a Mac it\'s ls.',
    copy: 'copy is Windows. On a Mac it\'s cp.',
    del: 'del is Windows. On a Mac it\'s rm.',
    python: 'On a Mac the command is python3.',
    pip: 'On a Mac try pip3, or python3 -m pip.',
    ll: 'll isn\'t built in. Make it yourself: alias ll=\'ls -la\'',
    cd: null
  };

  // ---------- option parsing ----------
  function parseOpts(args, withValue) {
    // returns {flags:Set, values:{}, rest:[]}
    withValue = withValue || '';
    const flags = new Set(), values = {}, rest = [];
    let i = 0;
    for (; i < args.length; i++) {
      const a = args[i];
      if (a === '--') { i++; break; }
      if (a.startsWith('--') && a.length > 2) { flags.add(a); continue; }
      if (a.startsWith('-') && a.length > 1 && !/^-\d+$/.test(a)) {
        for (let k = 1; k < a.length; k++) {
          const ch = a[k];
          if (withValue.indexOf(ch) >= 0) {
            const v = a.slice(k + 1) || args[++i];
            values[ch] = v;
            break;
          }
          flags.add(ch);
        }
        continue;
      }
      if (/^-\d+$/.test(a)) { values.num = a.slice(1); continue; }
      rest.push(a);
    }
    for (; i < args.length; i++) rest.push(args[i]);
    return { flags, values, rest };
  }
  function lines(text) {
    if (!text) return [];
    const ls = text.split('\n');
    if (ls[ls.length - 1] === '') ls.pop();
    return ls;
  }
  const join = (ls) => (ls.length ? ls.join('\n') + '\n' : '');

  function badHelp(cmd, usage) {
    return { err: cmd + ': unrecognized option `--help\'\nusage: ' + usage + '\n', code: 1, note: 'Many built-in Mac commands don\'t support --help. Use man ' + cmd + ' instead.' };
  }

  // ---------- commands ----------
  const COMMANDS = {
    pwd() { return { out: this.cwd + '\n' }; },
    true() { return {}; },
    false() { return { code: 1 }; },

    cd(args) {
      let target = args[0];
      if (target === undefined) target = HOME;
      if (target === '-') {
        if (!this.oldpwd) return { err: 'cd: no previous directory\n', code: 1 };
        target = this.oldpwd;
      }
      const abs = this.abs(target);
      const n = this.node(abs);
      if (!n) return { err: 'cd: no such file or directory: ' + args[0] + '\n', code: 1 };
      if (n.type !== 'dir') return { err: 'cd: not a directory: ' + args[0] + '\n', code: 1 };
      if (!this.can(n, 1, false)) return { err: 'cd: permission denied: ' + args[0] + '\n', code: 1 };
      this.oldpwd = this.cwd;
      this.cwd = abs;
      this.env.PWD = abs;
      if (args[0] === '-') return { out: this.displayPath(abs) + '\n' };
      return {};
    },

    ls(args, stdin, io) {
      if (args.indexOf('--help') >= 0) return badHelp('ls', 'ls [-@ABCFGHILOPRSTUWabcdefghiklmnopqrstuvwxy1%,] [--color=when] [-D format] [file ...]');
      const o = parseOpts(args);
      const f = o.flags;
      const long = f.has('l'), all = f.has('a'), almost = f.has('A'), hum = f.has('h');
      const targets = o.rest.length ? o.rest : ['.'];
      let err = '';
      const fileEntries = [], dirEntries = [];
      targets.forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) { err += 'ls: ' + t + ': No such file or directory\n'; return; }
        if (n.type === 'dir' && !f.has('d')) dirEntries.push({ t, n, abs }); else fileEntries.push({ name: t, n });
      });
      const sortEntries = (arr) => {
        if (f.has('t')) arr.sort((a, b) => b.n.mtime - a.n.mtime || (a.name < b.name ? -1 : 1));
        else if (f.has('S')) arr.sort((a, b) => sizeOf(b.n) - sizeOf(a.n) || (a.name < b.name ? -1 : 1));
        else arr.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
        if (f.has('r')) arr.reverse();
        return arr;
      };
      const fmt = (entries, showTotal) => {
        if (!entries.length) return showTotal && long ? 'total 0\n' : '';
        if (long) {
          const sizes = entries.map((e) => (hum ? human(sizeOf(e.n)) : String(sizeOf(e.n))));
          const sw = Math.max.apply(null, sizes.map((s) => s.length));
          let s = '';
          if (showTotal) s += 'total ' + entries.reduce((acc, e) => acc + Math.ceil(sizeOf(e.n) / 512), 0) + '\n';
          entries.forEach((e, i) => {
            const links = e.n.type === 'dir' ? Object.keys(e.n.children).length + 2 : 1;
            const owner = e.n.owner === 'root' ? 'root' : USER;
            const group = e.n.owner === 'root' ? 'wheel' : 'staff';
            s += modeStr(e.n) + '  ' + pad(links, 2, true) + ' ' + pad(owner, 5) + ' ' + pad(group, 6) + ' ' + pad(sizes[i], sw, true) + ' ' + lsDate(e.n.mtime) + ' ' + e.name + '\n';
          });
          return s;
        }
        const names = entries.map((e) => e.name + (f.has('F') && e.n.type === 'dir' ? '/' : ''));
        if (!io.tty || f.has('1')) return join(names);
        return columns(names, this.columns);
      };
      let out = '';
      if (fileEntries.length) out += fmt(sortEntries(fileEntries), false);
      dirEntries.forEach((d, idx) => {
        if (!this.can(d.n, 4, false)) { err += 'ls: ' + d.t + ': Permission denied\n'; return; }
        let entries = Object.keys(d.n.children).filter((nm) => all || almost || !nm.startsWith('.')).map((nm) => ({ name: nm, n: d.n.children[nm] }));
        entries = sortEntries(entries);
        if (all) entries = [{ name: '.', n: d.n }, { name: '..', n: this.node(normPath('..', d.abs)) }].concat(entries);
        if (targets.length > 1) out += (out ? '\n' : '') + d.t + ':\n';
        out += fmt(entries, true);
        if (f.has('R')) {
          entries.filter((e) => e.n.type === 'dir' && e.name !== '.' && e.name !== '..').forEach((e) => {
            const sub = COMMANDS.ls.call(this, ['-' + Array.from(f).filter((x) => x.length === 1).join(''), (d.t === '.' ? '.' : d.t) + '/' + e.name].filter((x) => x !== '-'), '', io);
            out += '\n' + (d.t === '.' ? '.' : d.t) + '/' + e.name + ':\n' + (sub.out || '').replace(/^.*:\n/, '');
          });
        }
      });
      return { out, err, code: err ? 1 : 0 };
    },

    mkdir(args) {
      if (args.indexOf('--help') >= 0) return badHelp('mkdir', 'mkdir [-pv] [-m mode] directory_name ...');
      const o = parseOpts(args, 'm');
      if (!o.rest.length) return { err: 'usage: mkdir [-pv] [-m mode] directory_name ...\n', code: 64 };
      let err = '';
      o.rest.forEach((t) => {
        const abs = this.abs(t);
        if (o.flags.has('p')) {
          let n = this.root, p = '';
          for (const s of splitPath(abs)) {
            p += '/' + s;
            if (!n.children[s]) {
              if (!this.can(n, 2, false)) { err += 'mkdir: ' + t + ': Permission denied\n'; return; }
              n.children[s] = D({}, { mtime: Date.now() });
            } else if (n.children[s].type !== 'dir') { err += 'mkdir: ' + t + ': Not a directory\n'; return; }
            n = n.children[s];
          }
          return;
        }
        if (this.node(abs)) { err += 'mkdir: ' + t + ': File exists\n'; return; }
        const { dir, name } = this.parentOf(abs);
        if (!dir) { err += 'mkdir: ' + t + ': No such file or directory\n'; return; }
        if (!this.can(dir, 2, false)) { err += 'mkdir: ' + t + ': Permission denied\n'; return; }
        dir.children[name] = D({}, { mtime: Date.now() });
      });
      return { err, code: err ? 1 : 0 };
    },

    touch(args, stdin, io) {
      if (!args.length) return { err: 'usage: touch [-A [-][[hh]mm]SS] [-achm] [-r file] [-t [[CC]YY]MMDDhhmm[.SS]] file ...\n', code: 1 };
      let err = '';
      args.filter((a) => !a.startsWith('-')).forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (n) { n.mtime = Date.now(); return; }
        const { dir, name } = this.parentOf(abs);
        if (!dir || dir.type !== 'dir') { err += 'touch: ' + t + ': No such file or directory\n'; return; }
        if (!this.can(dir, 2, io.root)) { err += 'touch: ' + t + ': Permission denied\n'; return; }
        dir.children[name] = F('', { mtime: Date.now(), owner: io.root ? 'root' : USER });
      });
      return { err, code: err ? 1 : 0 };
    },

    cat(args, stdin, io) {
      const o = parseOpts(args);
      let out = '', err = '';
      if (!o.rest.length) out = stdin;
      o.rest.forEach((t) => {
        if (t === '-') { out += stdin; return; }
        const n = this.node(this.abs(t));
        if (!n) { err += 'cat: ' + t + ': No such file or directory\n'; return; }
        if (n.type === 'dir') { err += 'cat: ' + t + ': Is a directory\n'; return; }
        if (!this.can(n, 4, io.root)) { err += 'cat: ' + t + ': Permission denied\n'; return; }
        if (!n.content && n.size) { out += '(binary file: ' + human(n.size) + ' of data that would look like gibberish)\n'; return; }
        out += n.content;
      });
      if (o.flags.has('n')) out = join(lines(out).map((l, i) => pad(i + 1, 6, true) + '\t' + l));
      return { out, err, code: err ? 1 : 0 };
    },

    echo(args) {
      let nl = true;
      if (args[0] === '-n') { nl = false; args = args.slice(1); }
      let s = args.join(' ').replace(/\\n/g, '\n').replace(/\\t/g, '\t');
      return { out: s + (nl ? '\n' : '') };
    },

    printf(args) {
      if (!args.length) return { err: 'printf: not enough arguments\n', code: 1 };
      let fmt = args[0], rest = args.slice(1), out = '';
      const once = () => {
        let used = 0;
        const s = fmt.replace(/%[sd%]/g, (m) => { if (m === '%%') return '%'; used++; return rest.shift() || ''; });
        out += s.replace(/\\n/g, '\n').replace(/\\t/g, '\t');
        return used;
      };
      let u = once();
      while (rest.length && u > 0) u = once();
      return { out };
    },

    rm(args, stdin, io) {
      if (args.indexOf('--help') >= 0) return badHelp('rm', 'rm [-f | -i] [-dIPRrvWx] file ...');
      const o = parseOpts(args);
      const rec = o.flags.has('r') || o.flags.has('R'), force = o.flags.has('f');
      if (!o.rest.length) return force ? {} : { err: 'usage: rm [-f | -i] [-dIPRrvWx] file ...\n       unlink [--] file\n', code: 64 };
      let err = '', out = '';
      o.rest.forEach((t) => {
        const abs = this.abs(t);
        if (abs === '/' ) { err += 'rm: "/" may not be removed\n'; return; }
        const n = this.node(abs);
        if (!n) { if (!force) err += 'rm: ' + t + ': No such file or directory\n'; return; }
        if (n.type === 'dir' && !rec) { err += 'rm: ' + t + ': is a directory\n'; return; }
        const { dir, name } = this.parentOf(abs);
        if (!this.can(dir, 2, io.root)) { err += 'rm: ' + t + ': Permission denied\n'; return; }
        if (this.cwd === abs || this.cwd.startsWith(abs + '/')) {
          delete dir.children[name];
          return;
        }
        delete dir.children[name];
        if (o.flags.has('v')) out += t + '\n';
      });
      return { out, err, code: err ? 1 : 0 };
    },

    rmdir(args) {
      let err = '';
      args.forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) { err += 'rmdir: ' + t + ': No such file or directory\n'; return; }
        if (n.type !== 'dir') { err += 'rmdir: ' + t + ': Not a directory\n'; return; }
        if (Object.keys(n.children).length) { err += 'rmdir: ' + t + ': Directory not empty\n'; return; }
        const { dir, name } = this.parentOf(abs);
        delete dir.children[name];
      });
      return { err, code: err ? 1 : 0 };
    },

    cp(args, stdin, io) {
      const o = parseOpts(args);
      const rec = o.flags.has('r') || o.flags.has('R');
      if (o.rest.length < 2) return { err: 'usage: cp [-R [-H | -L | -P]] [-fi | -n] [-aclpSsvXx] source_file target_file\n       cp [-R [-H | -L | -P]] [-fi | -n] [-aclpSsvXx] source_file ... target_directory\n', code: 64 };
      const dest = o.rest[o.rest.length - 1];
      const srcs = o.rest.slice(0, -1);
      const destAbs = this.abs(dest);
      const destNode = this.node(destAbs);
      if (srcs.length > 1 && (!destNode || destNode.type !== 'dir')) return { err: 'cp: ' + dest + ' is not a directory\n', code: 1 };
      let err = '', out = '';
      srcs.forEach((s) => {
        const sAbs = this.abs(s);
        const n = this.node(sAbs);
        if (!n) { err += 'cp: ' + s + ': No such file or directory\n'; return; }
        if (n.type === 'dir' && !rec) { err += 'cp: ' + s + ' is a directory (not copied).\n'; return; }
        let targetAbs = destNode && destNode.type === 'dir' ? (destAbs === '/' ? '' : destAbs) + '/' + baseName(sAbs) : destAbs;
        if (targetAbs === sAbs) { err += 'cp: ' + s + ' and ' + dest + ' are identical (not copied).\n'; return; }
        if (n.type === 'dir' && (targetAbs + '/').startsWith(sAbs + '/')) { err += 'cp: ' + dest + ' is inside ' + s + '\n'; return; }
        const { dir, name } = this.parentOf(targetAbs);
        if (!dir || dir.type !== 'dir') { err += 'cp: ' + dest + ': No such file or directory\n'; return; }
        if (!this.can(dir, 2, io.root)) { err += 'cp: ' + dest + ': Permission denied\n'; return; }
        const copy = JSON.parse(JSON.stringify(n));
        const stamp = (x) => { x.mtime = Date.now(); x.owner = io.root ? 'root' : USER; if (x.children) Object.values(x.children).forEach(stamp); };
        stamp(copy);
        if (dir.children[name] && dir.children[name].type === 'dir' && copy.type === 'dir') {
          // merge into existing folder (matches cp -R into existing target with trailing slash behaviour loosely)
          Object.assign(dir.children[name].children, copy.children);
        } else dir.children[name] = copy;
        if (o.flags.has('v')) out += s + ' -> ' + this.displayPath(targetAbs) + '\n';
      });
      return { out, err, code: err ? 1 : 0 };
    },

    mv(args, stdin, io) {
      const o = parseOpts(args);
      if (o.rest.length < 2) return { err: 'usage: mv [-f | -i | -n] [-hv] source target\n       mv [-f | -i | -n] [-v] source ... directory\n', code: 64 };
      const dest = o.rest[o.rest.length - 1];
      const srcs = o.rest.slice(0, -1);
      const destAbs = this.abs(dest);
      const destNode = this.node(destAbs);
      if (srcs.length > 1 && (!destNode || destNode.type !== 'dir')) return { err: 'mv: ' + dest + ' is not a directory\n', code: 1 };
      let err = '', out = '';
      srcs.forEach((s) => {
        const sAbs = this.abs(s);
        const n = this.node(sAbs);
        if (!n) { err += 'mv: rename ' + s + ' to ' + dest + ': No such file or directory\n'; return; }
        let targetAbs = destNode && destNode.type === 'dir' ? (destAbs === '/' ? '' : destAbs) + '/' + baseName(sAbs) : destAbs;
        if (targetAbs === sAbs) return;
        if (n.type === 'dir' && (targetAbs + '/').startsWith(sAbs + '/')) { err += 'mv: rename ' + s + ' to ' + dest + ': Invalid argument\n'; return; }
        const src = this.parentOf(sAbs);
        const dst = this.parentOf(targetAbs);
        if (!dst.dir || dst.dir.type !== 'dir') { err += 'mv: rename ' + s + ' to ' + dest + ': No such file or directory\n'; return; }
        if (!this.can(dst.dir, 2, io.root) || !this.can(src.dir, 2, io.root)) { err += 'mv: rename ' + s + ' to ' + dest + ': Permission denied\n'; return; }
        const existing = dst.dir.children[dst.name];
        if (existing && existing.type === 'dir' && Object.keys(existing.children).length) { err += 'mv: rename ' + s + ' to ' + dest + ': Directory not empty\n'; return; }
        delete src.dir.children[src.name];
        dst.dir.children[dst.name] = n;
        if (this.cwd === sAbs || this.cwd.startsWith(sAbs + '/')) { this.cwd = targetAbs + this.cwd.slice(sAbs.length); this.env.PWD = this.cwd; }
        if (o.flags.has('v')) out += s + ' -> ' + dest + '\n';
      });
      return { out, err, code: err ? 1 : 0 };
    },

    head(args, stdin) { return headTail.call(this, 'head', args, stdin); },
    tail(args, stdin) { return headTail.call(this, 'tail', args, stdin); },

    wc(args, stdin) {
      const o = parseOpts(args);
      const want = ['l', 'w', 'c'].filter((x) => o.flags.has(x) || o.flags.has('m') && x === 'c');
      const cols = want.length ? want : ['l', 'w', 'c'];
      const count = (text) => ({ l: (text.match(/\n/g) || []).length, w: (text.match(/\S+/g) || []).length, c: text.length });
      const fmtRow = (c, name) => cols.map((k) => pad(c[k], 8, true)).join('') + (name ? ' ' + name : '') + '\n';
      if (!o.rest.length) return { out: fmtRow(count(stdin)) };
      let out = '', err = '';
      const tot = { l: 0, w: 0, c: 0 };
      o.rest.forEach((t) => {
        const n = this.node(this.abs(t));
        if (!n) { err += 'wc: ' + t + ': open: No such file or directory\n'; return; }
        if (n.type === 'dir') { err += 'wc: ' + t + ': read: Is a directory\n'; return; }
        const c = count(n.content);
        if (!n.content && n.size) c.c = n.size;
        tot.l += c.l; tot.w += c.w; tot.c += c.c;
        out += fmtRow(c, t);
      });
      if (o.rest.length > 1) out += fmtRow(tot, 'total');
      return { out, err, code: err ? 1 : 0 };
    },

    grep(args, stdin) {
      if (args.indexOf('--help') >= 0) return { out: 'usage: grep [-abcdDEFGHhIiJLlMmnOopqRSsUVvwXxZz] [-A num] [-B num] [-C[num]]\n\t[-e pattern] [-f file] [--binary-files=value] [--color=when]\n\t[--context[=num]] [--directories=action] [--label] [--line-buffered]\n\t[--null] [pattern] [file ...]\n' };
      const o = parseOpts(args, 'e');
      const f = o.flags;
      let pattern = o.values.e;
      const rest = o.rest.slice();
      if (pattern == null) pattern = rest.shift();
      if (pattern == null) return { err: 'usage: grep [-abcdDEFGHhIiJLlMmnOopqRSsUVvwXxZz] [-A num] [-B num] [-C[num]]\n\t[-e pattern] [-f file] [--binary-files=value] [--color=when]\n\t[--context[=num]] [--directories=action] [--label] [--line-buffered]\n\t[--null] [pattern] [file ...]\n', code: 2 };
      let src = pattern;
      if (f.has('F')) src = src.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      else if (!f.has('E')) src = src.replace(/\\([|+?(){}])/g, '\u0000$1').replace(/([|+?(){}])/g, '\\$1').replace(/\u0000([|+?(){}])/g, '$1');
      if (f.has('w')) src = '\\b(?:' + src + ')\\b';
      if (f.has('x')) src = '^(?:' + src + ')$';
      let re;
      try { re = new RegExp(src, f.has('i') ? 'i' : ''); } catch (e) { return { err: 'grep: invalid pattern\n', code: 2 }; }
      const rec = f.has('r') || f.has('R');
      const files = [];
      let err = '';
      if (!rest.length && rec) rest.push('.');
      rest.forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) { err += 'grep: ' + t + ': No such file or directory\n'; return; }
        if (n.type === 'dir') {
          if (!rec) { err += 'grep: ' + t + ': Is a directory\n'; return; }
          const walk = (node, shown) => {
            Object.keys(node.children).sort().forEach((name) => {
              const c = node.children[name];
              const p = shown + '/' + name;
              if (c.type === 'dir') { if (name !== '.git') walk(c, p); } else files.push({ name: p.replace(/^\.\//, './'), n: c });
            });
          };
          walk(n, t.replace(/\/$/, ''));
        } else files.push({ name: t, n });
      });
      const multi = files.length > 1 || rec;
      let out = '', any = false;
      const scan = (text, name) => {
        let count = 0, res = '';
        lines(text).forEach((line, idx) => {
          const m = re.test(line);
          if (m !== f.has('v')) {
            count++;
            if (!f.has('c') && !f.has('l') && !f.has('q')) res += (multi && !f.has('h') ? name + ':' : '') + (f.has('n') ? (idx + 1) + ':' : '') + line + '\n';
          }
        });
        if (count) any = true;
        if (f.has('l')) return count ? name + '\n' : '';
        if (f.has('c')) return (multi ? name + ':' : '') + count + '\n';
        return res;
      };
      if (!files.length && !rest.length) out = scan(stdin, '(standard input)');
      files.forEach((x) => {
        if (!x.n.content && x.n.size) return;
        out += scan(x.n.content, x.name);
      });
      if (f.has('q')) out = '';
      return { out, err, code: err ? 2 : any ? 0 : 1 };
    },

    find(args, stdin, io) {
      const paths = [];
      let i = 0;
      while (i < args.length && !args[i].startsWith('-')) paths.push(args[i++]);
      if (!paths.length) paths.push('.');
      const tests = [];
      let maxdepth = Infinity, mindepth = 0;
      for (; i < args.length; i++) {
        const a = args[i];
        if (a === '-name' || a === '-iname') {
          const v = args[++i];
          if (v == null) return { err: 'find: ' + a + ': requires additional arguments\n', code: 1 };
          const re = globSegToRegex(v.replace(/([{},])/g, '\\$1'));
          const reI = new RegExp(re.source, a === '-iname' ? 'i' : '');
          tests.push((name) => reI.test(name));
        } else if (a === '-type') {
          const v = args[++i];
          tests.push((name, n) => (v === 'd' ? n.type === 'dir' : n.type === 'file'));
        } else if (a === '-maxdepth') maxdepth = parseInt(args[++i], 10);
        else if (a === '-mindepth') mindepth = parseInt(args[++i], 10);
        else if (a === '-size') {
          const v = args[++i] || '';
          const m = v.match(/^([+-]?)(\d+)([kMG]?)$/);
          if (m) {
            const mult = { '': 512, k: 1024, M: 1048576, G: 1073741824 }[m[3]];
            const lim = parseInt(m[2], 10) * mult;
            tests.push((name, n) => n.type === 'file' && (m[1] === '+' ? sizeOf(n) > lim : m[1] === '-' ? sizeOf(n) < lim : Math.ceil(sizeOf(n) / mult) === parseInt(m[2], 10)));
          }
        } else if (a === '-print') { /* default */ }
        else if (a === '-delete' || a === '-exec') {
          return { err: '', note: 'find ' + a + ' isn\'t simulated here (on purpose: it changes many files at once). On your Mac, run the same find WITHOUT ' + a + ' first to see exactly what it would touch.', code: 1 };
        } else return { err: 'find: ' + a + ': unknown primary or operator\n', code: 1 };
      }
      let out = '', err = '';
      paths.forEach((p) => {
        const abs = this.abs(p);
        const n = this.node(abs);
        if (!n) { err += 'find: ' + p + ': No such file or directory\n'; return; }
        const walk = (node, shown, depth) => {
          const name = depth === 0 ? baseName(shown) : shown.split('/').pop();
          if (depth >= mindepth && tests.every((t) => t(name, node))) out += shown + '\n';
          if (node.type !== 'dir' || depth >= maxdepth) return;
          if (!this.can(node, 4, io.root)) { err += 'find: ' + shown + ': Permission denied\n'; return; }
          Object.keys(node.children).sort().forEach((c) => walk(node.children[c], (shown === '/' ? '' : shown.replace(/\/$/, '')) + '/' + c, depth + 1));
        };
        walk(n, p, 0);
      });
      return { out, err, code: err ? 1 : 0 };
    },

    sort(args, stdin) {
      const o = parseOpts(args, 'kt');
      let text = stdin;
      let err = '';
      if (o.rest.length) {
        text = '';
        o.rest.forEach((t) => {
          const n = this.node(this.abs(t));
          if (!n || n.type !== 'file') { err += 'sort: No such file or directory\n'; return; }
          text += n.content;
        });
      }
      let ls = lines(text);
      const key = (l) => {
        if (!o.values.k) return l;
        const k = parseInt(o.values.k, 10);
        const parts = o.values.t ? l.split(o.values.t) : l.trim().split(/\s+/);
        return parts.slice(k - 1).join(o.values.t || ' ');
      };
      const hval = (s) => {
        const m = String(s).trim().match(/^([\d.]+)\s*([BKMGT]?)/i);
        if (!m) return 0;
        return parseFloat(m[1]) * Math.pow(1024, 'BKMGT'.indexOf((m[2] || 'B').toUpperCase()));
      };
      const fl = o.flags;
      if (fl.has('n')) ls.sort((a, b) => (parseFloat(key(a)) || 0) - (parseFloat(key(b)) || 0) || (a < b ? -1 : a > b ? 1 : 0));
      else if (fl.has('h')) ls.sort((a, b) => hval(key(a)) - hval(key(b)));
      else ls.sort((a, b) => { const x = fl.has('f') ? key(a).toLowerCase() : key(a), y = fl.has('f') ? key(b).toLowerCase() : key(b); return x < y ? -1 : x > y ? 1 : 0; });
      if (fl.has('r')) ls.reverse();
      if (fl.has('u')) ls = ls.filter((l, i) => i === 0 || l !== ls[i - 1]);
      return { out: join(ls), err, code: err ? 2 : 0 };
    },

    uniq(args, stdin) {
      const o = parseOpts(args);
      let text = stdin;
      if (o.rest.length) { const n = this.node(this.abs(o.rest[0])); if (!n) return { err: 'uniq: ' + o.rest[0] + ': No such file or directory\n', code: 1 }; text = n.content; }
      const ls = lines(text);
      const groups = [];
      ls.forEach((l) => { if (groups.length && groups[groups.length - 1].l === l) groups[groups.length - 1].c++; else groups.push({ l, c: 1 }); });
      let g = groups;
      if (o.flags.has('d')) g = g.filter((x) => x.c > 1);
      if (o.flags.has('u')) g = g.filter((x) => x.c === 1);
      return { out: join(g.map((x) => (o.flags.has('c') ? pad(x.c, 4, true) + ' ' : '') + x.l)) };
    },

    cut(args, stdin) {
      const o = parseOpts(args, 'dfc');
      let text = stdin;
      if (o.rest.length) { const n = this.node(this.abs(o.rest[0])); if (!n) return { err: 'cut: ' + o.rest[0] + ': No such file or directory\n', code: 1 }; text = n.content; }
      if (!o.values.f && !o.values.c) return { err: 'usage: cut -b list [-n] [file ...]\n       cut -c list [file ...]\n       cut -f list [-s] [-w | -d delim] [file ...]\n', code: 1 };
      const parseList = (s) => {
        const want = [];
        s.split(',').forEach((part) => {
          const m = part.match(/^(\d*)-(\d*)$/);
          if (m) { const a = parseInt(m[1] || '1', 10), b = m[2] ? parseInt(m[2], 10) : 999; for (let k = a; k <= b; k++) want.push(k); }
          else want.push(parseInt(part, 10));
        });
        return want;
      };
      if (o.values.c) {
        const want = parseList(o.values.c);
        return { out: join(lines(text).map((l) => want.filter((k) => k <= l.length).map((k) => l[k - 1]).join(''))) };
      }
      const d = o.values.d != null ? o.values.d : '\t';
      const want = parseList(o.values.f);
      return { out: join(lines(text).map((l) => { const p = l.split(d); if (p.length === 1) return l; return want.filter((k) => k <= p.length).map((k) => p[k - 1]).join(d); })) };
    },

    history(args) {
      let start = Math.max(0, this.history.length - 16);
      if (args[0] && /^-?\d+$/.test(args[0])) {
        const k = parseInt(args[0], 10);
        start = k < 0 ? Math.max(0, this.history.length + k) : Math.max(0, k - 1);
      }
      // zsh doesn't list the history command itself as the last entry
      const items = this.history.slice(0, -1);
      let out = '';
      for (let i = start; i < items.length; i++) out += pad(i + 1, 5, true) + '  ' + items[i] + '\n';
      return { out };
    },

    clear() { this._effects.push({ type: 'clear' }); return {}; },

    which(args) {
      let out = '', code = 0;
      args.filter((a) => !a.startsWith('-')).forEach((name) => {
        if (this.aliases[name] != null) out += name + ': aliased to ' + this.aliases[name] + '\n';
        else if (BUILTINS.indexOf(name) >= 0) out += name + ': shell built-in command\n';
        else { const p = this.findInPath(name); if (p) out += p + '\n'; else { out += name + ' not found\n'; code = 1; } }
      });
      return { out, code };
    },
    type(args) {
      let out = '', code = 0;
      args.forEach((name) => {
        if (this.aliases[name] != null) out += name + ' is an alias for ' + this.aliases[name] + '\n';
        else if (BUILTINS.indexOf(name) >= 0) out += name + ' is a shell builtin\n';
        else { const p = this.findInPath(name); if (p) out += name + ' is ' + p + '\n'; else { out += name + ' not found\n'; code = 1; } }
      });
      return { out, code };
    },

    whoami() { return { out: USER + '\n' }; },
    uname(args) { return { out: args.indexOf('-a') >= 0 ? 'Darwin mac 25.2.0 Darwin Kernel arm64\n' : 'Darwin\n' }; },
    date() {
      const d = new Date();
      return { out: DAYS[d.getDay()] + ' ' + MONTHS[d.getMonth()] + ' ' + pad(d.getDate(), 2, true) + ' ' + z2(d.getHours()) + ':' + z2(d.getMinutes()) + ':' + z2(d.getSeconds()) + ' ' + d.getFullYear() + '\n' };
    },
    sleep() { return {}; },

    man(args) {
      const name = args[args.length - 1];
      if (!name) return { out: 'What manual page do you want?\nFor example, try \'man man\'.\n', code: 1 };
      if (name === 'man') return { out: MAN.man + '\n' };
      const page = MAN[name];
      if (!page) return { err: 'No manual entry for ' + name + '\n', code: 1, note: 'This practice terminal only has short pages. On your Mac, man has the full manual for almost every built-in command.' };
      return { out: page.toUpperCase().split('\n')[0] + '\n\n' + page + '\n', note: 'On your Mac, man opens a scrolling page. Space goes down, / searches, q quits.' };
    },
    less(args, stdin) {
      const r = COMMANDS.cat.call(this, args, stdin, {});
      r.note = 'On your Mac, less lets you scroll a long file. Space goes down, b goes up, /word searches, q quits.';
      return r;
    },

    open(args) {
      const o = parseOpts(args, 'a');
      const app = o.values.a;
      let notes = [];
      if (!o.rest.length && app) return { note: 'Your Mac would open the app "' + app + '".' };
      if (!o.rest.length) return { err: 'Usage: open [-e] [-t] [-f] [-W] [-R] [-n] [-g] [-h] [-s <partial SDK name>][-b <bundle identifier>] [-a <application>] [-u URL] [filenames] [--args arguments]\n', code: 1 };
      for (const t of o.rest) {
        if (/^https?:\/\//.test(t)) { notes.push('Your Mac would open ' + t + ' in your default browser.'); continue; }
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) return { err: 'The file ' + abs + ' does not exist.\n', code: 1 };
        if (o.flags.has('R')) notes.push('Finder would open with ' + baseName(abs) + ' selected.');
        else if (app) notes.push('Your Mac would open ' + this.displayPath(abs) + ' with ' + app + '.');
        else if (n.type === 'dir' && !/\.app$/.test(abs)) notes.push('A Finder window would open showing ' + this.displayPath(abs) + '.');
        else if (/\.app$/.test(abs)) notes.push('Your Mac would launch ' + baseName(abs).replace(/\.app$/, '') + '.');
        else {
          const ext = (abs.match(/\.([^.\/]+)$/) || [])[1] || '';
          const appFor = { pdf: 'Preview', png: 'Preview', jpg: 'Preview', heic: 'Preview', txt: 'TextEdit', md: 'TextEdit', csv: 'Numbers', mov: 'QuickTime Player', pkg: 'Installer', html: 'Safari', log: 'Console' }[ext.toLowerCase()] || 'its default app';
          notes.push('Your Mac would open ' + baseName(abs) + ' in ' + appFor + '.');
        }
      }
      this._effects.push({ type: 'open', target: o.rest.join(' ') });
      return { note: notes.join('\n') };
    },

    pbcopy(args, stdin) { this.clipboard = stdin; return { note: 'Copied to the clipboard. On your Mac you could now Cmd-V it anywhere.' }; },
    pbpaste() { return { out: this.clipboard }; },
    say(args) { const text = args.filter((a) => !a.startsWith('-')).join(' '); this._effects.push({ type: 'say', text }); return { note: 'Your Mac says: "' + text + '"' }; },

    mdfind(args) {
      const o = parseOpts(args, 'o');
      let nameOnly = false, q;
      const rest = args.slice();
      if (rest[0] === '-name') { nameOnly = true; rest.shift(); }
      q = rest.filter((a) => !a.startsWith('-')).join(' ');
      if (!q) return { err: 'mdfind: no query specified.\n', code: 1 };
      const ql = q.toLowerCase();
      let out = '';
      const walk = (node, p) => {
        Object.keys(node.children).sort().forEach((name) => {
          const c = node.children[name];
          if (name.startsWith('.') || name === 'Library') return;
          const cp = p + '/' + name;
          if (name.toLowerCase().indexOf(ql) >= 0 || (!nameOnly && c.type === 'file' && c.content.toLowerCase().indexOf(ql) >= 0)) out += cp + '\n';
          if (c.type === 'dir') walk(c, cp);
        });
      };
      walk(this.node(HOME), HOME);
      void o;
      return { out, note: 'mdfind uses Spotlight, so on your Mac it answers in a blink, even across your whole disk.' };
    },

    du(args, stdin, io) {
      const o = parseOpts(args, 'd');
      const targets = o.rest.length ? o.rest : ['.'];
      const total = (n) => (n.type === 'dir' ? Object.values(n.children).reduce((a, c) => a + total(c), 4096) : Math.max(4096, Math.ceil(sizeOf(n) / 4096) * 4096));
      const fmt = (b) => (o.flags.has('h') ? human(b) : String(Math.ceil(b / 512)));
      let out = '', err = '';
      targets.forEach((t) => {
        const n = this.node(this.abs(t));
        if (!n) { err += 'du: ' + t + ': No such file or directory\n'; return; }
        if (o.flags.has('s') || n.type === 'file') { out += fmt(total(n)) + '\t' + t + '\n'; return; }
        const depth = o.values.d != null ? parseInt(o.values.d, 10) : Infinity;
        const walk = (node, p, d) => {
          if (node.type !== 'dir') return;
          Object.keys(node.children).sort().forEach((c) => { if (node.children[c].type === 'dir' && d < depth) walk(node.children[c], p + '/' + c, d + 1); });
          if (d <= depth) out += fmt(total(node)) + '\t' + p + '\n';
        };
        walk(n, t.replace(/\/$/, ''), 0);
      });
      return { out, err, code: err ? 1 : 0 };
    },
    df() {
      return { out: 'Filesystem        Size    Used   Avail Capacity  Mounted on\n/dev/disk3s1s1   460Gi    11Gi   201Gi     6%    /\n/dev/disk3s5     460Gi   242Gi   201Gi    55%    /System/Volumes/Data\n' };
    },

    chmod(args, stdin, io) {
      const o = { rest: args.filter((a) => a !== '-R') };
      if (o.rest.length < 2) return { err: 'usage:\tchmod [-fhv] [-R [-H | -L | -P]] [-a | +a | =a  [i][# [ n]]] mode|entry file ...\n', code: 1 };
      const mode = o.rest[0];
      let err = '';
      o.rest.slice(1).forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) { err += 'chmod: ' + t + ': No such file or directory\n'; return; }
        if (n.owner !== USER && !io.root) { err += 'chmod: Unable to change file mode on ' + abs + ': Operation not permitted\n'; return; }
        if (/^[0-7]{3,4}$/.test(mode)) { n.mode = parseInt(mode, 8) & 0o777; return; }
        const m = mode.match(/^([ugoa]*)([+\-=])([rwx]*)$/);
        if (!m) { err += 'chmod: Invalid file mode: ' + mode + '\n'; return; }
        const who = m[1] || 'a';
        let bits = 0;
        const perm = { r: 4, w: 2, x: 1 };
        for (const ch of m[3]) {
          const b = perm[ch];
          if (who.indexOf('u') >= 0 || who.indexOf('a') >= 0) bits |= b << 6;
          if (who.indexOf('g') >= 0 || who.indexOf('a') >= 0) bits |= b << 3;
          if (who.indexOf('o') >= 0 || who.indexOf('a') >= 0) bits |= b;
        }
        if (!m[1] && m[2] === '+' && m[3].indexOf('w') >= 0) bits &= ~0o022; // umask-like: +w only for owner
        if (m[2] === '+') n.mode |= bits; else if (m[2] === '-') n.mode &= ~bits; else n.mode = bits;
      });
      return { err, code: err ? 1 : 0 };
    },

    sudo(args, stdin, io) {
      if (!args.length) return { err: 'usage: sudo -h | -K | -k | -V\nusage: sudo -v [-ABkNnS] [-g group] [-h host] [-p prompt] [-u user]\nusage: sudo [-ABbEHkNnPS] [-C num] [-D directory] [-g group] [-h host] [-p prompt] [-R directory] [-T timeout] [-u user] [VAR=value] [-i | -s] [command [arg ...]]\n', code: 1 };
      let pre = null;
      if (!this.sudoNoted) {
        this.sudoNoted = true;
        this.out('out', 'Password:\n');
        pre = 'On your Mac, sudo asks for your login password right here. Nothing appears as you type, not even dots. That is normal. Type it and press Enter. After that it won\'t ask again for about 5 minutes.';
        this.note(pre);
      }
      if (args[0] === 'rm' && args.some((a) => /^-[a-zA-Z]*r/.test(a)) && args.some((a) => a === '/' || a === '/*' || a === '~' || a === HOME)) {
        return { note: 'Stopped. "sudo rm -r" on / or your home folder would erase everything. This practice terminal refuses, and so should you.', code: 1 };
      }
      if (args[0] === 'brew') return { err: 'Error: Running Homebrew as root is extremely dangerous and no longer supported.\nAs Homebrew does not drop privileges on installation you would be giving all\nbuild scripts full access to your system.\n', code: 1, note: 'Never use sudo with brew. Homebrew is designed to run as you.' };
      const exp = args.slice();
      return this.execCommand({ words: exp.map((a) => ({ t: 'word', pat: a.replace(/([\\*?\[\]{},])/g, '\\$1'), raw: a, quoted: true })), redirs: [] }, stdin, { tty: io.tty, root: true, noAlias: true });
    },

    export(args) {
      if (!args.length) return COMMANDS.env.call(this, []);
      args.forEach((a) => {
        const eq = a.indexOf('=');
        if (eq > 0) this.env[a.slice(0, eq)] = a.slice(eq + 1);
        else if (this.env[a] == null) this.env[a] = '';
      });
      return {};
    },
    unset(args) { args.forEach((a) => { delete this.env[a]; }); return {}; },
    env() { return { out: Object.keys(this.env).sort().map((k) => k + '=' + this.env[k]).join('\n') + '\n' }; },
    printenv(args) {
      if (args[0]) return this.env[args[0]] != null ? { out: this.env[args[0]] + '\n' } : { code: 1 };
      return COMMANDS.env.call(this, []);
    },

    alias(args) {
      if (!args.length) return { out: Object.keys(this.aliases).sort().map((k) => k + '=' + quoteAlias(this.aliases[k])).join('\n') + (Object.keys(this.aliases).length ? '\n' : '') };
      let out = '', code = 0;
      args.forEach((a) => {
        const eq = a.indexOf('=');
        if (eq > 0) this.aliases[a.slice(0, eq)] = a.slice(eq + 1);
        else if (this.aliases[a] != null) out += a + '=' + quoteAlias(this.aliases[a]) + '\n';
        else code = 1;
      });
      return { out, code };
    },
    unalias(args) {
      let err = '';
      args.forEach((a) => { if (this.aliases[a] == null) err += 'unalias: no such hash table element: ' + a + '\n'; else delete this.aliases[a]; });
      return { err, code: err ? 1 : 0 };
    },
    source(args) {
      if (!args[0]) return { err: 'source: not enough arguments\n', code: 1 };
      const abs = this.abs(args[0]);
      const n = this.node(abs);
      if (!n) return { err: 'source: no such file or directory: ' + args[0] + '\n', code: 1 };
      this.sourceFile(abs);
      return { code: this.lastExit };
    },
    exit() { this._effects.push({ type: 'exit' }); return { note: 'On your Mac, exit ends this shell session (and may close the tab). Here, nothing happens.' }; },

    zsh(args, stdin, io) { return runShellFile.call(this, 'zsh', args, io); },
    bash(args, stdin, io) { return runShellFile.call(this, 'bash', args, io); },
    sh(args, stdin, io) { return runShellFile.call(this, 'sh', args, io); },

    ping(args) {
      const host = args.filter((a) => !a.startsWith('-'))[0];
      if (!host) return { err: 'usage: ping [-AaDdfnoQqRrv] [-c count] [-G sweepmaxsize] host\n', code: 64 };
      let seq = 0;
      this._process = {
        start: 'PING ' + host + ' (93.184.215.14): 56 data bytes\n',
        line: () => '64 bytes from 93.184.215.14: icmp_seq=' + seq++ + ' ttl=56 time=' + (18 + (seq * 7) % 9) + '.' + ((seq * 37) % 10) + ' ms\n',
        stop: () => '^C\n--- ' + host + ' ping statistics ---\n' + seq + ' packets transmitted, ' + seq + ' packets received, 0.0% packet loss\n',
        interval: 1000
      };
      return { note: 'This keeps going until you stop it with Ctrl-C.' };
    },
    caffeinate() {
      this._process = { start: '', line: () => '', stop: () => '^C\n', interval: 5000 };
      return { note: 'Your Mac now stays awake. It keeps going until you press Ctrl-C.' };
    },

    brew(args) {
      const sub = args[0];
      const pkgs = args.slice(1).filter((a) => !a.startsWith('-'));
      const cellar = this.node('/opt/homebrew/Cellar');
      const installed = Object.keys(cellar.children).sort();
      if (!sub || sub === 'help' || sub === '--help') {
        return { out: 'Example usage:\n  brew search TEXT|/REGEX/\n  brew info [FORMULA|CASK...]\n  brew install FORMULA|CASK...\n  brew update\n  brew upgrade [FORMULA|CASK...]\n  brew uninstall FORMULA|CASK...\n  brew list [FORMULA|CASK...]\n\nTroubleshooting:\n  brew doctor\n' };
      }
      if (sub === '--version') return { out: 'Homebrew 4.4.15\n' };
      if (sub === 'install') {
        if (!pkgs.length) return { err: 'Error: Invalid usage: This command requires at least 1 formula or cask argument.\n', code: 1 };
        let out = '', err = '';
        pkgs.forEach((p) => {
          const info = BREW_PKGS[p];
          if (!info) {
            err += 'Warning: No available formula with the name "' + p + '".\n==> Searching for similarly named formulae and casks...\nError: No formulae or casks found for ' + p + '.\n';
            return;
          }
          if (cellar.children[p]) { out += 'Warning: ' + p + ' ' + info.v + ' is already installed and up-to-date.\nTo reinstall ' + info.v + ', run:\n  brew reinstall ' + p + '\n'; return; }
          out += '==> Downloading https://ghcr.io/v2/homebrew/core/' + p + '/manifests/' + info.v + '\n######################################################################## 100.0%\n==> Pouring ' + p + '--' + info.v + '.arm64_sequoia.bottle.tar.gz\n🍺  /opt/homebrew/Cellar/' + p + '/' + info.v + ': ' + (8 + p.length) + ' files, ' + (120 + p.length * 41) + '.3KB\n';
          cellar.children[p] = D({ [info.v]: D({}) });
          const bin = this.node('/opt/homebrew/bin');
          info.bins.forEach((b) => { bin.children[b] = F('(compiled program)\n', { mode: 0o755, size: 90000 }); });
        });
        return { out, err, code: err ? 1 : 0 };
      }
      if (sub === 'uninstall' || sub === 'remove' || sub === 'rm') {
        let out = '', err = '';
        pkgs.forEach((p) => {
          if (!cellar.children[p]) { err += 'Error: No such keg: /opt/homebrew/Cellar/' + p + '\n'; return; }
          delete cellar.children[p];
          (BREW_PKGS[p] ? BREW_PKGS[p].bins : []).forEach((b) => delete this.node('/opt/homebrew/bin').children[b]);
          out += 'Uninstalling /opt/homebrew/Cellar/' + p + '... (' + (8 + p.length) + ' files)\n';
        });
        return { out, err, code: err ? 1 : 0 };
      }
      if (sub === 'list' || sub === 'ls') return { out: installed.length ? (args.indexOf('--versions') >= 0 ? join(installed.map((p) => p + ' ' + BREW_PKGS[p].v)) : (args.length > 1 ? join(installed) : '==> Formulae\n' + join(installed))) : '' };
      if (sub === 'search') {
        const q = (pkgs[0] || '').toLowerCase();
        const res = Object.keys(BREW_PKGS).filter((p) => p.indexOf(q) >= 0 || BREW_PKGS[p].desc.toLowerCase().indexOf(q) >= 0);
        return res.length ? { out: '==> Formulae\n' + join(res) } : { err: 'Error: No formulae or casks found for "' + q + '".\n', code: 1 };
      }
      if (sub === 'info' || sub === 'desc') {
        const p = pkgs[0];
        if (!BREW_PKGS[p]) return { err: 'Error: No available formula with the name "' + p + '".\n', code: 1 };
        return { out: '==> ' + p + ': stable ' + BREW_PKGS[p].v + '\n' + BREW_PKGS[p].desc + '\n' + (cellar.children[p] ? 'Installed\n' : 'Not installed\n') };
      }
      if (sub === 'update') return { out: '==> Updating Homebrew...\nAlready up-to-date.\n' };
      if (sub === 'upgrade') return { out: installed.length ? '==> Upgrading ' + installed.length + ' outdated package' + (installed.length > 1 ? 's' : '') + ':\n' + join(installed.map((p) => p + ' ' + BREW_PKGS[p].v + ' -> ' + BREW_PKGS[p].v)) + '(everything was already current)\n' : '' };
      if (sub === 'doctor') return { out: 'Your system is ready to brew.\n' };
      if (sub === 'cleanup') return { out: '' };
      return { err: 'Error: Unknown command: ' + sub + '\n', code: 1 };
    },

    tree(args) {
      const o = parseOpts(args, 'L');
      const depth = o.values.L ? parseInt(o.values.L, 10) : Infinity;
      const t = o.rest[0] || '.';
      const n = this.node(this.abs(t));
      if (!n) return { out: t + ' [error opening dir]\n\n0 directories, 0 files\n', code: 2 };
      let dirs = 0, files = 0, out = t + '\n';
      const walk = (node, prefix, d) => {
        const names = Object.keys(node.children).filter((x) => o.flags.has('a') || !x.startsWith('.')).sort((a, b) => a.toLowerCase() < b.toLowerCase() ? -1 : 1);
        names.forEach((name, i) => {
          const last = i === names.length - 1;
          const c = node.children[name];
          out += prefix + (last ? '└── ' : '├── ') + name + '\n';
          if (c.type === 'dir') { dirs++; if (d + 1 < depth) walk(c, prefix + (last ? '    ' : '│   '), d + 1); } else files++;
        });
      };
      if (n.type === 'dir') walk(n, '', 0);
      out += '\n' + dirs + ' director' + (dirs === 1 ? 'y' : 'ies') + ', ' + files + ' file' + (files === 1 ? '' : 's') + '\n';
      return { out };
    },
    tldr(args) {
      const name = args[0];
      if (!name) return { err: 'usage: tldr command\n', code: 1 };
      const page = TLDR[name] || (MAN[name] ? name + '\n' + MAN[name].split('\n').slice(1).join('\n') : null);
      if (!page) return { err: 'Page not found for ' + name + ' in this practice terminal.\n', code: 1 };
      return { out: page + '\n' };
    },
    trash(args) {
      let err = '';
      const trashDir = (() => { const h = this.node(HOME); if (!h.children['.Trash']) h.children['.Trash'] = D({}); return h.children['.Trash']; })();
      args.filter((a) => !a.startsWith('-')).forEach((t) => {
        const abs = this.abs(t);
        const n = this.node(abs);
        if (!n) { err += 'trash: ' + t + ': No such file or directory\n'; return; }
        const { dir, name } = this.parentOf(abs);
        delete dir.children[name];
        trashDir.children[name] = n;
      });
      return { err, code: err ? 1 : 0, note: err ? null : 'Moved to the Trash. You can still get it back in Finder.' };
    },

    git(args) {
      const sub = args[0];
      if (!sub || sub === '--help' || sub === 'help') return { out: 'usage: git [--version] [--help] <command> [<args>]\n\nCommon commands: init, status, add, commit, log, diff\n' };
      if (sub === '--version') return { out: 'git version 2.39.5 (Apple Git-154)\n' };
      if (sub === 'init') {
        const n = this.node(this.cwd);
        if (n.children['.git']) return { out: 'Reinitialized existing Git repository in ' + this.cwd + '/.git/\n' };
        this.initRepo(this.cwd, false);
        return { out: 'Initialized empty Git repository in ' + this.cwd + '/.git/\n' };
      }
      const r = this.findRepo();
      if (!r) return { err: 'fatal: not a git repository (or any of the parent directories): .git\n', code: 128, note: 'git only works inside a project folder that has been set up with git. cd into one first, like ~/projects/my-app.' };
      const repo = r.repo;
      const work = treeFiles(r.node, '', {});
      const head = repo.commits.length ? repo.commits[repo.commits.length - 1].snap : {};
      const rel = (p) => { const abs = this.abs(p); return abs === r.path ? '' : abs.slice(r.path.length + 1); };
      if (sub === 'status') {
        const staged = [], unstaged = [], untracked = [];
        const all = new Set(Object.keys(work).concat(Object.keys(repo.index), Object.keys(head)));
        Array.from(all).sort().forEach((p) => {
          const inI = p in repo.index, inH = p in head, inW = p in work;
          if (inI && !inH) staged.push('new file:   ' + p);
          else if (!inI && inH) staged.push('deleted:    ' + p);
          else if (inI && inH && repo.index[p] !== head[p]) staged.push('modified:   ' + p);
          if (inI && !inW) unstaged.push('deleted:    ' + p);
          else if (inI && inW && repo.index[p] !== work[p]) unstaged.push('modified:   ' + p);
          if (!inI && inW) untracked.push(p);
        });
        let out = 'On branch ' + repo.branch + '\n';
        if (!repo.commits.length) out += '\nNo commits yet\n';
        if (staged.length) out += 'Changes to be committed:\n  (use "git restore --staged <file>..." to unstage)\n' + staged.map((s) => '\t' + s).join('\n') + '\n\n';
        if (unstaged.length) out += 'Changes not staged for commit:\n  (use "git add <file>..." to update what will be committed)\n' + unstaged.map((s) => '\t' + s).join('\n') + '\n\n';
        if (untracked.length) out += 'Untracked files:\n  (use "git add <file>..." to include in what will be committed)\n' + untracked.map((s) => '\t' + s).join('\n') + '\n\n';
        if (!staged.length && !unstaged.length && !untracked.length) out += 'nothing to commit, working tree clean\n';
        return { out };
      }
      if (sub === 'add') {
        const targets = args.slice(1).filter((a) => !a.startsWith('-') || a === '.');
        if (!targets.length && args.indexOf('-A') < 0) return { out: 'Nothing specified, nothing added.\n' };
        const prefixes = args.indexOf('-A') >= 0 ? [''] : targets.map(rel);
        const match = (p) => prefixes.some((pre) => pre === '' || p === pre || p.startsWith(pre + '/'));
        let matched = false;
        Object.keys(work).forEach((p) => { if (match(p)) { repo.index[p] = work[p]; matched = true; } });
        Object.keys(repo.index).forEach((p) => { if (match(p) && !(p in work)) { delete repo.index[p]; matched = true; } });
        if (!matched && targets.length) return { err: "fatal: pathspec '" + targets[0] + "' did not match any files\n", code: 128 };
        return {};
      }
      if (sub === 'commit') {
        const mi = args.indexOf('-m');
        const msg = mi >= 0 ? args[mi + 1] : null;
        if (!msg) return { err: 'Aborting commit due to empty commit message.\n', code: 1, note: 'Without -m, git opens a text editor (often vim) for the message. Use: git commit -m "what you changed"' };
        const changed = Object.keys(Object.assign({}, head, repo.index)).filter((p) => repo.index[p] !== head[p]);
        if (!changed.length) return { out: 'On branch ' + repo.branch + '\nnothing to commit, working tree clean\n', code: 1 };
        const hash = this.nextHash();
        repo.commits.push({ hash, msg, snap: Object.assign({}, repo.index) });
        return { out: '[' + repo.branch + ' ' + hash + '] ' + msg + '\n ' + changed.length + ' file' + (changed.length > 1 ? 's' : '') + ' changed\n' };
      }
      if (sub === 'log') {
        if (!repo.commits.length) return { err: "fatal: your current branch '" + repo.branch + "' does not have any commits yet\n", code: 128 };
        const list = repo.commits.slice().reverse();
        if (args.indexOf('--oneline') >= 0) return { out: join(list.map((c, i) => c.hash + (i === 0 ? ' (HEAD -> ' + repo.branch + ')' : '') + ' ' + c.msg)) };
        return { out: list.map((c, i) => 'commit ' + c.hash + 'b2e4' + (i === 0 ? ' (HEAD -> ' + repo.branch + ')' : '') + '\nAuthor: You <you@example.com>\n\n    ' + c.msg + '\n').join('\n') };
      }
      if (sub === 'diff') {
        let out = '';
        Object.keys(repo.index).sort().forEach((p) => {
          if (!(p in work) || work[p] === repo.index[p]) return;
          const oldL = repo.index[p].replace(/\|\d+$/, '').split('\n'), newL = work[p].replace(/\|\d+$/, '').split('\n');
          out += 'diff --git a/' + p + ' b/' + p + '\n--- a/' + p + '\n+++ b/' + p + '\n';
          oldL.filter((l) => l && newL.indexOf(l) < 0).forEach((l) => { out += '-' + l + '\n'; });
          newL.filter((l) => l && oldL.indexOf(l) < 0).forEach((l) => { out += '+' + l + '\n'; });
        });
        return { out };
      }
      return { note: 'git ' + sub + ' isn\'t simulated here. For hands-on git practice, try it on your Mac in a test folder.' };
    },

    claude(args) {
      if (args.indexOf('--help') >= 0 || args.indexOf('-h') >= 0) {
        return { out: 'Usage: claude [options] [command] [prompt]\n\nClaude Code - starts an interactive session by default\n\nOptions:\n  -c, --continue     Continue the most recent conversation\n  -r, --resume       Resume a conversation\n  -p, --print        Print a response and exit\n  -h, --help         Display help\n' };
      }
      if (args.indexOf('--version') >= 0) return { out: '(Claude Code version)\n' };
      const here = this.displayPath(this.cwd);
      return { note: 'Claude Code would start here, working in ' + here + '. It can read and change files in this folder and the folders inside it, so start it from the project you want help with. Type /exit or press Ctrl-C twice to leave it.' + (this.cwd === HOME ? ' Tip: you are in your home folder. Usually you would cd into a project first.' : '') };
    }
  };

  function quoteAlias(v) { return /[\s'"$|&;<>]/.test(v) ? "'" + v.replace(/'/g, "'\\''") + "'" : v; }

  function runShellFile(name, args, io) {
    const file = args.filter((a) => !a.startsWith('-'))[0];
    if (!file) return { note: 'That would start a new ' + name + ' shell inside this one. Type exit to come back. (Not simulated here.)' };
    const abs = this.abs(file);
    const n = this.node(abs);
    if (!n) return { err: name + ': ' + file + ': No such file or directory\n', code: 127 };
    if (n.type === 'dir') return { err: name + ': ' + file + ': is a directory\n', code: 126 };
    return this.runScript(abs, args.slice(1), io);
  }

  function headTail(which, args, stdin) {
    const o = parseOpts(args, 'nc');
    let n = o.values.n != null ? parseInt(String(o.values.n).replace('+', ''), 10) : o.values.num != null ? parseInt(o.values.num, 10) : 10;
    if (isNaN(n)) return { err: which + ': illegal line count -- ' + o.values.n + '\n', code: 1 };
    const pick = (text) => {
      const ls = lines(text);
      return join(which === 'head' ? ls.slice(0, n) : ls.slice(Math.max(0, ls.length - n)));
    };
    if (o.flags.has('f') && which === 'tail') {
      const t = o.rest[0];
      const node = t ? this.node(this.abs(t)) : null;
      if (!node) return { err: 'tail: ' + (t || '') + ': No such file or directory\n', code: 1 };
      const extra = [
        'INFO User login: sam', 'WARN Slow response: /api/cart took 2.8s', 'INFO Cache cleared', 'ERROR Payment failed: card declined', 'INFO User logout: devon'
      ];
      let k = 0;
      const path = this.abs(t);
      this._process = {
        start: pick(node.content),
        line: () => {
          const d = new Date();
          const l = '2026-12-21 ' + z2(d.getHours()) + ':' + z2(d.getMinutes()) + ':' + z2(d.getSeconds()) + ' ' + extra[k++ % extra.length] + '\n';
          const nn = this.node(path); if (nn) nn.content += l;
          return l;
        },
        stop: () => '^C\n',
        interval: 2200
      };
      return { note: 'tail -f keeps watching the file and prints new lines as they arrive. Press Ctrl-C to stop.' };
    }
    if (!o.rest.length) return { out: pick(stdin) };
    let out = '', err = '';
    o.rest.forEach((t, i) => {
      const node = this.node(this.abs(t));
      if (!node) { err += which + ': ' + t + ': No such file or directory\n'; return; }
      if (node.type === 'dir') { err += which + ': error reading ' + t + ': Is a directory\n'; return; }
      if (o.rest.length > 1) out += (i ? '\n' : '') + '==> ' + t + ' <==\n';
      out += pick(node.content);
    });
    return { out, err, code: err ? 1 : 0 };
  }

  function columns(names, width) {
    if (!names.length) return '';
    const maxLen = Math.max.apply(null, names.map((n) => n.length)) + 2;
    const cols = Math.max(1, Math.floor(width / maxLen));
    const rows = Math.ceil(names.length / cols);
    let out = '';
    for (let r = 0; r < rows; r++) {
      let line = '';
      for (let c = 0; c < cols; c++) {
        const idx = c * rows + r;
        if (idx >= names.length) break;
        const isLastInRow = (c + 1) * rows + r >= names.length;
        line += isLastInRow ? names[idx] : pad(names[idx], maxLen);
      }
      out += line.replace(/\s+$/, '') + '\n';
    }
    return out;
  }

  // ---------- completion ----------
  function commandNames(sh) {
    const set = new Set(BUILTINS.filter((b) => b !== '.'));
    Object.keys(sh.aliases).forEach((a) => set.add(a));
    (sh.env.PATH || '').split(':').forEach((d) => {
      const n = sh.node(normPath(d || '/', '/'));
      if (n && n.type === 'dir') Object.keys(n.children).forEach((c) => { if (n.children[c].mode & 0o111) set.add(c); });
    });
    return Array.from(set).sort();
  }
  function commonPrefix(arr) {
    if (!arr.length) return '';
    let p = arr[0];
    arr.forEach((s) => { while (!s.startsWith(p)) p = p.slice(0, -1); });
    return p;
  }
  function complete(sh, buf, cur) {
    const before = buf.slice(0, cur);
    // find start of current word (unescaped space)
    let start = 0;
    for (let i = 0; i < before.length; i++) {
      if (before[i] === '\\') { i++; continue; }
      if (' |;&<>'.indexOf(before[i]) >= 0) start = i + 1;
    }
    let word = before.slice(start);
    const pre = before.slice(0, start).replace(/\s+$/, '');
    const isCmdPos = pre === '' || /(\||;|&&|\|\||sudo)$/.test(pre);
    let quoteOpen = '';
    if (word.startsWith('"') || word.startsWith("'")) { quoteOpen = word[0]; word = word.slice(1); }
    const unesc = word.replace(/\\(.)/g, '$1');
    if (isCmdPos && unesc.indexOf('/') < 0) {
      const cands = commandNames(sh).filter((c) => c.startsWith(unesc));
      return finish(cands.map((c) => ({ name: c, dir: false })), unesc, '', true);
    }
    const slash = unesc.lastIndexOf('/');
    const dirPart = slash >= 0 ? unesc.slice(0, slash + 1) : '';
    const prefix = slash >= 0 ? unesc.slice(slash + 1) : unesc;
    const dirAbs = sh.abs(dirPart === '' ? '.' : dirPart.replace(/^~(?=\/|$)/, HOME));
    const dn = sh.node(dirAbs);
    if (!dn || dn.type !== 'dir') return null;
    const firstWord = pre.split(/\s+/)[0];
    const dirsOnly = firstWord === 'cd' && pre.split(/\s+/).length === 1;
    let cands = Object.keys(dn.children).sort().filter((n) => n.startsWith(prefix) && (prefix.startsWith('.') || !n.startsWith('.')))
      .map((n) => ({ name: n, dir: dn.children[n].type === 'dir' }))
      .filter((c) => !dirsOnly || c.dir);
    return finish(cands, prefix, dirPart, false);

    function finish(cands, prefix, dirPart, isCmd) {
      if (!cands.length) return { buf, cur, list: null, matched: 0 };
      const esc = (s) => (quoteOpen ? s : (isCmd ? s : shellEscape(s)));
      if (cands.length === 1) {
        const c = cands[0];
        const tail = c.dir ? '/' : (quoteOpen ? quoteOpen + ' ' : ' ');
        const repl = (quoteOpen || '') + esc(dirPart) + esc(c.name) + tail;
        const nb = buf.slice(0, start) + repl + buf.slice(cur);
        return { buf: nb, cur: start + repl.length, list: null, matched: 1 };
      }
      const cp = commonPrefix(cands.map((c) => c.name));
      if (cp.length > prefix.length) {
        const repl = (quoteOpen || '') + esc(dirPart) + esc(cp);
        const nb = buf.slice(0, start) + repl + buf.slice(cur);
        return { buf: nb, cur: start + repl.length, list: null, matched: cands.length };
      }
      return { buf, cur, list: cands.map((c) => c.name + (c.dir ? '/' : '')), matched: cands.length };
    }
  }

  // ---------- line editor (keyboard model, no DOM) ----------
  class LineEditor {
    constructor(shell) {
      this.shell = shell;
      this.buf = '';
      this.cur = 0;
      this.kill = '';
      this.histIdx = null;
      this.saved = '';
      this.search = null;
      this.esc = false;
      this.undo = [];
      this.lastTabList = null;
    }
    get history() { return this.shell ? this.shell.history : (this._hist || []); }
    set(buf, cur) { this.buf = buf; this.cur = cur == null ? buf.length : cur; }
    snap() { this.undo.push([this.buf, this.cur]); if (this.undo.length > 100) this.undo.shift(); }
    record(key) { if (this.shell) this.shell.events.push({ type: 'key', key }); if (this.onKey) this.onKey(key); }
    insert(text) {
      if (this.esc) {
        this.esc = false;
        if (text === '.') return this.key('alt-.');
        if (text === 'b') return this.key('alt-b');
        if (text === 'f') return this.key('alt-f');
        if (text === 'd') return this.key('alt-d');
      }
      if (this.search) { this.search.q += text; this.doSearch(false); return null; }
      this.snap();
      this.buf = this.buf.slice(0, this.cur) + text + this.buf.slice(this.cur);
      this.cur += text.length;
      return null;
    }
    doSearch(older) {
      const s = this.search;
      const h = this.history;
      let from = older ? s.idx - 1 : (s.idx != null ? s.idx : h.length - 1);
      if (!older && s.idx == null) from = h.length - 1;
      for (let i = from; i >= 0; i--) {
        if (s.q && h[i].indexOf(s.q) >= 0) { s.idx = i; s.fail = false; return; }
      }
      if (s.q) s.fail = true;
    }
    acceptSearch() {
      const s = this.search;
      this.search = null;
      if (s.idx != null && !s.fail) { this.buf = this.history[s.idx]; this.cur = this.buf.length; }
    }
    wordLeft(pos) { let i = pos; while (i > 0 && /\s/.test(this.buf[i - 1])) i--; while (i > 0 && !/\s/.test(this.buf[i - 1])) i--; return i; }
    wordRight(pos) { let i = pos; while (i < this.buf.length && /\s/.test(this.buf[i])) i++; while (i < this.buf.length && !/\s/.test(this.buf[i])) i++; return i; }
    key(k) {
      this.record(k);
      if (k === 'esc') { this.esc = true; return null; }
      if (this.esc && k !== 'esc') this.esc = false;
      if (this.search) {
        if (k === 'ctrl-r') { this.doSearch(true); return null; }
        if (k === 'backspace') { this.search.q = this.search.q.slice(0, -1); this.search.idx = null; this.search.fail = false; this.doSearch(false); return null; }
        if (k === 'ctrl-g' || k === 'ctrl-c') { this.buf = this.search.savedBuf; this.cur = this.search.savedCur; this.search = null; return k === 'ctrl-c' ? { type: 'cancel', line: this.buf } : null; }
        if (k === 'enter') { this.acceptSearch(); return this.key('enter'); }
        this.acceptSearch();
        if (k === 'tab') return null;
      }
      const h = this.history;
      switch (k) {
        case 'enter': {
          const line = this.buf;
          this.buf = ''; this.cur = 0; this.histIdx = null; this.undo = [];
          return { type: 'submit', line };
        }
        case 'backspace': if (this.cur > 0) { this.snap(); this.buf = this.buf.slice(0, this.cur - 1) + this.buf.slice(this.cur); this.cur--; } return null;
        case 'delete': case 'ctrl-d':
          if (k === 'ctrl-d' && this.buf === '') return { type: 'eof' };
          if (this.cur < this.buf.length) { this.snap(); this.buf = this.buf.slice(0, this.cur) + this.buf.slice(this.cur + 1); }
          return null;
        case 'left': case 'ctrl-b': if (this.cur > 0) this.cur--; return null;
        case 'right': case 'ctrl-f': if (this.cur < this.buf.length) this.cur++; return null;
        case 'home': case 'ctrl-a': this.cur = 0; return null;
        case 'end': case 'ctrl-e': this.cur = this.buf.length; return null;
        case 'alt-b': case 'alt-left': this.cur = this.wordLeft(this.cur); return null;
        case 'alt-f': case 'alt-right': this.cur = this.wordRight(this.cur); return null;
        case 'ctrl-u': this.snap(); this.kill = this.buf; this.buf = ''; this.cur = 0; return null;
        case 'ctrl-k': this.snap(); this.kill = this.buf.slice(this.cur); this.buf = this.buf.slice(0, this.cur); return null;
        case 'ctrl-w': case 'alt-backspace': {
          const s = this.wordLeft(this.cur);
          if (s === this.cur) return null;
          this.snap(); this.kill = this.buf.slice(s, this.cur); this.buf = this.buf.slice(0, s) + this.buf.slice(this.cur); this.cur = s; return null;
        }
        case 'alt-d': {
          const e = this.wordRight(this.cur);
          this.snap(); this.kill = this.buf.slice(this.cur, e); this.buf = this.buf.slice(0, this.cur) + this.buf.slice(e); return null;
        }
        case 'ctrl-y': if (this.kill) { this.snap(); this.buf = this.buf.slice(0, this.cur) + this.kill + this.buf.slice(this.cur); this.cur += this.kill.length; } return null;
        case 'ctrl-_': case 'ctrl-z-undo': { const u = this.undo.pop(); if (u) { this.buf = u[0]; this.cur = u[1]; } return null; }
        case 'ctrl-c': { const line = this.buf; this.buf = ''; this.cur = 0; this.histIdx = null; return { type: 'cancel', line }; }
        case 'ctrl-l': return { type: 'clear' };
        case 'up': case 'ctrl-p':
          if (!h.length) return null;
          if (this.histIdx == null) { this.saved = this.buf; this.histIdx = h.length; }
          if (this.histIdx > 0) { this.histIdx--; this.buf = h[this.histIdx]; this.cur = this.buf.length; }
          return null;
        case 'down': case 'ctrl-n':
          if (this.histIdx == null) return null;
          this.histIdx++;
          if (this.histIdx >= h.length) { this.histIdx = null; this.buf = this.saved; } else this.buf = h[this.histIdx];
          this.cur = this.buf.length;
          return null;
        case 'ctrl-r':
          this.search = { q: '', idx: null, fail: false, savedBuf: this.buf, savedCur: this.cur };
          return null;
        case 'alt-.': {
          const last = h[h.length - 1];
          if (!last) return null;
          const w = this.shell ? this.shell.lastWord(last) : last.trim().split(/\s+/).pop();
          this.snap(); this.buf = this.buf.slice(0, this.cur) + w + this.buf.slice(this.cur); this.cur += w.length; return null;
        }
        case 'tab': {
          if (!this.shell) return null;
          const r = complete(this.shell, this.buf, this.cur);
          if (!r) return null;
          if (r.list) return { type: 'list', items: r.list };
          if (r.buf !== this.buf) { this.snap(); this.buf = r.buf; this.cur = r.cur; }
          return null;
        }
        default: return null;
      }
    }
    view() {
      if (this.search) {
        const s = this.search;
        const match = s.idx != null && !s.fail ? this.history[s.idx] : (s.fail ? '' : '');
        const pos = match ? match.indexOf(s.q) : 0;
        return { mode: 'search', label: (s.fail ? 'failing ' : '') + 'bck-i-search: ' + s.q + '_', before: match ? match.slice(0, pos) : '', at: match ? (match[pos] || ' ') : ' ', after: match ? match.slice(pos + 1) : '' };
      }
      return { mode: 'normal', before: this.buf.slice(0, this.cur), at: this.buf[this.cur] || ' ', after: this.buf.slice(this.cur + 1) };
    }
  }

  const API = { Shell, LineEditor, complete, HOME, USER, HOST, normPath, MAN, BREW_PKGS, human, shellEscape };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof window !== 'undefined') window.TerminalSim = API;
})();
