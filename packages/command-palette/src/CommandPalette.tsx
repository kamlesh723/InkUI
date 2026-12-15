import React, { useState } from 'react';
import { Box, Text, useInput } from 'ink';
import { darkTheme, type InkUITheme } from '@inkui-cli/core';

export interface PaletteCommand {
  id: string;
  label: string;
  keywords?: readonly string[];
  shortcut?: string;
  disabled?: boolean;
}

export interface CommandPaletteProps {
  commands: readonly PaletteCommand[];
  onSelect: (command: PaletteCommand) => void;
  onCancel: () => void;
  focus?: boolean;
  maxVisible?: number;
  theme?: InkUITheme;
}

function matches(text: string, query: string) {
  let index = 0;
  for (const char of text.toLowerCase()) {
    if (char === query[index]) index++;
  }
  return index === query.length;
}

export function CommandPalette({ commands, onSelect, onCancel, focus = true, maxVisible = 6, theme = darkTheme }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [cursor, setCursor] = useState(0);
  const rows = commands.filter(command => [command.label, ...(command.keywords ?? [])]
    .some(text => matches(text, query.trim().toLowerCase())));
  const enabled = rows.filter(command => !command.disabled);
  const selected = enabled[Math.min(cursor, enabled.length - 1)];
  const height = Number.isFinite(maxVisible) ? Math.max(1, Math.floor(maxVisible)) : 6;
  const start = Math.max(0, rows.indexOf(selected) - height + 1);

  useInput((input, key) => {
    if (key.escape) return onCancel();
    if (key.return) {
      if (selected) onSelect(selected);
      return;
    }
    if (key.downArrow || key.upArrow) {
      setCursor(Math.max(0, Math.min(enabled.length - 1, enabled.indexOf(selected) + (key.downArrow ? 1 : -1))));
      return;
    }
    if (key.backspace || key.delete) setQuery(value => Array.from(value).slice(0, -1).join(''));
    else if (input && !key.ctrl && !key.meta && !/[\x00-\x1f\x7f]/.test(input)) setQuery(value => value + input);
    else return;
    setCursor(0);
  }, { isActive: focus });

  return <Box flexDirection="column">
    <Text bold>Commands: {query || 'Search actions'}</Text>
    {rows.slice(start, start + height).map(command => <Text key={command.id}
      color={command === selected ? theme.colors.primary : undefined} dimColor={command.disabled}>
      {command === selected ? '> ' : '  '}{command.label}{command.shortcut && '  ' + command.shortcut}{command.disabled && ' (disabled)'}
    </Text>)}
    {!rows.length && <Text>No matching commands</Text>}
    <Text dimColor>Up/Down select · Enter run · Esc close</Text>
  </Box>;
}
