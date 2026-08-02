'use client';

import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';

interface Props {
  theme: 'light' | 'dark';
  onToggle: () => void;
}

export default function ThemeToggle({ theme, onToggle }: Props) {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      aria-pressed={isDark}
      className="relative flex h-9 w-16 items-center rounded-full border border-ink/10 bg-paper-dim px-1 transition-colors dark:border-night-border dark:bg-night-raised"
    >
      <motion.span
        layout
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-card dark:bg-night dark:shadow-card-dark"
        style={{ marginLeft: isDark ? '28px' : '0px' }}
      >
        {isDark ? (
          <Moon size={14} className="text-bridge-300" />
        ) : (
          <Sun size={14} className="text-signal-500" />
        )}
      </motion.span>
    </button>
  );
}
