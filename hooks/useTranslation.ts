'use client';

import { useCallback, useRef, useState } from 'react';
import { translateText, TranslationError } from '@/services/translateService';
import { useLocalStorage } from './useLocalStorage';
import { HistoryEntry } from '@/types';
import { makeId } from '@/utils/helpers';

const HISTORY_KEY = 'translator:history';
const MAX_HISTORY = 50;

export function useTranslation() {
  const [sourceText, setSourceText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [detectedLang, setDetectedLang] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>(HISTORY_KEY, []);
  const abortRef = useRef<AbortController | null>(null);

  const translate = useCallback(
    async (sourceLang: string, targetLang: string) => {
      if (!sourceText.trim()) {
        setTranslatedText('');
        return;
      }

      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;

      setIsLoading(true);
      setError(null);

      try {
        const result = await translateText({
          text: sourceText,
          sourceLang,
          targetLang,
          signal: controller.signal,
        });

        setTranslatedText(result.translatedText);
        setDetectedLang(result.detectedSourceLanguage ?? null);

        setHistory((prev) => {
          const entry: HistoryEntry = {
            id: makeId(),
            sourceLang: result.detectedSourceLanguage ?? sourceLang,
            targetLang,
            sourceText,
            translatedText: result.translatedText,
            timestamp: Date.now(),
            favorite: false,
          };
          return [entry, ...prev].slice(0, MAX_HISTORY);
        });
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const message =
          err instanceof TranslationError
            ? err.message
            : 'Something went wrong while translating. Please try again.';
        setError(message);
        setTranslatedText('');
      } finally {
        setIsLoading(false);
      }
    },
    [sourceText, setHistory]
  );

  const clearAll = useCallback(() => {
    setSourceText('');
    setTranslatedText('');
    setError(null);
    setDetectedLang(null);
    abortRef.current?.abort();
  }, []);

  const toggleFavorite = useCallback(
    (id: string) => {
      setHistory((prev) =>
        prev.map((h) => (h.id === id ? { ...h, favorite: !h.favorite } : h))
      );
    },
    [setHistory]
  );

  const removeHistoryEntry = useCallback(
    (id: string) => {
      setHistory((prev) => prev.filter((h) => h.id !== id));
    },
    [setHistory]
  );

  const clearHistory = useCallback(() => {
    setHistory((prev) => prev.filter((h) => h.favorite)); // keep favorites
  }, [setHistory]);

  return {
    sourceText,
    setSourceText,
    translatedText,
    setTranslatedText,
    detectedLang,
    isLoading,
    error,
    translate,
    clearAll,
    history,
    toggleFavorite,
    removeHistoryEntry,
    clearHistory,
  };
}
