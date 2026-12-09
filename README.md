# Harshit Pareta · Portfolio

AI Engineer at NexusBuild AI · IIIT Una. A React + TypeScript portfolio with an interactive terminal, project demos and a live coding activity board.

## Deploy on Render

**[Deploy this repository on Render →](https://render.com/deploy?repo=https://github.com/Harshit-24510/portfolio)**

Use a **Node web service**, not a static site: the same server serves the built portfolio and `/api/stats`.

1. Sign in to [Render](https://dashboard.render.com/) with GitHub. Select **New → Blueprint**.
2. Connect **[Harshit-24510/portfolio](https://github.com/Harshit-24510/portfolio)** on `main`. Grant access to this repository if prompted.
3. Review `render.yaml`, then deploy. Open the **onrender.com URL shown in your service dashboard** when the build finishes. No API keys or database are needed.

Prefer manual setup? Choose **New → Web Service**, runtime **Node**, branch `main`, build command `npm ci --include=dev && npm run build`, start command `npm start`, health check `/api/health`, environment `HOST=0.0.0.0` and `NODE_VERSION=22`. Render supplies `PORT`. A free service can sleep when idle; the first visit may take longer.

## Deploy on Vercel

Import [Harshit-24510/portfolio](https://github.com/Harshit-24510/portfolio) in [Vercel](https://vercel.com/new) and click **Deploy**. The included `vercel.json` builds the Vite site and `api/stats.js` serves live stats. No API keys are needed. Render is still an option if you prefer a Node web service.

## Run locally

Use Node.js 22+.

```sh
npm ci
npm run dev
```

Open the address printed by Vite. Development serves the stats API too; you do not need a second terminal. For the production version, run `npm run build` followed by `npm start`.

## Coding profiles

- [LeetCode · Harshit_pareta_45_2004](https://leetcode.com/u/Harshit_pareta_45_2004/)
- [GeeksforGeeks · user_80r108gmmq2](https://www.geeksforgeeks.org/profile/user_80r108gmmq2)
- [CodeChef · kingsman_63](https://www.codechef.com/users/kingsman_63)
- [Codeforces · harshp017](https://codeforces.com/profile/harshp017)

The board adds the solved counts reported on those four platforms. Repeated accepted submissions to the same Codeforces problem count once. This is a sum of per-platform counts, not a cross-platform deduplication of identical questions. Ratings, GitHub repos and submissions are **not** included in the sum.

The board refreshes automatically about every five minutes while visible. Use **Refresh counts** to check sooner (results checked in the last minute are reused). If a source is slow, rate-limited or has changed its page, a last verified count is marked **cached**; a never-verified source displays **unavailable**, not zero. A `+` on a subtotal means fewer than four profiles are represented. The direct profile links always work independently of the stats service.

To update portfolio content, edit `src/data/profile.ts`. For the live data sources, see `server/stats.mjs`. Commit changes to `main` to redeploy with Render auto-deploy enabled.
