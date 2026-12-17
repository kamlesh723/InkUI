import React from 'react';
import { Text, useInput, useStdin } from 'ink';

export interface NumberStepperProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (next: number) => void;
  focus?: boolean;
  disabled?: boolean;
}

export function NumberStepper({
  label, min, max, step = 1, value, onChange, focus = true, disabled = false,
}: NumberStepperProps) {
  const { isRawModeSupported } = useStdin();
  const active = focus && !disabled && Boolean(isRawModeSupported);
  useInput((input, key) => {
    if (key.ctrl || key.meta) return;
    if (!key.upArrow && !key.downArrow) return;
    if (![value, min, max, step].every(Number.isSafeInteger) || min > max || step <= 0) return;
    const next = Math.max(min, Math.min(max, value + (key.upArrow ? step : -step)));
    if (next !== value) onChange(next);
  }, { isActive: active });

  return <Text>{label} <Text bold={active}>{value}</Text> ({min}–{max})</Text>;
}
