# Harshit Pareta — AI Engineer Portfolio

An interactive portfolio built with **React + Vite + Tailwind CSS + Framer Motion + Three.js**, featuring:

- 🧠 **Interactive terminal** — a real shell (`help`, `whoami`, `projects`, `sudo hire`…)
- ⌨️ **Command palette** — press `Ctrl/Cmd + K` to jump anywhere
- 🔴 **Live coding stats** — `/api/stats` pulls real data from GitHub, LeetCode, Codeforces and CodeChef APIs (30-min server cache)
- 🚀 **Live project previews** — in-app iframe demos of the Streamlit apps (chatbot, JARVIS, recommender)
- 📄 **Resume viewer + PDF** — Google Drive preview embedded directly
- 🌌 **Three.js hero** — particle field with pointer ripples and a wireframe core
- ✨ Typewriter hero, tilt cards, scroll reveals, custom cursor, loading sequence

## Run it

```bash
npm install
npm run build     # builds to dist/
npm start         # serves dist/ + /api/stats on PORT (default 26435)
```

For development:

```bash
npm run dev       # Vite dev server on 26426 (proxies /api)
node server.mjs   # keep running for live stats, or run `npm start` after build
```

## Stack

React 19 · Vite 6 · TypeScript · Tailwind CSS v4 · Framer Motion · Three.js · Node http (zero-dep server)