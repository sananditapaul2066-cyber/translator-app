'use client';

import { Mic, Square, Trash2 } from 'lucide-react';
import CharacterCounter from './CharacterCounter';

const MAX_CHARS = 5000;

interface Props {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
  onMicToggle: () => void;
  isListening: boolean;
  micSupported: boolean;
  onSubmit: () => void;
}

export default function InputPanel({
  value,
  onChange,
  onClear,
  onMicToggle,
  isListening,
  micSupported,
  onSubmit,
}: Props) {
  return (
    <div className="flex h-full flex-col">
      <textarea
        value={value}
        maxLength={MAX_CHARS}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            onSubmit();
          }
        }}
        placeholder="Type, paste, or speak to translate…"
        aria-label="Text to translate"
        className="h-40 w-full flex-1 resize-none bg-transparent text-lg leading-relaxed text-ink placeholder:text-ink-faint focus:outline-none dark:text-paper sm:h-48"
      />
      <div className="mt-3 flex items-center justify-between border-t border-ink/5 pt-3 dark:border-night-border">
        <div className="flex items-center gap-1">
          {micSupported && (
            <button
              onClick={onMicToggle}
              aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
              aria-pressed={isListening}
              className={`flex h-8 w-8 items-center justify-center rounded-full transition ${
                isListening
                  ? 'bg-red-500 text-white'
                  : 'text-ink-dim hover:bg-paper-dim hover:text-ink dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper'
              }`}
            >
              {isListening ? <Square size={14} /> : <Mic size={16} />}
            </button>
          )}
          <button
            onClick={onClear}
            aria-label="Clear input"
            disabled={!value}
            className="flex h-8 w-8 items-center justify-center rounded-full text-ink-dim transition hover:bg-paper-dim hover:text-ink disabled:opacity-30 dark:text-paper/60 dark:hover:bg-night-raised dark:hover:text-paper"
          >
            <Trash2 size={15} />
          </button>
        </div>
        <CharacterCounter count={value.length} max={MAX_CHARS} />
      </div>
    </div>
  );
}
