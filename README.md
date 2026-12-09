# Harshit Pareta — AI Engineer Portfolio

Interactive AI Engineer portfolio built with **React 19 + Vite 6 + Tailwind CSS v4 + Framer Motion + Three.js**, featuring real-time live question counts across **LeetCode, GeeksforGeeks, CodeChef & Codeforces**.

## ✨ Highlights

- 🔴 **Always-Live Total Questions Solved** — `/api/stats` (`lib/fetchStats.mjs`) pulls live solved counts & ratings from **LeetCode**, **GeeksforGeeks**, **CodeChef**, **Codeforces**, and **GitHub** (auto-refreshes every 5 min + manual **Refresh live count** button).
- 🔗 **All Coding Profiles Front & Center** — Direct links + live counts in the Hero, Live DSA Scoreboard, Terminal, Command Palette (`Ctrl/Cmd + K`), Contact, and Footer.
- 🚀 **Live AI Project Previews** — In-app modal previews + live demo & GitHub links.
- 🧠 **Interactive Bash Terminal** — Try `stats`, `profiles`, `whoami`, `projects`, `sudo hire`.
- 🌌 **Three.js Interactive Hero** — Pointer-reactive particle wave + wireframe icosahedron core.

---

## 🌍 Where to Deploy (Free & Keeps Live Question Counts Working!)

This repo is pre-configured for **Vercel** (`vercel.json` + `api/stats.js`) and **Render** (`render.yaml`) so `/api/stats` works automatically in production:

### Option 1: Vercel (Recommended — Free, Fastest, Auto-deploys on `git push`)
1. Go to [vercel.com/new](https://vercel.com/new) and sign in with GitHub.
2. Import your **`Harshit-24510/portfolio`** repository.
3. Click **Deploy** (zero settings needed — `vercel.json` builds `dist/` and deploys `api/stats.js` as a serverless function so your live LeetCode + GFG + CodeChef + Codeforces total updates automatically!).
4. Every time you edit a file and `git push`, Vercel redeploys automatically in ~30 seconds.

### Option 2: Render (Free Node Web Service)
1. Go to [dashboard.render.com](https://dashboard.render.com) → **New +** → **Web Service** (or **Blueprint** — `render.yaml` is already included).
2. Connect **`Harshit-24510/portfolio`**.
3. Build Command: `npm install && npm run build` · Start Command: `HOST=0.0.0.0 npm start`.

---

## 🛠️ Where to Edit / Customize Your Portfolio

| What you want to change | File to edit |
|---|---|
| **Bio, email, phone, profile URLs, projects, experience, skills, leadership** | `src/data/profile.ts` |
| **Coding usernames for live solved counter** (`leetcode`, `gfg`, `codechef`, `codeforces`, `github`) | `lib/fetchStats.mjs` (`HANDLES` at top) & `src/data/profile.ts` |
| **Profile photo** | Replace `public/harshit.jpg` |
| **Resume PDF** | Replace `public/Harshit_Pareta_Resume.pdf` (and `resumeDrive` / `resumeEmbed` in `src/data/profile.ts`) |
| **Colors / theme / animations** | `src/index.css` |

---

## 💻 Run Locally

```bash
npm install
npm run dev       # Local dev server with live /api/stats middleware

# Production build & server:
npm run build     # Builds to dist/
npm start         # Serves dist/ + /api/stats via server.mjs
```
