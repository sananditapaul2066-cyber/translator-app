'use client';

import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import TranslationCard from '@/components/TranslationCard';
import HistorySidebar from '@/components/HistorySidebar';
import SettingsModal from '@/components/SettingsModal';
import Toast from '@/components/Toast';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';
import { useSpeech } from '@/hooks/useSpeech';
import { useToast } from '@/hooks/useToast';
import { downloadTextFile } from '@/utils/helpers';
import { HistoryEntry } from '@/types';

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const {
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
  } = useTranslation();
  const {
    speechSupported,
    synthSupported,
    isListening,
    startListening,
    stopListening,
    speak,
  } = useSpeech();
  const { toasts, showToast, dismissToast } = useToast();

  const [sourceLang, setSourceLang] = useState('auto');
  const [targetLang, setTargetLang] = useState('es');
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [activeHistoryId, setActiveHistoryId] = useState<string | null>(null);

  // Feature-detect after mount only — checking `navigator` during render
  // would make the client's first paint differ from the server-rendered
  // HTML (which has no `navigator`) and trigger a hydration error.
  const [shareSupported, setShareSupported] = useState(false);
  useEffect(() => {
    setShareSupported(typeof navigator !== 'undefined' && !!navigator.share);
  }, []);

  const handleTranslate = () => translate(sourceLang, targetLang);

  // Ctrl/Cmd + Enter works globally, not just while the textarea is focused.
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleTranslate();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceText, sourceLang, targetLang]);

  const handleSwap = () => {
    if (sourceLang === 'auto') return;
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setSourceText(translatedText);
    setTranslatedText(sourceText);
  };

  const handleMicToggle = () => {
    if (isListening) {
      stopListening();
      return;
    }
    startListening(sourceLang, (transcript) => setSourceText(transcript), () => {});
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translatedText);
      showToast('Copied to clipboard', 'success');
    } catch {
      showToast('Could not copy — try selecting the text manually', 'error');
    }
  };

  const handleDownload = () => {
    downloadTextFile('translation.txt', translatedText);
    showToast('Downloaded translation.txt', 'success');
  };

  const handleShare = async () => {
    try {
      await navigator.share({ text: translatedText });
    } catch {
      // User cancelled the share sheet — no error toast needed.
    }
  };

  const handleSelectHistory = (entry: HistoryEntry) => {
    setSourceLang(entry.sourceLang);
    setTargetLang(entry.targetLang);
    setSourceText(entry.sourceText);
    setTranslatedText(entry.translatedText);
    setActiveHistoryId(entry.id);
    setHistoryOpen(false);
  };

  const activeEntry = history.find((h) => h.id === activeHistoryId);
  const isFavorite = !!activeEntry?.favorite && activeEntry?.translatedText === translatedText;

  const handleFavoriteClick = () => {
    const match = history.find(
      (h) => h.sourceText === sourceText && h.translatedText === translatedText
    );
    if (match) {
      toggleFavorite(match.id);
      showToast(match.favorite ? 'Removed from favorites' : 'Added to favorites', 'success');
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
      />

      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-10 sm:px-6 sm:py-16">
        <div className="mb-8 animate-fade-up text-center">
          <h1 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Say it, in any language.
          </h1>
          <p className="mt-2 text-ink-dim dark:text-paper/60">
            Type, paste, or speak — translate instantly across 24 languages.
          </p>
        </div>

        <TranslationCard
          sourceLang={sourceLang}
          targetLang={targetLang}
          onSourceLangChange={setSourceLang}
          onTargetLangChange={setTargetLang}
          onSwap={handleSwap}
          detectedLang={detectedLang}
          sourceText={sourceText}
          onSourceTextChange={setSourceText}
          onClear={clearAll}
          translatedText={translatedText}
          isLoading={isLoading}
          error={error}
          onTranslate={handleTranslate}
          onCopy={handleCopy}
          onSpeak={() => speak(translatedText, targetLang)}
          onDownload={handleDownload}
          onShare={handleShare}
          onFavorite={handleFavoriteClick}
          isFavorite={isFavorite}
          onMicToggle={handleMicToggle}
          isListening={isListening}
          micSupported={speechSupported}
          speechSupported={synthSupported}
          shareSupported={shareSupported}
        />
      </main>

      <HistorySidebar
        open={historyOpen}
        onClose={() => setHistoryOpen(false)}
        history={history}
        onSelect={handleSelectHistory}
        onToggleFavorite={toggleFavorite}
        onRemove={removeHistoryEntry}
        onClearAll={clearHistory}
      />

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        provider={process.env.NEXT_PUBLIC_TRANSLATE_PROVIDER || 'mymemory'}
      />

      <Toast toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
}
