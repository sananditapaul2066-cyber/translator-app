'use client';

import { motion } from 'framer-motion';
import { Copy, Volume2, Download, Share2, Check } from 'lucide-react';
import { useState } from 'react';

interface Props {
  text: string;
  isLoading: boolean;
  error: string | null;
  onCopy: () => void;
  onSpeak: () => void;
  onDownload: () => void;
  onShare: () => void;
  speechSupported: boolean;
  shareSupported: boolean;
}

function LoadingWave() {
  return (
    <div className="flex h-40 items-center justify-center gap-1.5 sm:h-48" aria-label="Translating">
      <span className="h-8 w-1.5 rounded-full bg-bridge-500/70 animate-wave1" />
      <span className="h-8 w-1.5 rounded-full bg-bridge-500/70 animate-wave2" />
      <span className="h-8 w-1.5 rounded-full bg-bridge-500/70 animate-wave3" />
      <span className="h-8 w-1.5 rounded-full bg-bridge-500/70 animate-wave1" />
    </div>
  );
}

export default function OutputPanel({
  text,
  isLoading,
  error,
  onCopy,
  onSpeak,
  onDownload,
  onShare,
  speechSupported,
  shareSupported,
}: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div className="flex h-full flex-col">
      <div className="h-40 flex-1 overflow-y-auto scrollbar-thin sm:h-48">
        {isLoading ? (
          <LoadingWave />
        ) : error ? (
          <p className="text-sm text-red-500" role="alert">
            {error}
          </p>
        ) : text ? (
          <motion.p
            key={text}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="text-lg leading-relaxed text-ink dark:text-paper"
          >
            {text}
          </motion.p>
        ) : (
          <p className="text-lg leading-relaxed text-ink-faint">Translation will appear here.</p>
        )}
      </div>

      <div className="mt-3 flex items-center gap-1 border-t border-ink/5 pt-3 dark:border-night-border">
        <button
          onClick={handleCopy}
          disabled={!text}
          aria-label="Copy translated text"
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink disabled:opacity-30 dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
        >
          {copied ? <Check size={15} className="text-bridge-500" /> : <Copy size={15} />}
        </button>
        {speechSupported && (
          <button
            onClick={onSpeak}
            disabled={!text}
            aria-label="Listen to translation"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink disabled:opacity-30 dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
          >
            <Volume2 size={16} />
          </button>
        )}
        <button
          onClick={onDownload}
          disabled={!text}
          aria-label="Download translation as text file"
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink disabled:opacity-30 dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
        >
          <Download size={15} />
        </button>
        {shareSupported && (
          <button
            onClick={onShare}
            disabled={!text}
            aria-label="Share translation"
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink disabled:opacity-30 dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
          >
            <Share2 size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
