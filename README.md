# Mano Village

Landing page for Mano Village — earthbag bungalows under construction in Kalasin, Thailand.

Built with **Astro**, **Tailwind CSS** and **DaisyUI**.

## Features

- English + Thai (i18n via localStorage + browser language detection)
- Single page (no duplicate routes)
- Subscription form (Web3Forms)
- Google Analytics ready
- Earthy custom theme

## Getting started

```bash
npm install
npm run dev
```

## Setup needed

1. **Web3Forms**  
   Go to [web3forms.com](https://web3forms.com), create a free access key, and replace `YOUR_ACCESS_KEY` in `src/pages/index.astro`.

2. **Google Analytics**  
   Replace `G-XXXXXXXXXX` in `src/layouts/Layout.astro` with your real Measurement ID.

## Project structure

- `src/pages/index.astro` – main landing page
- `src/i18n/ui.ts` – all translations
- `src/layouts/Layout.astro` – base layout + GA
- `tailwind.config.mjs` – custom earth theme + DaisyUI
