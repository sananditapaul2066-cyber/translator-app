'use client';

import { motion } from 'framer-motion';
import { ArrowLeftRight } from 'lucide-react';

interface Props {
  onSwap: () => void;
  disabled?: boolean;
}

/**
 * The signature interaction of the app: swapping languages spins the
 * connecting glyph a full turn, visualising the "bridge" between the two
 * sides — the one moment of real motion in an otherwise quiet UI.
 */
export default function SwapButton({ onSwap, disabled }: Props) {
  return (
    <motion.button
      onClick={onSwap}
      disabled={disabled}
      whileTap={{ rotate: 180 }}
      transition={{ type: 'spring', stiffness: 300, damping: 18 }}
      aria-label="Swap source and target languages"
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink/10 bg-white text-bridge-600 shadow-card transition hover:border-bridge-500 hover:text-bridge-500 disabled:opacity-40 dark:border-night-border dark:bg-night-raised dark:text-bridge-300 dark:shadow-card-dark"
    >
      <ArrowLeftRight size={15} strokeWidth={2.25} />
    </motion.button>
  );
}
