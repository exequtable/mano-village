# Mano Village

Landing page for Mano Village — earthbag bungalows under construction in Kalasin, Thailand.

Built with **Astro**, **Tailwind CSS** and **DaisyUI**.

## Features

- English + Thai (i18n via localStorage + browser language detection)
- Single page (no duplicate routes)
- Subscription form (Web3Forms)
- YouTube subscriber count (updated daily via GitHub Action)
- Google Analytics ready
- Earthy custom theme

## Getting started

```bash
npm install
npm run dev
```

## Setup needed

### 1. YouTube subscriber count (GitHub Action)

The site reads the count from `public/youtube-stats.json`.  
A GitHub Action updates that file once a day.

1. Create a free YouTube Data API key (see below)
2. In the GitHub repo go to **Settings → Secrets and variables → Actions**
3. Click **New repository secret**
4. Name: `YOUTUBE_API_KEY`
5. Value: paste your API key
6. Save

You can also run the workflow manually from the **Actions** tab → **Update YouTube subscriber count** → **Run workflow**.

### 2. Web3Forms (email subscription)

1. Go to [web3forms.com](https://web3forms.com) and create a free access key
2. In `src/pages/index.astro` replace `YOUR_WEB3FORMS_ACCESS_KEY` with your key

### 3. Google Analytics

Replace `G-XXXXXXXXXX` in `src/layouts/Layout.astro` with your Measurement ID.

---

## How to create a YouTube Data API key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (or select an existing one)
3. Search for **YouTube Data API v3** → Enable it
4. Go to **APIs & Services → Credentials**
5. Click **Create Credentials → API key**
6. (Recommended) Restrict the key to **YouTube Data API v3** only
7. Copy the key and add it as the `YOUTUBE_API_KEY` repository secret

---

## Project structure

- `src/pages/index.astro` – main landing page
- `src/i18n/ui.ts` – all translations
- `src/layouts/Layout.astro` – base layout + GA
- `public/youtube-stats.json` – subscriber count (updated by Action)
- `.github/workflows/update-youtube-subs.yml` – daily update job
- `tailwind.config.mjs` – custom earth theme + DaisyUI
