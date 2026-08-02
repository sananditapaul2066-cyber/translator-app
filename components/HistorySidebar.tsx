'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X, Star, Trash2, ArrowRight } from 'lucide-react';
import { HistoryEntry } from '@/types';
import { languageName } from '@/utils/languages';
import { formatTimestamp } from '@/utils/helpers';

interface Props {
  open: boolean;
  onClose: () => void;
  history: HistoryEntry[];
  onSelect: (entry: HistoryEntry) => void;
  onToggleFavorite: (id: string) => void;
  onRemove: (id: string) => void;
  onClearAll: () => void;
}

export default function HistorySidebar({
  open,
  onClose,
  history,
  onSelect,
  onToggleFavorite,
  onRemove,
  onClearAll,
}: Props) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-ink/20 backdrop-blur-[2px] dark:bg-black/50"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            role="dialog"
            aria-label="Translation history"
            className="fixed right-0 top-0 z-50 flex h-full w-full max-w-sm flex-col border-l border-ink/5 bg-white dark:border-night-border dark:bg-night"
          >
            <div className="flex items-center justify-between border-b border-ink/5 px-5 py-4 dark:border-night-border">
              <h2 className="font-display text-base font-bold">History</h2>
              <button
                onClick={onClose}
                aria-label="Close history"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim hover:bg-paper-dim dark:text-paper/60 dark:hover:bg-night-raised"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2">
              {history.length === 0 ? (
                <p className="px-2 py-8 text-center text-sm text-ink-faint">
                  Nothing translated yet. Your recent translations will show up here.
                </p>
              ) : (
                <ul className="flex flex-col gap-1.5">
                  {history.map((entry) => (
                    <li key={entry.id}>
                      <div className="group rounded-xl border border-transparent px-3 py-2.5 transition hover:border-ink/5 hover:bg-paper-dim dark:hover:border-night-border dark:hover:bg-night-raised">
                        <button
                          onClick={() => onSelect(entry)}
                          className="w-full text-left"
                        >
                          <div className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wide text-ink-faint">
                            <span>{languageName(entry.sourceLang)}</span>
                            <ArrowRight size={10} />
                            <span>{languageName(entry.targetLang)}</span>
                            <span className="ml-auto normal-case">{formatTimestamp(entry.timestamp)}</span>
                          </div>
                          <p className="mt-1 truncate text-sm text-ink dark:text-paper">
                            {entry.sourceText}
                          </p>
                          <p className="truncate text-sm text-ink-dim dark:text-paper/60">
                            {entry.translatedText}
                          </p>
                        </button>
                        <div className="mt-1.5 flex items-center gap-1 opacity-0 transition group-hover:opacity-100">
                          <button
                            onClick={() => onToggleFavorite(entry.id)}
                            aria-label={entry.favorite ? 'Unfavorite' : 'Favorite'}
                            className="flex h-6 w-6 items-center justify-center rounded-full text-ink-faint hover:text-signal-500"
                          >
                            <Star size={13} fill={entry.favorite ? 'currentColor' : 'none'} className={entry.favorite ? 'text-signal-500' : ''} />
                          </button>
                          <button
                            onClick={() => onRemove(entry.id)}
                            aria-label="Remove from history"
                            className="flex h-6 w-6 items-center justify-center rounded-full text-ink-faint hover:text-red-500"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {history.some((h) => !h.favorite) && (
              <div className="border-t border-ink/5 px-5 py-3 dark:border-night-border">
                <button
                  onClick={onClearAll}
                  className="text-xs font-medium text-ink-dim hover:text-red-500 dark:text-paper/60"
                >
                  Clear history (keeps favorites)
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
