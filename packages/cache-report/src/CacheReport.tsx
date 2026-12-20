import React from 'react';
import { Box, Text } from 'ink';

export interface CacheEntry {
  label: string;
  status: 'hit' | 'miss' | 'bypass';
}

export interface CacheReportProps {
  entries: readonly CacheEntry[];
}

export function CacheReport({ entries }: CacheReportProps) {
  if (!entries.length) return <Text>No cache entries</Text>;
  const hits = entries.filter(e => e.status === 'hit').length;
  const lookups = entries.filter(e => e.status !== 'bypass').length;
  const rate = lookups ? hits + '/' + lookups + ' (' + (100 * hits / lookups).toFixed(1) + '%)' : 'N/A';
  return <Box flexDirection="column">
    {entries.map(({ label, status }, i) => <Text key={i}>{label} {status}</Text>)}
    <Text>Hit rate {rate}</Text>
  </Box>;
}
