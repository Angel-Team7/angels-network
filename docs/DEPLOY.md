# Deploy — free GitHub Pages domain

The web app deploys for free to **`https://<your-github-username>.github.io/angels-network/`** via the included GitHub Action (`.github/workflows/deploy.yml`). It rebuilds + republishes on every push to `main`.

## One-time setup (your GitHub account — ~2 min)

### Option A — with the GitHub CLI (easiest)
```bash
# install once if needed:  brew install gh
gh auth login                       # authorise your GitHub account
cd "<this folder>"
gh repo create angels-network --public --source=. --remote=origin --push
gh api -X POST repos/:owner/angels-network/pages -f build_type=workflow  # enable Pages → Actions
```

### Option B — plain git
1. Create a new **public** repo named `angels-network` on github.com (no README).
2. ```bash
   cd "<this folder>"
   git remote add origin https://github.com/<your-username>/angels-network.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source = GitHub Actions**.

The Action then builds and publishes automatically. Watch it under the repo's **Actions** tab; when green, your site is live at:
**`https://<your-username>.github.io/angels-network/`**

## Important
- **Repo name must match the base path.** This project sets `expo.experiments.baseUrl = "/angels-network"` in `app.json`. If you name the repo something else, change that value to `"/<repo-name>"` (or `"/"` for a `username.github.io` user-site repo).
- The Action adds `.nojekyll` (so Expo's `_expo/` assets are served) and a `404.html` SPA fallback automatically.
- This deploys the **web** version. The same codebase also runs as the **phone app** via `npx expo start` (Expo Go) and can be built for the App Store / Play Store later with EAS.
- Backend (Supabase) is wired separately — see `supabase/schema.sql`; the app runs on mock data until you connect it.

## Custom domain (optional, later)
Add a `CNAME` file with your domain to `dist/` (or repo Pages settings) and point a DNS `CNAME` to `<username>.github.io`. Then set `baseUrl` back to `"/"`.
