## Deploy Guide

This project uses Vite + React. In production, make sure the app knows its base path so assets and routes resolve correctly.

### 1) Set the base URL
- Create a `.env` (or set a build env var) with:

```
VITE_BASE="/"                 # Vercel/Netlify/root hosting
# VITE_BASE="/Natural_language_query/"  # GitHub Pages (replace with your repo name)
```

Vite injects this as `import.meta.env.BASE_URL`. The Router uses it as `basename` so navigation works on any host.

### 2) Build and preview locally

```
npm install
npm run build
npm run preview
```

### 3) Platform notes
- Vercel/Netlify: No extra config. `VITE_BASE="/"`.
- GitHub Pages: Set `VITE_BASE="/<repo>/"` and publish the `dist` folder. If you add additional client routes, consider adding a `404.html` redirect for SPA routing.

### 4) Optional: Supabase
If you start using Supabase, set these in `.env`:

```
VITE_SUPABASE_URL="https://YOUR-PROJECT.supabase.co"
VITE_SUPABASE_PUBLISHABLE_KEY="YOUR-PUBLIC-ANON-KEY"
```

Currently the Supabase client is scaffolded but not referenced. If you import it, ensure these vars are set in your deployment environment.

# gamified-version
