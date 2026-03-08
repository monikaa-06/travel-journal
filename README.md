# Wanderlog — Travel Diary

A minimal, editorial travel diary app. Capture journeys with text, photos, tags, and locations.

## Stack
- React 18 + Vite
- CSS (no UI library — fully custom)
- localStorage for persistence (per user, per device)

## Getting Started

```bash
npm install
npm run dev
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```
Follow the prompts. Framework preset: **Vite**.

### Option 2 — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Framework: **Vite** (auto-detected)
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click Deploy ✓

## Features
- Register & login with email + password
- Add travel entries with title, date, location, story, tags, and photos
- Edit or delete any entry
- Filter entries by tag
- All data stored locally in the browser per user
