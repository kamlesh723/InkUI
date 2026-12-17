import React, { useRef, useState } from 'react';
import { Text, useInput, useStdin } from 'ink';

export interface TagInputProps {
  label: string;
  value: string[];
  onChange: (next: string[]) => void;
  focus?: boolean;
  disabled?: boolean;
}

export function TagInput({
  label, value, onChange, focus = true, disabled = false,
}: TagInputProps) {
  const [draft, setDraft] = useState('');
  // Input events can arrive before Ink refreshes its callback after rendering.
  const pending = useRef('');
  function edit(text: string) {
    pending.current = text;
    setDraft(text);
  }
  const { isRawModeSupported } = useStdin();
  const active = focus && !disabled && Boolean(isRawModeSupported);
  useInput((input, key) => {
    if (key.ctrl || key.meta) return;
    if (key.return || input === ',') {
      const tag = pending.current.trim();
      if (tag && !value.includes(tag)) onChange([...value, tag]);
      edit('');
    } else if (key.backspace || key.delete) {
      if (pending.current) edit(Array.from(pending.current).slice(0, -1).join(''));
      else if (value.length) onChange(value.slice(0, -1));
    } else if (key.escape) {
      edit('');
    } else if (input && !/[\x00-\x1f\x7f]/.test(input)) {
      edit(pending.current + input);
    }
  }, { isActive: active });

  return <Text>{label} {value.map(tag => '[' + tag + ']').join(' ')} {draft}{active && '▏'}</Text>;
}
