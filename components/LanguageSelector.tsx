'use client';

import { ChevronDown } from 'lucide-react';
import { LANGUAGES, AUTO_DETECT } from '@/utils/languages';

interface Props {
  value: string;
  onChange: (code: string) => void;
  allowAuto?: boolean;
  label: string;
  detectedName?: string | null;
}

export default function LanguageSelector({
  value,
  onChange,
  allowAuto = false,
  label,
  detectedName,
}: Props) {
  const options = allowAuto ? [AUTO_DETECT, ...LANGUAGES] : LANGUAGES;

  return (
    <div className="relative">
      <label className="sr-only" htmlFor={`lang-${label}`}>
        {label}
      </label>
      <select
        id={`lang-${label}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer appearance-none rounded-full border border-transparent bg-transparent py-1.5 pl-3 pr-7 font-display text-sm font-medium text-ink outline-none transition hover:bg-paper-dim focus-visible:border-bridge-500 dark:text-paper dark:hover:bg-night-raised"
      >
        {options.map((lang) => (
          <option key={lang.code} value={lang.code} className="text-ink dark:bg-night-raised">
            {lang.name}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        className="pointer-events-none absolute right-1.5 top-1/2 -translate-y-1/2 text-ink-faint"
      />
      {value === 'auto' && detectedName && (
        <span className="absolute -bottom-4 left-3 whitespace-nowrap font-mono text-[10px] uppercase tracking-wide text-bridge-600 dark:text-bridge-300">
          Detected: {detectedName}
        </span>
      )}
    </div>
  );
}
