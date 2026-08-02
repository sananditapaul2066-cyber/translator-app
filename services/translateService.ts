import { TranslationResult } from '@/types';

/**
 * Reusable translation service.
 *
 * All network calls go through this module so components never talk to a
 * provider's API directly. Swap providers, add caching/retries, or point
 * this at your own backend proxy without touching any UI code.
 *
 * Provider is chosen via NEXT_PUBLIC_TRANSLATE_PROVIDER ("mymemory" | "libretranslate" | "google").
 * Google requests are routed through our own /api/translate route so the
 * API key stays server-side and is never shipped to the browser.
 *
 * "mymemory" is the default because it needs no signup or key. LibreTranslate's
 * public instance (libretranslate.com) now requires a *paid* API key — a bare
 * request to it returns HTTP 400 ("get an API key from the portal"), which is
 * easy to mistake for rate-limiting. Use LibreTranslate here only if you're
 * self-hosting it (see README) or have purchased a key.
 */

const PROVIDER = process.env.NEXT_PUBLIC_TRANSLATE_PROVIDER || 'mymemory';
const LIBRETRANSLATE_URL =
  process.env.NEXT_PUBLIC_LIBRETRANSLATE_URL || 'https://libretranslate.com/translate';
const LIBRETRANSLATE_API_KEY = process.env.NEXT_PUBLIC_LIBRETRANSLATE_API_KEY;

export class TranslationError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'TranslationError';
  }
}

interface TranslateParams {
  text: string;
  sourceLang: string; // 'auto' allowed
  targetLang: string;
  signal?: AbortSignal;
}

export async function translateText({
  text,
  sourceLang,
  targetLang,
  signal,
}: TranslateParams): Promise<TranslationResult> {
  if (!text.trim()) {
    return { translatedText: '' };
  }

  try {
    if (PROVIDER === 'google') {
      return await translateWithGoogleProxy({ text, sourceLang, targetLang, signal });
    }
    if (PROVIDER === 'libretranslate') {
      return await translateWithLibreTranslate({ text, sourceLang, targetLang, signal });
    }
    return await translateWithMyMemory({ text, sourceLang, targetLang, signal });
  } catch (err) {
    if (err instanceof TranslationError) throw err;
    if (err instanceof DOMException && err.name === 'AbortError') throw err;
    throw new TranslationError(
      'Could not reach the translation service. Check your connection and try again.'
    );
  }
}

/**
 * Free, no-signup translation via api.mymemory.translated.net.
 * Good default for demos and small projects. Note: it has no real
 * auto-detect — when sourceLang is "auto" we send "en" as a best-effort
 * guess, since the API requires an explicit source in the langpair.
 * For genuine language detection, self-host LibreTranslate or use Google.
 */
async function translateWithMyMemory({
  text,
  sourceLang,
  targetLang,
  signal,
}: TranslateParams): Promise<TranslationResult> {
  const source = sourceLang === 'auto' ? 'en' : sourceLang;
  const params = new URLSearchParams({
    q: text,
    langpair: `${source}|${targetLang}`,
  });

  const res = await fetch(`https://api.mymemory.translated.net/get?${params}`, { signal });

  if (!res.ok) {
    throw new TranslationError(
      `Translation failed (${res.status}). Please try again in a moment.`,
      res.status
    );
  }

  const data = await res.json();

  if (data.responseStatus && data.responseStatus !== 200) {
    throw new TranslationError(
      data.responseDetails || 'Translation failed. Please try again.',
      data.responseStatus
    );
  }

  return { translatedText: data.responseData?.translatedText ?? '' };
}

/**
 * LibreTranslate. Works out of the box only against a self-hosted instance
 * (docker run -p 5000:5000 libretranslate/libretranslate) or with a purchased
 * key for libretranslate.com set via NEXT_PUBLIC_LIBRETRANSLATE_API_KEY.
 */
async function translateWithLibreTranslate({
  text,
  sourceLang,
  targetLang,
  signal,
}: TranslateParams): Promise<TranslationResult> {
  const res = await fetch(LIBRETRANSLATE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      q: text,
      source: sourceLang,
      target: targetLang,
      format: 'text',
      ...(LIBRETRANSLATE_API_KEY ? { api_key: LIBRETRANSLATE_API_KEY } : {}),
    }),
    signal,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const hint =
      res.status === 400 && /api key/i.test(body?.error ?? '')
        ? ' This LibreTranslate endpoint requires a purchased API key — see README for self-hosting instead.'
        : '';
    throw new TranslationError(
      `Translation failed (${res.status}).${hint || ' The service may be rate-limiting requests.'}`,
      res.status
    );
  }

  const data = await res.json();
  return {
    translatedText: data.translatedText ?? '',
    detectedSourceLanguage: data.detectedLanguage?.language,
  };
}

/** Calls our own server route (app/api/translate/route.ts) which holds the Google key. */
async function translateWithGoogleProxy({
  text,
  sourceLang,
  targetLang,
  signal,
}: TranslateParams): Promise<TranslationResult> {
  const res = await fetch('/api/translate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sourceLang, targetLang }),
    signal,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new TranslationError(body.error || `Translation failed (${res.status}).`, res.status);
  }

  return res.json();
}
