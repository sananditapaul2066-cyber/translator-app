'use client';

import { Star, Sparkles } from 'lucide-react';
import LanguageSelector from './LanguageSelector';
import SwapButton from './SwapButton';
import InputPanel from './InputPanel';
import OutputPanel from './OutputPanel';
import { languageName } from '@/utils/languages';

interface Props {
  sourceLang: string;
  targetLang: string;
  onSourceLangChange: (code: string) => void;
  onTargetLangChange: (code: string) => void;
  onSwap: () => void;
  detectedLang: string | null;

  sourceText: string;
  onSourceTextChange: (v: string) => void;
  onClear: () => void;

  translatedText: string;
  isLoading: boolean;
  error: string | null;

  onTranslate: () => void;
  onCopy: () => void;
  onSpeak: () => void;
  onDownload: () => void;
  onShare: () => void;
  onFavorite: () => void;
  isFavorite: boolean;

  onMicToggle: () => void;
  isListening: boolean;
  micSupported: boolean;
  speechSupported: boolean;
  shareSupported: boolean;
}

export default function TranslationCard(props: Props) {
  return (
    <section
      aria-label="Translator"
      className="overflow-hidden rounded-xl2 border border-ink/5 bg-white shadow-card dark:border-night-border dark:bg-night-raised dark:shadow-card-dark"
    >
      {/* Language selector bar */}
      <div className="flex items-center justify-between gap-2 border-b border-ink/5 px-3 py-2 dark:border-night-border sm:px-5">
        <LanguageSelector
          label="Source language"
          value={props.sourceLang}
          onChange={props.onSourceLangChange}
          allowAuto
          detectedName={props.detectedLang ? languageName(props.detectedLang) : null}
        />
        <SwapButton onSwap={props.onSwap} disabled={props.sourceLang === 'auto'} />
        <LanguageSelector
          label="Target language"
          value={props.targetLang}
          onChange={props.onTargetLangChange}
        />
      </div>

      {/* Input / output split */}
      <div className="grid divide-y divide-ink/5 dark:divide-night-border sm:grid-cols-2 sm:divide-x sm:divide-y-0">
        <div className="p-4 sm:p-5">
          <InputPanel
            value={props.sourceText}
            onChange={props.onSourceTextChange}
            onClear={props.onClear}
            onMicToggle={props.onMicToggle}
            isListening={props.isListening}
            micSupported={props.micSupported}
            onSubmit={props.onTranslate}
          />
        </div>
        <div className="relative bg-paper-dim/40 p-4 dark:bg-night/40 sm:p-5">
          <button
            onClick={props.onFavorite}
            disabled={!props.translatedText}
            aria-label={props.isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            aria-pressed={props.isFavorite}
            className="absolute right-4 top-4 text-ink-faint transition hover:text-signal-500 disabled:opacity-30 sm:right-5 sm:top-5"
          >
            <Star size={16} fill={props.isFavorite ? 'currentColor' : 'none'} className={props.isFavorite ? 'text-signal-500' : ''} />
          </button>
          <OutputPanel
            text={props.translatedText}
            isLoading={props.isLoading}
            error={props.error}
            onCopy={props.onCopy}
            onSpeak={props.onSpeak}
            onDownload={props.onDownload}
            onShare={props.onShare}
            speechSupported={props.speechSupported}
            shareSupported={props.shareSupported}
          />
        </div>
      </div>

      {/* Translate action bar */}
      <div className="flex items-center justify-between gap-3 border-t border-ink/5 bg-paper-dim/30 px-4 py-3 dark:border-night-border dark:bg-night/30 sm:px-5">
        <p className="hidden font-mono text-[11px] uppercase tracking-wide text-ink-faint sm:block">
          Ctrl + Enter to translate
        </p>
        <button
          onClick={props.onTranslate}
          disabled={props.isLoading || !props.sourceText.trim()}
          className="ml-auto flex items-center gap-2 rounded-full bg-bridge-500 px-5 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-bridge-600 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Sparkles size={15} />
          {props.isLoading ? 'Translating…' : 'Translate'}
        </button>
      </div>
    </section>
  );
}
