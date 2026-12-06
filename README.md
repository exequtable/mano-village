# Mano Village

Landing page for Mano Village — earthbag bungalows under construction in Kalasin, Thailand.

Built with **Astro**, **Tailwind CSS** and **DaisyUI**.

## Features

- English + Thai (i18n via localStorage + browser language detection)
- Single page (no duplicate routes)
- Subscription form (Web3Forms)
- Live YouTube subscriber count
- Google Analytics ready
- Earthy custom theme

## Getting started

```bash
npm install
npm run dev
```

## Setup needed

### 1. YouTube subscriber count

1. Create a free YouTube Data API key (see instructions below)
2. Open `src/pages/index.astro`
3. Find this line near the bottom:

```js
const YOUTUBE_API_KEY = "YOUR_YOUTUBE_API_KEY";
```

4. Replace `YOUR_YOUTUBE_API_KEY` with your real key.

### 2. Web3Forms (email subscription)

1. Go to [web3forms.com](https://web3forms.com) and create a free access key
2. In the same file, replace `YOUR_ACCESS_KEY` with your Web3Forms key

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
7. Copy the key and paste it into the project as shown above

---

## Project structure

- `src/pages/index.astro` – main landing page
- `src/i18n/ui.ts` – all translations
- `src/layouts/Layout.astro` – base layout + GA
- `tailwind.config.mjs` – custom earth theme + DaisyUI
