# Bridge — AI Translator App

A modern, responsive translator built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**. Works out of the box with a free, no-key provider (MyMemory), and can be switched to self-hosted LibreTranslate or Google Cloud Translation.

![provider](https://img.shields.io/badge/provider-mymemory%20%7C%20libretranslate%20%7C%20google-0EA5A0)

## Features

- Light / dark mode (persisted, respects system preference)
- Auto-detect source language
- Swap languages, character counter, copy / clear / download
- Speech-to-text input & text-to-speech playback (Web Speech API)
- Translation history + favorites, stored in `localStorage`
- Share via the Web Share API (falls back gracefully when unsupported)
- Toast notifications, `Ctrl/Cmd + Enter` keyboard shortcut
- Fully responsive, accessible (ARIA labels, visible focus states, reduced-motion support)

## Tech stack

| Layer      | Choice                                   |
|------------|-------------------------------------------|
| Framework  | Next.js 14 (App Router) + TypeScript      |
| Styling    | Tailwind CSS                              |
| Animation  | Framer Motion                             |
| Icons      | lucide-react                              |
| Translation| MyMemory (default, no key) — or LibreTranslate / Google Cloud Translation |

## Project structure

```
translator-app/
├── app/
│   ├── api/translate/route.ts   # server-side proxy for the Google provider
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx                 # wires hooks + components together
├── components/
│   ├── Navbar.tsx
│   ├── ThemeToggle.tsx
│   ├── LanguageSelector.tsx
│   ├── SwapButton.tsx
│   ├── TranslationCard.tsx
│   ├── InputPanel.tsx
│   ├── OutputPanel.tsx
│   ├── CharacterCounter.tsx
│   ├── HistorySidebar.tsx
│   ├── SettingsModal.tsx
│   └── Toast.tsx
├── hooks/
│   ├── useTheme.ts
│   ├── useTranslation.ts        # orchestrates translate + history state
│   ├── useSpeech.ts             # Web Speech API wrapper
│   ├── useLocalStorage.ts
│   └── useToast.ts
├── services/
│   └── translateService.ts      # the ONLY module that calls the translation API
├── utils/
│   ├── languages.ts
│   └── helpers.ts
├── types/
│   ├── index.ts
│   └── speech.d.ts
├── .env.example
└── README.md
```

## Getting started

**Requirements:** Node.js 18.18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Windows Command Prompt: use "copy .env.example .env.local" instead of cp
# Works with zero edits — defaults to MyMemory, a free provider with no
# signup. See "Choosing a provider" below to switch to LibreTranslate or Google.

# 3. Run the dev server
npm run dev

# 4. Open http://localhost:3000
```

Build for production:

```bash
npm run build
npm run start
```

## Choosing a translation provider

Set `NEXT_PUBLIC_TRANSLATE_PROVIDER` in `.env.local`:

### Option A — MyMemory (default, no key required)

```env
NEXT_PUBLIC_TRANSLATE_PROVIDER=mymemory
```

Free, no signup, works the moment you run `npm install && npm run dev`. It's a
shared community API, so it's best for development, demos, and light traffic —
not guaranteed uptime/SLA for production. It also has no real language
auto-detection (the service layer sends `en` as a best-effort guess when
"Auto Detect" is selected).

### Option B — LibreTranslate

```env
NEXT_PUBLIC_TRANSLATE_PROVIDER=libretranslate
NEXT_PUBLIC_LIBRETRANSLATE_URL=https://libretranslate.com/translate
```

**Important:** the public `libretranslate.com` API now requires a **paid** API
key — a bare request returns HTTP 400 with an error telling you to visit their
portal. You have two options:

1. **Self-host for free** (recommended for real auto-detect support):
   ```bash
   docker run -p 5000:5000 libretranslate/libretranslate
   ```
   then set `NEXT_PUBLIC_LIBRETRANSLATE_URL=http://localhost:5000/translate`.
2. **Buy a key** at [portal.libretranslate.com](https://portal.libretranslate.com)
   and set `NEXT_PUBLIC_LIBRETRANSLATE_API_KEY` in `.env.local`.

### Option C — Google Cloud Translation API

```env
NEXT_PUBLIC_TRANSLATE_PROVIDER=google
GOOGLE_TRANSLATE_API_KEY=your-key-here
```

1. Enable the **Cloud Translation API** in the [Google Cloud Console](https://console.cloud.google.com/).
2. Create an API key under **APIs & Services → Credentials**.
3. Put it in `GOOGLE_TRANSLATE_API_KEY` — **note it is intentionally not
   prefixed with `NEXT_PUBLIC_`**, so it stays server-side. The client calls
   `app/api/translate/route.ts`, which forwards the request with the key
   attached, so the key is never exposed to the browser.

## How the API layer is organized

`services/translateService.ts` exports a single `translateText()` function.
Every component calls this — never `fetch` directly — so you can add
retries, caching, or a third provider in one place. It picks the provider
based on `NEXT_PUBLIC_TRANSLATE_PROVIDER` and normalizes both providers'
responses into the same `{ translatedText, detectedSourceLanguage }` shape.

## Browser support notes

- **Speech-to-text** requires `SpeechRecognition` / `webkitSpeechRecognition`
  (Chrome, Edge, Safari 14.1+). The mic button hides automatically when unsupported.
- **Text-to-speech** requires `speechSynthesis`, supported in all modern browsers.
- **Web Share API** is mobile-first; the share button hides on browsers without it (mostly desktop).

## Accessibility

- All interactive controls have `aria-label`s.
- Focus is always visible (`:focus-visible` outline).
- Respects `prefers-reduced-motion`.
- Toasts are announced via `aria-live="polite"`.

## License

MIT — do whatever you'd like with this.
