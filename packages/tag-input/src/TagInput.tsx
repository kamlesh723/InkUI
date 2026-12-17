import React, { useState } from 'react';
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
  const { isRawModeSupported } = useStdin();
  const active = focus && !disabled && Boolean(isRawModeSupported);
  useInput((input, key) => {
    if (key.ctrl || key.meta) return;
    if (key.return || input === ',') {
      const tag = draft.trim();
      if (tag && !value.includes(tag)) onChange([...value, tag]);
      setDraft('');
    } else if (key.backspace || key.delete) {
      if (draft) setDraft(text => Array.from(text).slice(0, -1).join(''));
      else if (value.length) onChange(value.slice(0, -1));
    } else if (key.escape) {
      setDraft('');
    } else if (input && !/[\x00-\x1f\x7f]/.test(input)) {
      setDraft(text => text + input);
    }
  }, { isActive: active });

  return <Text>{label} {value.map(tag => '[' + tag + ']').join(' ')} {draft}{active && '▏'}</Text>;
}
