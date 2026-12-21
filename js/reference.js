/* Terminal Coach reference data: cheat sheet, shortcut drill, and the command explainer. */
(function () {
  'use strict';

  // ---------- cheat sheet ----------
  // [category, keys or command, what it does, lesson id]
  const CHEATS = [
    ['Terminal app', 'Cmd-T', 'New tab', 'why'],
    ['Terminal app', 'Cmd-N', 'New window', 'why'],
    ['Terminal app', 'Cmd-W', 'Close the tab', 'why'],
    ['Terminal app', 'Cmd-K', 'Clear the screen and scrollback', 'edit'],
    ['Terminal app', 'Cmd-+ / Cmd--', 'Bigger / smaller text', 'why'],
    ['Terminal app', 'Cmd-D', 'Split the window into two panes', 'why'],
    ['Terminal app', 'Cmd-Shift-] / Cmd-Shift-[', 'Next / previous tab', 'why'],
    ['Terminal app', 'Cmd-F', 'Find text in the window', 'why'],
    ['Terminal app', 'Cmd-↑ / Cmd-↓', 'Jump to the previous / next command you ran', 'why'],
    ['Terminal app', 'Option-click', 'Move the cursor to where you click', 'edit'],
    ['Terminal app', 'Drag a file into the window', 'Types its full path for you', 'nav'],
    ['Terminal app', 'Cmd-double-click a link', 'Open the link', 'why'],
    ['Terminal app', 'Cmd-Space, type Terminal', 'Open Terminal', 'why'],

    ['Editing the line', 'Ctrl-A', 'Jump to the start of the line', 'edit'],
    ['Editing the line', 'Ctrl-E', 'Jump to the end of the line', 'edit'],
    ['Editing the line', 'Option-← / Option-→', 'Jump one word left / right (or Esc then B / F)', 'edit'],
    ['Editing the line', 'Ctrl-W', 'Delete the word before the cursor', 'edit'],
    ['Editing the line', 'Option-Delete', 'Delete the word before the cursor', 'edit'],
    ['Editing the line', 'Ctrl-U', 'Delete the whole line (zsh)', 'edit'],
    ['Editing the line', 'Ctrl-K', 'Delete from the cursor to the end', 'edit'],
    ['Editing the line', 'Ctrl-Y', 'Paste back what you just deleted', 'edit'],
    ['Editing the line', 'Ctrl-_', 'Undo the last edit', 'edit'],
    ['Editing the line', 'Ctrl-L', 'Clear the screen, keep what you typed', 'edit'],
    ['Editing the line', 'Tab', 'Complete a file, folder or command name', 'tab'],
    ['Editing the line', 'Tab Tab', 'Show all possible completions', 'tab'],

    ['History', '↑ / ↓', 'Previous / next command', 'tab'],
    ['History', 'Ctrl-R', 'Search history. Ctrl-R again = older match, Enter = run, → = edit', 'tab'],
    ['History', '!!', 'The whole last command', 'tab'],
    ['History', 'sudo !!', 'Run the last command again as admin', 'perms'],
    ['History', '!$', 'The last word of the last command', 'tab'],
    ['History', 'Esc then .', 'Insert the last word of the last command', 'tab'],
    ['History', 'history', 'List recent commands (history 1 lists all)', 'tab'],
    ['History', '!42', 'Run command number 42 from history', 'tab'],

    ['Stopping and escaping', 'Ctrl-C', 'Stop the running command / abandon the line', 'edit'],
    ['Stopping and escaping', 'q', 'Quit less, man, and other scrolling viewers', 'read'],
    ['Stopping and escaping', 'Ctrl-D', 'End input; on an empty line, exit the shell', 'edit'],
    ['Stopping and escaping', 'Esc, then :q! Enter', 'Escape from vim without saving', 'safety'],
    ['Stopping and escaping', 'Ctrl-X', 'Exit nano (it asks about saving)', 'zshrc'],
    ['Stopping and escaping', 'dquote> or quote> prompt', 'You left a quote open. Ctrl-C and retype', 'batch'],
    ['Stopping and escaping', 'Ctrl-Z, then fg', 'Pause a program, then bring it back', 'scripts'],

    ['Getting around', 'pwd', 'Where am I?', 'nav'],
    ['Getting around', 'ls', 'What is here?', 'nav'],
    ['Getting around', 'ls -la', 'Everything, including hidden files, with details', 'nav'],
    ['Getting around', 'ls -lh', 'Details with sizes like 4.2K, 1.1M', 'nav'],
    ['Getting around', 'ls -t', 'Newest first', 'nav'],
    ['Getting around', 'cd folder', 'Go into a folder', 'nav'],
    ['Getting around', 'cd ..', 'Up one level', 'nav'],
    ['Getting around', 'cd', 'Go home', 'nav'],
    ['Getting around', 'cd -', 'Back to the previous folder', 'nav'],
    ['Getting around', '~', 'Your home folder (/Users/you)', 'nav'],
    ['Getting around', '.  and  ..', 'This folder, and the one above', 'nav'],

    ['Files', 'mkdir name', 'Make a folder', 'files'],
    ['Files', 'mkdir -p a/b/c', 'Make nested folders', 'files'],
    ['Files', 'touch file', 'Make an empty file', 'files'],
    ['Files', 'cp a b', 'Copy a file', 'files'],
    ['Files', 'cp -r dir copy', 'Copy a folder', 'files'],
    ['Files', 'mv old new', 'Rename', 'files'],
    ['Files', 'mv file dir/', 'Move into a folder', 'files'],
    ['Files', 'rm file', 'Delete permanently (no Trash)', 'files'],
    ['Files', 'rm -i file', 'Delete, asking first', 'files'],
    ['Files', 'rm -r dir', 'Delete a folder and its contents, permanently', 'files'],
    ['Files', '*.pdf', 'Every PDF here (wildcard)', 'batch'],
    ['Files', '**/*.pdf', 'Every PDF here and below (zsh)', 'batch'],
    ['Files', 'file{1..5}.txt', 'file1.txt … file5.txt', 'batch'],
    ['Files', '"name with spaces"', 'Quote names that contain spaces', 'batch'],

    ['Reading', 'cat file', 'Print a file', 'read'],
    ['Reading', 'less file', 'Scroll a long file (q to quit)', 'read'],
    ['Reading', 'head -n 20 file', 'First 20 lines', 'read'],
    ['Reading', 'tail -n 20 file', 'Last 20 lines', 'read'],
    ['Reading', 'tail -f file', 'Watch new lines arrive (Ctrl-C to stop)', 'read'],
    ['Reading', 'wc -l file', 'Count lines', 'read'],

    ['Searching', 'find . -name "*.txt"', 'Find files by name, here and below', 'search'],
    ['Searching', 'find ~ -iname "*report*"', 'Same, ignoring case', 'search'],
    ['Searching', 'find . -size +100M', 'Files bigger than 100 MB', 'search'],
    ['Searching', 'grep word file', 'Lines containing word', 'search'],
    ['Searching', 'grep -i', 'Ignore case', 'search'],
    ['Searching', 'grep -r word .', 'Search every file in this folder and below', 'search'],
    ['Searching', 'grep -rl word .', 'Just the names of files that match', 'search'],
    ['Searching', 'grep -v word', 'Lines that do NOT match', 'search'],
    ['Searching', 'grep -c word file', 'Count matching lines', 'search'],
    ['Searching', 'mdfind query', 'Spotlight search, instant', 'search'],

    ['Combining', 'a | b', 'Send a\'s output into b', 'pipes'],
    ['Combining', 'cmd > file', 'Save output to a file (replaces it)', 'pipes'],
    ['Combining', 'cmd >> file', 'Add output to the end of a file', 'pipes'],
    ['Combining', '2>/dev/null', 'Hide error messages', 'pipes'],
    ['Combining', 'sort | uniq -c | sort -rn', 'Count and rank repeated lines', 'pipes'],
    ['Combining', 'cut -d , -f 2', 'Pick column 2 of comma-separated text', 'pipes'],
    ['Combining', 'a && b', 'Run b only if a worked', 'scripts'],
    ['Combining', 'a || b', 'Run b only if a failed', 'scripts'],
    ['Combining', 'a ; b', 'Run both, no matter what', 'scripts'],
    ['Combining', '$(cmd)', 'Insert a command\'s output', 'scripts'],
    ['Combining', 'echo $?', 'Did the last command work? 0 = yes', 'scripts'],

    ['Mac only', 'open .', 'Open this folder in Finder', 'mac'],
    ['Mac only', 'open file', 'Open with the default app', 'mac'],
    ['Mac only', 'open -a "App Name" file', 'Open with a chosen app', 'mac'],
    ['Mac only', 'open -R file', 'Reveal in Finder', 'mac'],
    ['Mac only', 'cmd | pbcopy', 'Copy output to the clipboard', 'mac'],
    ['Mac only', 'pbpaste', 'Print the clipboard', 'mac'],
    ['Mac only', 'say "text"', 'Speak out loud', 'mac'],
    ['Mac only', 'caffeinate', 'Keep the Mac awake until Ctrl-C', 'mac'],
    ['Mac only', 'du -sh * | sort -h', 'What is using disk space here', 'mac'],

    ['Permissions and admin', 'ls -l', 'Show permissions: rwx for owner, group, everyone', 'perms'],
    ['Permissions and admin', 'chmod +x script.sh', 'Make a script runnable', 'perms'],
    ['Permissions and admin', './script.sh', 'Run a script in this folder', 'perms'],
    ['Permissions and admin', 'sudo cmd', 'Run as admin (asks for your password; nothing shows as you type)', 'perms'],

    ['Environment and config', 'echo $PATH', 'Folders searched for commands', 'env'],
    ['Environment and config', 'which cmd', 'Where a command lives', 'env'],
    ['Environment and config', 'type cmd', 'Program, built-in or alias?', 'env'],
    ['Environment and config', 'export NAME=value', 'Set a variable', 'env'],
    ['Environment and config', 'alias ll=\'ls -la\'', 'Make a shortcut name', 'zshrc'],
    ['Environment and config', '~/.zshrc', 'Runs at every new window: put aliases and PATH here', 'zshrc'],
    ['Environment and config', 'source ~/.zshrc', 'Reload .zshrc now', 'zshrc'],
    ['Environment and config', 'open -e ~/.zshrc', 'Edit .zshrc in TextEdit', 'zshrc'],

    ['Homebrew', 'brew install name', 'Install a tool', 'brew'],
    ['Homebrew', 'brew install --cask name', 'Install an app', 'brew'],
    ['Homebrew', 'brew search word', 'Look for a tool', 'brew'],
    ['Homebrew', 'brew list', 'What is installed', 'brew'],
    ['Homebrew', 'brew update && brew upgrade', 'Update everything', 'brew'],
    ['Homebrew', 'brew uninstall name', 'Remove a tool', 'brew'],
    ['Homebrew', 'brew doctor', 'Check for problems', 'brew'],

    ['git and Claude Code', 'git status', 'What changed', 'projects'],
    ['git and Claude Code', 'git diff', 'The exact changes', 'projects'],
    ['git and Claude Code', 'git add .', 'Stage all changes', 'projects'],
    ['git and Claude Code', 'git commit -m "msg"', 'Save a checkpoint', 'projects'],
    ['git and Claude Code', 'git log --oneline', 'List checkpoints', 'projects'],
    ['git and Claude Code', 'git push / git pull', 'Upload / download changes', 'projects'],
    ['git and Claude Code', 'claude', 'Start Claude Code in this folder', 'projects'],
    ['git and Claude Code', 'claude -c', 'Continue the last conversation here', 'projects'],

    ['Getting help', 'man cmd', 'The manual (q to quit)', 'safety'],
    ['Getting help', 'tldr cmd', 'Short examples (brew install tldr)', 'brew'],
    ['Getting help', 'cmd --help', 'Built-in help for newer tools (brew, git, claude)', 'safety']
  ];

  // ---------- shortcut drill ----------
  const DRILLS = [
    { p: 'Jump to the start of the line', line: 'ls -la ~/Documents', cur: null, expect: ['ctrl-a', 'home'], name: 'Ctrl-A' },
    { p: 'Jump to the end of the line', line: 'grep ERROR app.log', cur: 0, expect: ['ctrl-e', 'end'], name: 'Ctrl-E' },
    { p: 'Delete the word before the cursor', line: 'cat ~/Documents/wrong.txt', cur: null, expect: ['ctrl-w', 'alt-backspace'], name: 'Ctrl-W' },
    { p: 'Wipe the whole line', line: 'cp -r ~/Pictures ~/Desktop/backup', cur: null, expect: ['ctrl-u'], name: 'Ctrl-U' },
    { p: 'Delete everything after the cursor', line: 'echo hello world and more', cur: 10, expect: ['ctrl-k'], name: 'Ctrl-K' },
    { p: 'Paste back the text you just deleted', line: 'echo ', cur: null, kill: 'hello', expect: ['ctrl-y'], name: 'Ctrl-Y' },
    { p: 'Search your command history', line: '', cur: null, expect: ['ctrl-r'], name: 'Ctrl-R' },
    { p: 'Abandon this line without running it', line: 'rm -r old-stuff', cur: null, expect: ['ctrl-c'], name: 'Ctrl-C' },
    { p: 'Clear the screen', line: '', cur: null, expect: ['ctrl-l'], name: 'Ctrl-L' },
    { p: 'Bring back the previous command', line: '', cur: null, expect: ['up', 'ctrl-p'], name: '↑' },
    { p: 'Finish this folder name for you', line: 'cd ~/Docu', cur: null, expect: ['tab'], name: 'Tab' },
    { p: 'Move back one whole word', line: 'mv notes.txt ~/Documents/', cur: null, expect: ['alt-left', 'alt-b'], name: 'Option-← (or Esc, B)' },
    { p: 'Move forward one whole word', line: 'mv notes.txt ~/Documents/', cur: 0, expect: ['alt-right', 'alt-f'], name: 'Option-→ (or Esc, F)' },
    { p: 'Insert the last word of the previous command', line: 'cd ', cur: null, expect: ['alt-.'], name: 'Esc then . (or Option-.)' },
    { p: 'Stop a command that is running', line: 'ping apple.com', running: true, cur: null, expect: ['ctrl-c'], name: 'Ctrl-C' },
    { p: 'Undo your last edit', line: 'echo hello', cur: null, expect: ['ctrl-_'], name: 'Ctrl-_' }
  ];

  // ---------- explainer ----------
  // Short descriptions, plus flag meanings. Single-letter flags can be combined (-rf).
  const C = {
    ls: { d: 'list folder contents', f: { l: 'long form with permissions, size, date', a: 'include hidden files (starting with .)', A: 'hidden files, but not . and ..', h: 'human-readable sizes (K, M, G)', t: 'sort by time, newest first', r: 'reverse the order', S: 'sort by size', R: 'go into every subfolder', '1': 'one name per line', G: 'color' } },
    cd: { d: 'change directory (move to another folder)' },
    pwd: { d: 'print the folder you are in' },
    mkdir: { d: 'make a folder', f: { p: 'make parent folders as needed; no error if it exists', v: 'print each folder made' } },
    touch: { d: 'create an empty file, or update the date on an existing one' },
    cat: { d: 'print file contents', f: { n: 'number the lines' } },
    echo: { d: 'print text', f: { n: 'no newline at the end', e: 'interpret \\n and friends' } },
    printf: { d: 'print formatted text' },
    rm: { d: 'delete files PERMANENTLY (no Trash)', f: { r: 'recursive: folders and everything inside', R: 'recursive: folders and everything inside', f: 'force: never ask, ignore missing files', i: 'ask before each deletion', v: 'print each file deleted', d: 'remove empty folders too' } },
    rmdir: { d: 'remove an empty folder' },
    cp: { d: 'copy', f: { r: 'copy folders and their contents', R: 'copy folders and their contents', i: 'ask before overwriting', n: 'never overwrite', v: 'print each copy', p: 'keep dates and permissions', a: 'archive: keep everything about the files' } },
    mv: { d: 'move or rename', f: { i: 'ask before overwriting', n: 'never overwrite', f: 'overwrite without asking', v: 'print each move' } },
    ln: { d: 'make a link to a file', f: { s: 'symbolic link (a shortcut)', f: 'replace an existing link' } },
    head: { d: 'show the first lines', f: { n: 'number of lines' } },
    tail: { d: 'show the last lines', f: { n: 'number of lines', f: 'follow: keep printing new lines (Ctrl-C to stop)' } },
    less: { d: 'scroll through text (q to quit)' },
    more: { d: 'scroll through text (q to quit)' },
    wc: { d: 'count lines, words, bytes', f: { l: 'lines', w: 'words', c: 'bytes', m: 'characters' } },
    grep: { d: 'find lines matching a pattern', f: { i: 'ignore case', r: 'search folders recursively', R: 'search folders recursively', n: 'show line numbers', v: 'invert: lines that do NOT match', c: 'count matches', l: 'list file names only', w: 'whole words only', E: 'extended regular expressions', F: 'fixed text, not a pattern', o: 'print only the matching part', q: 'quiet: just succeed or fail', A: 'lines after each match', B: 'lines before each match', C: 'lines around each match' } },
    rg: { d: 'ripgrep: fast recursive search' },
    find: { d: 'find files and folders under a path', long: { '-name': 'match this name pattern', '-iname': 'match name, ignoring case', '-type': 'f = files, d = folders', '-size': 'by size, like +100M', '-mtime': 'by days since modified (+30 = older than 30 days)', '-maxdepth': 'how many levels deep to go', '-delete': 'DELETE every match', '-exec': 'run a command on every match', '-print': 'print matches (default)', '-path': 'match the whole path', '-not': 'negate the next test', '-empty': 'empty files or folders' } },
    sort: { d: 'sort lines', f: { r: 'reverse', n: 'numeric', h: 'human sizes (2K, 5M)', u: 'unique', k: 'sort by a column', t: 'column separator', f: 'ignore case' } },
    uniq: { d: 'collapse repeated adjacent lines (sort first)', f: { c: 'count each', d: 'only repeated lines', u: 'only lines that appear once' } },
    cut: { d: 'pick columns', f: { d: 'separator', f: 'which fields (columns)', c: 'which characters' } },
    tr: { d: 'translate or delete characters' },
    sed: { d: 'stream editor: find and replace in text', f: { i: 'edit files IN PLACE (on Mac needs -i \'\')', n: 'print only what you ask for', E: 'extended regular expressions' } },
    awk: { d: 'process text by columns' },
    xargs: { d: 'turn input lines into arguments for another command' },
    tee: { d: 'save output to a file and also show it', f: { a: 'append instead of replace' } },
    diff: { d: 'show differences between files', f: { u: 'unified format', r: 'compare folders' } },
    chmod: { d: 'change permissions', f: { R: 'recursive: everything inside', v: 'verbose' } },
    chown: { d: 'change the owner', f: { R: 'recursive: everything inside' } },
    sudo: { d: 'run the rest of the line as the admin (root). Asks for your password' },
    su: { d: 'switch to another user' },
    open: { d: 'open files, folders, apps or links like a double-click (Mac)', f: { a: 'with this app', R: 'reveal in Finder', e: 'open in TextEdit', t: 'open in the default text editor', n: 'open a new instance' } },
    pbcopy: { d: 'copy input to the clipboard (Mac)' },
    pbpaste: { d: 'print the clipboard (Mac)' },
    say: { d: 'speak text out loud (Mac)' },
    mdfind: { d: 'Spotlight search (Mac)' },
    mdls: { d: 'show Spotlight metadata for a file (Mac)' },
    du: { d: 'disk usage', f: { s: 'summary: one total per argument', h: 'human sizes', d: 'depth', c: 'grand total' } },
    df: { d: 'free disk space', f: { h: 'human sizes' } },
    curl: { d: 'transfer data from or to a URL', f: { f: 'fail quietly on server errors', s: 'silent: no progress bar', S: 'show errors even when silent', L: 'follow redirects', o: 'save to this file', O: 'save with the remote file name', I: 'headers only', X: 'HTTP method', H: 'add a header', d: 'send data' } },
    wget: { d: 'download a file' },
    ssh: { d: 'log in to another computer' },
    scp: { d: 'copy files to or from another computer over ssh', f: { r: 'folders' } },
    tar: { d: 'bundle or unbundle archives', f: { x: 'extract', c: 'create', z: 'gzip (.gz)', j: 'bzip2', v: 'verbose', f: 'archive file name follows', t: 'list contents', C: 'change to folder first' } },
    zip: { d: 'make a .zip', f: { r: 'include folders' } },
    unzip: { d: 'extract a .zip', f: { d: 'into this folder', l: 'list contents' } },
    kill: { d: 'send a signal to a process (by number)', f: { '9': 'force kill immediately' } },
    killall: { d: 'stop processes by name' },
    ps: { d: 'list running processes' },
    top: { d: 'live view of running processes (q to quit)' },
    htop: { d: 'nicer live process viewer (q to quit)' },
    which: { d: 'show where a command lives', f: { a: 'all matches' } },
    type: { d: 'say if a name is a program, built-in or alias' },
    export: { d: 'set an environment variable' },
    source: { d: 'run a file\'s commands in the current shell' },
    alias: { d: 'make a shortcut name for a command' },
    unalias: { d: 'remove an alias' },
    history: { d: 'list past commands' },
    man: { d: 'read the manual (q to quit)' },
    tldr: { d: 'short example-based help' },
    nano: { d: 'simple text editor in the Terminal (Ctrl-X exits)' },
    vim: { d: 'powerful text editor (Esc, :q! Enter to quit)' },
    vi: { d: 'vim (Esc, :q! Enter to quit)' },
    code: { d: 'open in Visual Studio Code' },
    date: { d: 'print the date and time' },
    sleep: { d: 'wait a number of seconds' },
    exit: { d: 'close this shell session' },
    clear: { d: 'clear the screen' },
    caffeinate: { d: 'keep the Mac awake (Mac)', f: { d: 'keep the display awake', i: 'prevent idle sleep', t: 'for this many seconds' } },
    defaults: { d: 'read or change hidden macOS app settings (Mac)' },
    launchctl: { d: 'manage background services (Mac)' },
    diskutil: { d: 'manage disks (Mac)' },
    softwareupdate: { d: 'macOS updates from the Terminal' },
    xcode_select: { d: 'developer tools setup' },
    'xcode-select': { d: 'set up Apple\'s developer tools', long: { '--install': 'install the Command Line Tools (git, make, etc.)' } },
    dd: { d: 'copy raw data byte by byte; used to write disks. Easy to destroy a disk with a typo' },
    mkfs: { d: 'format a disk (erases it)' },
    python3: { d: 'run Python', f: { m: 'run a module, like -m pip or -m venv', c: 'run this code' } },
    pip3: { d: 'install Python packages' },
    pip: { d: 'install Python packages' },
    node: { d: 'run JavaScript with Node' },
    npm: { d: 'Node package manager', sub: { install: 'install dependencies (or a package)', i: 'install dependencies (or a package)', ci: 'clean install exactly from the lockfile', run: 'run a script from package.json', start: 'run the start script', test: 'run the tests', init: 'create package.json', uninstall: 'remove a package', update: 'update packages' }, f: { g: 'global: for your whole Mac', D: 'as a development dependency' } },
    npx: { d: 'run a Node package without installing it permanently' },
    git: { d: 'version control', sub: { status: 'what changed', add: 'stage changes for the next commit', commit: 'save a checkpoint', push: 'upload commits', pull: 'download and merge commits', fetch: 'download commits without merging', clone: 'copy a repository', checkout: 'switch branches or restore files', switch: 'switch branches', branch: 'list or create branches', merge: 'combine branches', rebase: 'replay commits on top of another branch', reset: 'move the branch pointer (with --hard: THROWS AWAY uncommitted work)', restore: 'undo changes to files', log: 'list commits', diff: 'show changes', stash: 'set changes aside for later', init: 'start a new repository', remote: 'manage remote repositories', clean: 'delete untracked files', tag: 'mark a commit' }, f: { m: 'message follows', a: 'all tracked files / all branches', b: 'create a new branch', f: 'force', d: 'delete', p: 'interactive patch mode', u: 'set upstream' }, long: { '--hard': 'discard all uncommitted changes', '--force': 'overwrite the remote history', '--oneline': 'one line per commit', '--amend': 'change the last commit', '--global': 'for every repository on this Mac', '--soft': 'keep changes staged', '--force-with-lease': 'force, but only if nobody else pushed' } },
    brew: { d: 'Homebrew package manager', sub: { install: 'install a tool', uninstall: 'remove a tool', remove: 'remove a tool', upgrade: 'update installed tools', update: 'update Homebrew\'s list of tools', list: 'show installed tools', search: 'look for a tool', info: 'describe a tool', doctor: 'check for problems', cleanup: 'remove old versions', tap: 'add a third-party source', services: 'start/stop background services', outdated: 'list tools with updates' }, long: { '--cask': 'an app with a window' } },
    claude: { d: 'Claude Code', f: { c: 'continue the last conversation', r: 'resume a conversation', p: 'print one answer and exit' }, long: { '--continue': 'continue the last conversation', '--resume': 'pick a conversation to resume', '--dangerously-skip-permissions': 'let it act WITHOUT asking you first' } },
    bash: { d: 'run the bash shell (or a script with it)', f: { c: 'run this text as a command' } },
    sh: { d: 'run a shell script', f: { c: 'run this text as a command' } },
    zsh: { d: 'run the zsh shell (or a script with it)' },
    eval: { d: 'run text as a command' },
    base64: { d: 'encode or decode base64', f: { d: 'decode' } },
    env: { d: 'list variables, or run a command with extra variables' },
    true: { d: 'do nothing, successfully' },
    false: { d: 'do nothing, and fail' },
    test: { d: 'check a condition' },
    shasum: { d: 'compute a checksum', f: { a: 'algorithm, like 256' } },
    ping: { d: 'check if a host answers (Ctrl-C to stop)', f: { c: 'stop after this many' } },
    lsof: { d: 'list open files and ports', f: { i: 'network connections, like -i :3000' } },
    uname: { d: 'system info', f: { a: 'everything' } },
    whoami: { d: 'your user name' },
    tree: { d: 'draw folders as a tree', f: { L: 'how many levels', a: 'include hidden files' } },
    trash: { d: 'move files to the Trash (brew install trash)' },
    'sw_vers': { d: 'macOS version' }
  };

  const OPS = {
    '|': 'pipe: send the output on the left into the command on the right',
    '||': 'or: run the next part only if the previous part failed',
    '&&': 'and: run the next part only if the previous part worked',
    ';': 'then: run the next part no matter what',
    '&': 'run in the background',
    '>': 'save output to a file, REPLACING its contents',
    '>>': 'add output to the end of a file',
    '<': 'read input from a file',
    '2>': 'send error messages to a file',
    '2>>': 'add error messages to a file',
    '2>&1': 'send errors to the same place as normal output',
    '&>': 'send output and errors to a file'
  };

  function describeArg(w, cmd) {
    if (/^https?:\/\//.test(w)) return 'a web address';
    if (/^HEAD(~\d+|\^+)?$/.test(w)) return w === 'HEAD' ? 'your latest commit' : 'a commit before your latest (' + w + ')';
    if (/^origin(\/|$)/.test(w)) return 'the copy of the repository on the server (usually GitHub)';
    if (w === '~' || w === '~/') return 'your ENTIRE home folder';
    if (w === '/' || w === '/*') return 'the ENTIRE disk';
    if (w === '.') return 'this folder';
    if (w === '..') return 'the folder above';
    if (w === '/dev/null') return 'nowhere (output is thrown away)';
    if (/^\$\(/.test(w)) return 'the output of another command';
    if (/^\$/.test(w)) return 'the value of the variable ' + w.replace(/^\$\{?/, '').replace(/\}.*$/, '');
    if (/[*?]/.test(w) && !/^['"]/.test(w)) return 'a wildcard pattern: matches many names';
    if (/^['"]/.test(w)) return 'quoted text';
    if (/^~\//.test(w)) return 'a path inside your home folder';
    if (/^\//.test(w)) return 'an absolute path';
    if (/^\.\//.test(w)) return 'something in this folder';
    if (/^[A-Za-z_][A-Za-z0-9_]*=/.test(w)) return 'sets ' + w.split('=')[0];
    if (/^\d+$/.test(w)) return cmd === 'chmod' ? 'permission numbers (owner, group, everyone)' : 'a number';
    if (/^[ugoa]*[+\-=][rwx]+$/.test(w) && cmd === 'chmod') return 'permission change: ' + w;
    return null;
  }

  function splitCommand(text) {
    // returns [{type:'cmd', words:[...]}, {type:'op', v}]
    const Sim = (typeof window !== 'undefined' && window.TerminalSim) || require('./shell.js');
    const sh = new Sim.Shell();
    let toks;
    try { toks = sh.tokenize(text, true); } catch (e) { return { error: 'There is an unclosed quote in this command.' }; }
    const parts = [];
    let cur = null;
    toks.forEach((t) => {
      if (t.t === 'word') { if (!cur) { cur = { type: 'cmd', words: [] }; parts.push(cur); } cur.words.push(t.raw); }
      else {
        if (['>', '>>', '<', '2>', '2>>', '&>', '2>&1'].indexOf(t.v) >= 0) { if (!cur) { cur = { type: 'cmd', words: [] }; parts.push(cur); } cur.words.push(t.v); }
        else { parts.push({ type: 'op', v: t.v }); cur = null; }
      }
    });
    return { parts };
  }

  function explainCmd(words) {
    const rows = [];
    let i = 0;
    while (i < words.length && /^[A-Za-z_][A-Za-z0-9_]*=/.test(words[i])) { rows.push({ w: words[i], d: 'set the variable ' + words[i].split('=')[0] + ' for this command' }); i++; }
    if (words[i] === 'sudo') { rows.push({ w: 'sudo', d: C.sudo.d, warn: true }); i++; while (words[i] && words[i].startsWith('-')) { rows.push({ w: words[i], d: 'an option for sudo' }); i++; } }
    const name = words[i];
    if (!name) return rows;
    const doc = C[name] || C[name.replace(/^.*\//, '')];
    rows.push({ w: name, d: doc ? doc.d : 'a command this page doesn\'t know. Try: man ' + name + ' or ' + name + ' --help', cmd: true, unknown: !doc });
    i++;
    let sub = null;
    if (doc && doc.sub && words[i] && doc.sub[words[i]]) { sub = words[i]; rows.push({ w: sub, d: doc.sub[sub], cmd: true }); i++; }
    for (; i < words.length; i++) {
      const w = words[i];
      if (OPS[w]) { const target = words[i + 1]; rows.push({ w: w + (w !== '2>&1' && target ? ' ' + target : ''), d: OPS[w] + (target && w !== '2>&1' ? (target === '/dev/null' ? ' (here: nowhere, so it is discarded)' : ': ' + target) : ''), warn: w === '>' }); if (w !== '2>&1') i++; continue; }
      if (/^--/.test(w)) {
        const key = w.split('=')[0];
        const d = doc && doc.long && doc.long[key];
        rows.push({ w, d: d || 'a long option. Check: man ' + name, warn: /force|hard|delete|dangerously/.test(w) });
        continue;
      }
      if (/^-[A-Za-z]/.test(w) && name === 'find') {
        const d = doc.long[w];
        rows.push({ w, d: d || 'a find test or action', warn: w === '-delete' || w === '-exec' });
        // find tests take a value
        if (['-name', '-iname', '-type', '-size', '-mtime', '-maxdepth', '-path'].indexOf(w) >= 0 && words[i + 1]) { rows.push({ w: words[i + 1], d: 'the value for ' + w, sub: true }); i++; }
        if (w === '-exec') { const end = words.indexOf(';', i) >= 0 ? words.indexOf(';', i) : words.indexOf('\\;', i); const upto = end > 0 ? end : words.length; rows.push({ w: words.slice(i + 1, upto + 1).join(' '), d: 'the command to run on each match ({} is the file)', sub: true }); i = upto; }
        continue;
      }
      if (/^-[A-Za-z0-9]+$/.test(w)) {
        const letters = w.slice(1).split('');
        const fl = (doc && doc.f) || {};
        const known = letters.map((l) => fl[l] ? '-' + l + ': ' + fl[l] : '-' + l + ': ?');
        const anyKnown = letters.some((l) => fl[l]);
        rows.push({ w, d: anyKnown ? known.join('; ') : 'option' + (letters.length > 1 ? 's' : '') + ' for ' + name + '. Check: man ' + name, warn: (name === 'rm' && /[rRf]/.test(w.slice(1))) || (name === 'git' && w === '-f') });
        // options that take a value
        const takes = { head: 'n', tail: 'n', cut: 'df', sort: 'kt', grep: 'ABCe', curl: 'oXHd', open: 'a', tar: 'fC', git: 'mb', tree: 'L', du: 'd' }[name] || '';
        const lastL = letters[letters.length - 1];
        if (takes.indexOf(lastL) >= 0 && words[i + 1] && !words[i + 1].startsWith('-')) { rows.push({ w: words[i + 1], d: 'the value for -' + lastL, sub: true }); i++; }
        continue;
      }
      rows.push({ w, d: describeArg(w, name) || (i === words.length - 1 || !doc ? 'an argument: what the command acts on' : 'an argument'), arg: true, warn: /ENTIRE/.test(describeArg(w, name) || '') });
    }
    return rows;
  }

  const RULES = [
    { re: /(^|[\s;&|])rm\s+(-\w*\s+)*-\w*[rR]\w*f|(^|[\s;&|])rm\s+(-\w*\s+)*-\w*f\w*[rR]/, level: 'high', msg: 'rm -rf deletes everything under the path, permanently, without asking. Read the path character by character.' },
    { re: /(^|[\s;&|])rm\s.*(\s~\s|\s~$|\s~\/\s|\s~\/$|\s\/\s|\s\/$|\s\/\*|\s\$HOME(\s|$))/, level: 'high', msg: 'This rm targets your whole home folder or the whole disk. Check for a stray space in the path.' },
    { re: /(^|[\s;&|])rm\s(?!.*-[a-z]*i).*\*/, level: 'medium', msg: 'rm with a wildcard deletes every match. Run ls with the same pattern first to preview.' },
    { re: /(curl|wget)\b[^|]*\|\s*(sudo\s+)?(ba|z)?sh\b/, level: 'medium', msg: 'This downloads a script and runs it immediately. Fine for sources you trust (like brew.sh). Otherwise, download it with -o first and read it.' },
    { re: /(^|[\s;&|])sudo\b/, level: 'medium', msg: 'sudo runs as admin, so nothing is off-limits. Make sure you know why this needs it.' },
    { re: /chmod\s+(-R\s+)?0?777/, level: 'medium', msg: 'chmod 777 lets every user and program change these files. Usually chmod +x or 755/644 is what you want.' },
    { re: /chmod\s+-R|chown\s+-R/, level: 'medium', msg: '-R changes everything inside the folder too. Double-check the path.' },
    { re: /-delete\b|-exec\s+rm|xargs\s+(-\S+\s+)*rm/, level: 'high', msg: 'This deletes every file that matches. Run it once without the delete part to see the list.' },
    { re: /(^|[^>2&])>\s*~?\/?\.?(zshrc|bashrc|bash_profile|zprofile|profile)\b/, level: 'high', msg: 'A single > REPLACES this config file. To add a line, use >> instead.' },
    { re: /(^|[^>2&])>\s*\/etc\//, level: 'high', msg: 'This overwrites a system file.' },
    { re: /git\s+reset\s+--hard/, level: 'high', msg: 'git reset --hard throws away uncommitted changes for good.' },
    { re: /git\s+push\s+.*(--force\b|-f\b)/, level: 'high', msg: 'Force-pushing rewrites history on the server and can erase other people\'s work.' },
    { re: /git\s+clean\s+-\w*f/, level: 'high', msg: 'git clean -f deletes untracked files (files git doesn\'t know about) permanently.' },
    { re: /git\s+checkout\s+(--\s+)?\.(\s|$)|git\s+restore\s+\./, level: 'medium', msg: 'This throws away your uncommitted changes to files.' },
    { re: /(^|[\s;&|])dd\s+.*of=/, level: 'high', msg: 'dd writes raw data. A wrong of= can wipe a disk.' },
    { re: /diskutil\s+(erase|partition|zero)|mkfs/, level: 'high', msg: 'This erases a disk.' },
    { re: /:\(\)\s*\{.*\};\s*:/, level: 'high', msg: 'This is a "fork bomb". It freezes the computer. Don\'t run it.' },
    { re: /base64\s+(-d|--decode).*\|\s*(ba|z)?sh|eval\s+"?\$\(/, level: 'high', msg: 'This runs hidden (encoded) code. A common trick in malicious instructions.' },
    { re: /mv\s+.*\s\/dev\/null/, level: 'high', msg: 'Moving to /dev/null destroys the file.' },
    { re: /defaults\s+write/, level: 'low', msg: 'Changes a hidden macOS setting. Usually harmless. Note the matching "defaults delete" to undo it.' },
    { re: /killall\s/, level: 'low', msg: 'Quits every running program with that name. Unsaved work in it may be lost.' },
    { re: /--dangerously-skip-permissions/, level: 'high', msg: 'Lets Claude Code act without asking you first. Only use in a throwaway environment.' },
    { re: /(^|[\s;&|])(sudo\s+)?(launchctl|csrutil|spctl|nvram)\b/, level: 'medium', msg: 'Changes how macOS runs or protects itself. Make sure you know the source.' },
    { re: /npm\s+(install|i)\s+(-g|--global)|sudo\s+npm/, level: 'low', msg: 'Installs for your whole Mac. Avoid sudo with npm.' },
    { re: /\|\s*sh\b|\|\s*bash\b|\|\s*zsh\b/, level: 'medium', msg: 'Output is being run as commands. Make sure you know what produces it.' }
  ];

  function explain(text) {
    text = text.trim().replace(/^\$\s+/, '').replace(/^%\s+/, '');
    if (!text) return null;
    const sp = splitCommand(text);
    if (sp.error) return { error: sp.error };
    const blocks = sp.parts.map((p) => (p.type === 'op' ? { op: p.v, d: OPS[p.v] || p.v } : { rows: explainCmd(p.words), text: p.words.join(' ') }));
    const warnings = [];
    const seen = {};
    RULES.forEach((r) => { if (r.re.test(text) && !seen[r.msg]) { seen[r.msg] = 1; warnings.push({ level: r.level, msg: r.msg }); } });
    // don't double-warn about generic pipes into sh when curl rule matched
    const filtered = warnings.filter((w) => !(w.msg.startsWith('Output is being run') && warnings.some((x) => x.msg.startsWith('This downloads'))));
    const order = { high: 0, medium: 1, low: 2 };
    filtered.sort((a, b) => order[a.level] - order[b.level]);
    return { blocks, warnings: filtered };
  }

  const API = { CHEATS, DRILLS, explain, COMMAND_DOCS: C };
  if (typeof module !== 'undefined' && module.exports) module.exports = API;
  if (typeof window !== 'undefined') window.TerminalRef = API;
})();
