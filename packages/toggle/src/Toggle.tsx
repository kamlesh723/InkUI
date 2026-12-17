import React from 'react';
import { Text, useInput, useStdin } from 'ink';

export interface ToggleProps {
  label: string;
  value: boolean;
  onChange: (next: boolean) => void;
  focus?: boolean;
  disabled?: boolean;
}

export function Toggle({
  label, value, onChange, focus = true, disabled = false,
}: ToggleProps) {
  const { isRawModeSupported } = useStdin();
  const active = focus && !disabled && Boolean(isRawModeSupported);
  useInput((input, key) => {
    if (key.ctrl || key.meta) return;
    if (input === ' ' || key.return) onChange(!value);
  }, { isActive: active });

  return <Text>{label} <Text bold={active}>{value ? '[x] On' : '[ ] Off'}</Text></Text>;
}
