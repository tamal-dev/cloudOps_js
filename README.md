# Bolt-like Playground (Bolt-Lite)

A lightweight, local HTML/CSS/JS playground inspired by bolt.new.

Features:
- Split editor + live preview
- Tabs for index.html / styles.css / script.js
- Live preview (auto-run) with debounce
- Export preview as HTML
- LocalStorage persistence

How to run:
1. Unzip the project.
2. Open `index.html` in your browser, or run a simple local server:
   - `npx serve .`
   - or `python -m http.server 8000`
3. Edit code on the left, preview updates on the right.

This is intentionally minimal and avoids heavy in-browser bundlers. If you later want Monaco/CodeMirror integration or an Angular-based playground, I can help add that.
