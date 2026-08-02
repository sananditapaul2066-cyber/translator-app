import { NextRequest, NextResponse } from 'next/server';

/**
 * Server-only proxy for the Google Cloud Translation API.
 * Keeps GOOGLE_TRANSLATE_API_KEY off the client entirely.
 * Only used when NEXT_PUBLIC_TRANSLATE_PROVIDER=google.
 */
export async function POST(req: NextRequest) {
  const apiKey = process.env.GOOGLE_TRANSLATE_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: 'GOOGLE_TRANSLATE_API_KEY is not set on the server.' },
      { status: 500 }
    );
  }

  const { text, sourceLang, targetLang } = await req.json();

  if (!text || !targetLang) {
    return NextResponse.json({ error: 'text and targetLang are required.' }, { status: 400 });
  }

  const params = new URLSearchParams({
    q: text,
    target: targetLang,
    format: 'text',
    key: apiKey,
  });
  if (sourceLang && sourceLang !== 'auto') {
    params.set('source', sourceLang);
  }

  const res = await fetch(`https://translation.googleapis.com/language/translate/v2?${params}`, {
    method: 'POST',
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    return NextResponse.json(
      { error: errBody.error?.message || 'Google Translate request failed.' },
      { status: res.status }
    );
  }

  const data = await res.json();
  const translation = data.data?.translations?.[0];

  return NextResponse.json({
    translatedText: translation?.translatedText ?? '',
    detectedSourceLanguage: translation?.detectedSourceLanguage,
  });
}
