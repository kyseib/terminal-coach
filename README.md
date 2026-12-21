# Terminal Coach

Learn your Mac's Terminal by doing it. Short lessons that start with **why** and **when** you'd use the Terminal, then let you practice in a safe, simulated zsh right in the browser.

**Use it:** https://kyseib.github.io/terminal-coach/

## What's inside

- **17 lessons**, each with a "why this matters" intro, short explanations, and hands-on tasks that check themselves. Stuck? Every task has a hint and a **Show me** button that types the answer for you.
  1. What the Terminal is for, and how to read any command
  2. Moving around: `pwd`, `ls`, `cd`, `~`, `..`
  3. Type less: Tab, ↑ and Ctrl-R
  4. Fix a command without retyping it: Ctrl-A, Ctrl-E, Ctrl-W, Ctrl-U, Ctrl-C, Ctrl-L
  5. Make, copy, move, rename and delete (and why `rm` is different)
  6. Wildcards: many files at once
  7. Reading files and logs
  8. Finding files and text: `find`, `grep`, `mdfind`
  9. Pipes and redirection
  10. Mac-only superpowers: `open`, `pbcopy`, `pbpaste`, `say`, `du`
  11. Permissions, `sudo` and "Permission denied"
  12. PATH, `which` and "command not found"
  13. Aliases and `~/.zshrc`
  14. Installing tools with Homebrew
  15. Chaining commands and running scripts
  16. Read a command before you run it
  17. Projects: git and Claude Code
- **Practice terminal**: a pretend Mac home folder with files, logs, a git project and Homebrew. Nothing can touch your real Mac.
- **Review cards** with spaced repetition, unlocked as you finish lessons.
- **Shortcut drill** for the keys that make you fast.
- **Cheat sheet**, searchable.
- **Explain a command**: paste a command from Claude or the web to see what each part does and whether anything is risky. Runs entirely in your browser.
- **Try it on your Mac**: safe exercises for the real Terminal inside a throwaway `~/terminal-practice` folder.

Works on iPhone: a key bar above the keyboard gives you Tab, Ctrl, Esc and the arrows.

## Run it locally

It's a static site with no build step. Open `index.html`, or serve the folder:

```sh
python3 -m http.server 8000
```

## Tests

```sh
npm install   # only needed for the UI test (jsdom)
npm test
```

`tests/run-tests.js` runs every lesson task's solution against the simulated shell. `tests/ui-test.js` drives every lesson, the drill, review cards, cheat sheet and explainer through the page.
