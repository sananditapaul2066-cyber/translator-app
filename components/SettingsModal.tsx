'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

interface Props {
  open: boolean;
  onClose: () => void;
  provider: string;
}

export default function SettingsModal({ open, onClose, provider }: Props) {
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
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-label="Settings"
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-xl2 border border-ink/5 bg-white p-6 shadow-card dark:border-night-border dark:bg-night-raised dark:shadow-card-dark"
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold">Settings</h2>
              <button
                onClick={onClose}
                aria-label="Close settings"
                className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim hover:bg-paper-dim dark:text-paper/60 dark:hover:bg-night"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex flex-col gap-4 text-sm">
              <div>
                <p className="mb-1 font-medium text-ink dark:text-paper">Translation provider</p>
                <p className="rounded-lg bg-paper-dim px-3 py-2 font-mono text-xs text-ink-dim dark:bg-night dark:text-paper/60">
                  {provider}
                </p>
                <p className="mt-1.5 text-xs text-ink-faint">
                  Set NEXT_PUBLIC_TRANSLATE_PROVIDER in your .env.local to switch between
                  &quot;mymemory&quot;, &quot;libretranslate&quot;, and &quot;google&quot;.
                </p>
              </div>

              <div>
                <p className="mb-1 font-medium text-ink dark:text-paper">Keyboard shortcuts</p>
                <div className="flex items-center justify-between rounded-lg bg-paper-dim px-3 py-2 text-xs text-ink-dim dark:bg-night dark:text-paper/60">
                  <span>Translate</span>
                  <span className="font-mono">Ctrl / Cmd + Enter</span>
                </div>
              </div>

              <div>
                <p className="mb-1 font-medium text-ink dark:text-paper">Data</p>
                <p className="text-xs text-ink-faint">
                  History and favorites are stored only in this browser&apos;s local storage —
                  nothing is sent to a server except the text you translate.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
