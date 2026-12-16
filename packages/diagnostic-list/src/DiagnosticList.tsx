import React from 'react';
import { Box, Text } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface Diagnostic {
  id: string;
  path: string;
  line: number;
  column?: number;
  severity: 'error' | 'warning' | 'info';
  message: string;
}

export interface DiagnosticListProps {
  diagnostics: readonly Diagnostic[];
}

function clean(value: string) {
  return stripVTControlCharacters(value).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ');
}

export function DiagnosticList({ diagnostics }: DiagnosticListProps) {
  if (!diagnostics.length) return <Text>No diagnostics</Text>;
  const groups = new Map<string, Diagnostic[]>();
  for (const item of diagnostics) {
    const group = groups.get(item.path);
    if (group) group.push(item);
    else groups.set(item.path, [item]);
  }
  return <Box flexDirection="column">
    {Array.from(groups, ([path, items]) => <Box key={path} flexDirection="column">
      <Text bold>{clean(path)}</Text>
      {items.map(item => <Text key={item.id}>
        {item.line}{item.column !== undefined && ':' + item.column} {item.severity}  {clean(item.message)}
      </Text>)}
    </Box>)}
  </Box>;
}
