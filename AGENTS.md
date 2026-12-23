# Bay Area Hike Sim — Agent Rules

## Canonical Deploy Entry Point
- **Live URL:** `https://mmmmmray.github.io/bay-area-hike-sim/`
- **Deployed artifact:** `bay-area-hike-sim.html` (copied to `dist/index.html`) + `public/sprites/` (copied to `dist/sprites/`) via `.github/workflows/deploy.yml`.
- **Legacy Vite app:** `src/` and root `index.html` are not what GitHub Pages serves. Do not switch `deploy.yml` back to `npm run build` unless explicitly asked.

## Deploy & Handoff Verification
1. When syncing a standalone HTML/Canvas bundle, check `.github/workflows/deploy.yml` to confirm it deploys that file.
2. After pushing to `main`, wait for the Actions run for the new commit SHA to reach `completed / success` (`gh run list --limit 1`) before claiming the deploy is live.
3. Verify the live page `<title>` / rendered UI (not just `HTTP 200`).
4. Share a cache-busted URL (`?v=<version-or-short-sha>`) for mobile testing.
