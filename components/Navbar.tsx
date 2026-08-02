'use client';

import { History, Settings, Languages } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

interface Props {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
}

export default function Navbar({ theme, onToggleTheme, onOpenHistory, onOpenSettings }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-ink/5 bg-paper/80 backdrop-blur-md dark:border-night-border dark:bg-night/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-bridge-500 text-white">
            <Languages size={18} strokeWidth={2.25} />
          </span>
          <div className="leading-tight">
            <p className="font-display text-lg font-bold tracking-tight">Bridge</p>
            <p className="hidden text-[11px] font-mono uppercase tracking-widest text-ink-dim dark:text-paper/50 sm:block">
              AI Translator
            </p>
          </div>
        </div>

        <nav className="flex items-center gap-1.5 sm:gap-2.5" aria-label="Utility">
          <button
            onClick={onOpenHistory}
            aria-label="Open translation history"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
          >
            <History size={18} />
          </button>
          <button
            onClick={onOpenSettings}
            aria-label="Open settings"
            className="flex h-9 w-9 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
          >
            <Settings size={18} />
          </button>
          <div className="ml-1 h-6 w-px bg-ink/10 dark:bg-night-border" />
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </nav>
      </div>
    </header>
  );
}
