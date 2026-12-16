import React from 'react';
import { Box, Text } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface BuildArtifact {
  id: string;
  path: string;
  bytes: number;
  budget?: number;
}

export interface ArtifactListProps {
  artifacts: readonly BuildArtifact[];
}

function clean(value: string) {
  return stripVTControlCharacters(value).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ');
}

function valid(bytes: number) {
  return Number.isSafeInteger(bytes) && bytes >= 0;
}

function size(bytes: number) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1048576) return (bytes / 1024).toFixed(1) + ' KiB';
  return (bytes / 1048576).toFixed(1) + ' MiB';
}
export function ArtifactList({ artifacts }: ArtifactListProps) {
  if (!artifacts.length) return <Text>No artifacts</Text>;
  const total = artifacts.reduce((sum, item) => sum + (valid(item.bytes) ? item.bytes : 0), 0);
  return <Box flexDirection="column">
    {artifacts.map(({ id, path, bytes, budget }) => <Text key={id}>
      {clean(path)}  {valid(bytes) ? size(bytes) : 'N/A'}
      {budget !== undefined && valid(budget) && valid(bytes) && bytes > budget && ' · ' + size(bytes - budget) + ' over'}
    </Text>)}
    <Text bold>Total {size(total)}</Text>
  </Box>;
}
