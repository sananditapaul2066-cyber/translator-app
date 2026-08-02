import { Language } from '@/types';

// A practical subset of widely-spoken languages. Extend as needed —
// codes follow ISO 639-1 so they map directly onto both LibreTranslate
// and Google Translate's `source`/`target` params.
export const LANGUAGES: Language[] = [
  { code: 'en', name: 'English' },
  { code: 'es', name: 'Spanish' },
  { code: 'fr', name: 'French' },
  { code: 'de', name: 'German' },
  { code: 'it', name: 'Italian' },
  { code: 'pt', name: 'Portuguese' },
  { code: 'ru', name: 'Russian' },
  { code: 'zh', name: 'Chinese' },
  { code: 'ja', name: 'Japanese' },
  { code: 'ko', name: 'Korean' },
  { code: 'ar', name: 'Arabic' },
  { code: 'hi', name: 'Hindi' },
  { code: 'bn', name: 'Bengali' },
  { code: 'ur', name: 'Urdu' },
  { code: 'tr', name: 'Turkish' },
  { code: 'vi', name: 'Vietnamese' },
  { code: 'th', name: 'Thai' },
  { code: 'nl', name: 'Dutch' },
  { code: 'pl', name: 'Polish' },
  { code: 'sv', name: 'Swedish' },
  { code: 'el', name: 'Greek' },
  { code: 'he', name: 'Hebrew' },
  { code: 'id', name: 'Indonesian' },
  { code: 'uk', name: 'Ukrainian' },
];

export const AUTO_DETECT: Language = { code: 'auto', name: 'Auto Detect' };

export function languageName(code: string): string {
  if (code === 'auto') return AUTO_DETECT.name;
  return LANGUAGES.find((l) => l.code === code)?.name ?? code;
}

// Best-effort mapping from ISO codes to BCP-47 tags the Web Speech API expects.
export function toSpeechLocale(code: string): string {
  const map: Record<string, string> = {
    en: 'en-US',
    es: 'es-ES',
    fr: 'fr-FR',
    de: 'de-DE',
    it: 'it-IT',
    pt: 'pt-PT',
    ru: 'ru-RU',
    zh: 'zh-CN',
    ja: 'ja-JP',
    ko: 'ko-KR',
    ar: 'ar-SA',
    hi: 'hi-IN',
    bn: 'bn-BD',
    ur: 'ur-PK',
    tr: 'tr-TR',
    vi: 'vi-VN',
    th: 'th-TH',
    nl: 'nl-NL',
    pl: 'pl-PL',
    sv: 'sv-SE',
    el: 'el-GR',
    he: 'he-IL',
    id: 'id-ID',
    uk: 'uk-UA',
  };
  return map[code] ?? 'en-US';
}
