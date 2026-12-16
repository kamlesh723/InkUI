import React from 'react';
import { Box, Text, useInput, useStdin } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface MessageComposerProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  focus?: boolean;
  placeholder?: string;
}

export function MessageComposer({ value, onChange, onSubmit, focus = true, placeholder = 'Write a message' }: MessageComposerProps) {
  const { isRawModeSupported } = useStdin();
  useInput((input, key) => {
    if (key.ctrl && input === 's') {
      if (value.trim()) onSubmit(value);
    } else if (key.backspace || key.delete) {
      onChange(Array.from(value).slice(0, -1).join(''));
    } else if (key.return) {
      onChange(value + '\n');
    } else if (input && !key.ctrl && !key.meta && !key.escape && !key.tab && !key.upArrow && !key.downArrow && !key.leftArrow && !key.rightArrow) {
      const text = stripVTControlCharacters(input).replace(/\r\n?/g, '\n').replace(/[\x00-\x09\x0b-\x1f\x7f]/g, '');
      if (text) onChange(value + text);
    }
  }, { isActive: focus && Boolean(isRawModeSupported) });
  return <Box flexDirection="column">
    <Text>{stripVTControlCharacters(value) || placeholder}</Text>
    {focus && <Text dimColor>Enter newline · Ctrl+S send</Text>}
  </Box>;
}
