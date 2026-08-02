interface Props {
  count: number;
  max?: number;
}

export default function CharacterCounter({ count, max = 5000 }: Props) {
  const nearLimit = count > max * 0.9;
  return (
    <span
      className={`font-mono text-[11px] tabular-nums ${
        nearLimit ? 'text-signal-600' : 'text-ink-faint'
      }`}
    >
      {count.toLocaleString()} / {max.toLocaleString()}
    </span>
  );
}
