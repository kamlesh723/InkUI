import React from 'react';
import { Text, useInput, useStdin } from 'ink';

export interface SegmentedControlProps {
  options: readonly string[];
  value: string;
  onChange: (next: string) => void;
  focus?: boolean;
  disabled?: boolean;
}

export function SegmentedControl({
  options, value, onChange, focus = true, disabled = false,
}: SegmentedControlProps) {
  const { isRawModeSupported } = useStdin();
  const active = focus && !disabled && Boolean(isRawModeSupported);
  useInput((input, key) => {
    if (key.ctrl || key.meta) return;
    if (!options.length || (!key.leftArrow && !key.rightArrow)) return;
    const index = options.indexOf(value);
    const next = index < 0 ? 0 : (index + (key.leftArrow ? options.length - 1 : 1)) % options.length;
    if (options[next] !== value) onChange(options[next]);
  }, { isActive: active });

  return <Text>{options.length ? options.map(option =>
    <Text key={option} bold={option === value}>{option === value ? '[' + option + ']' : ' ' + option + ' '}</Text>
  ) : 'No options'}</Text>;
}
