import React from 'react';
import { Box, Text } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface CoverageEntry {
  id: string;
  path: string;
  covered: number;
  total: number;
  target?: number;
}

export interface CoverageReportProps {
  entries: readonly CoverageEntry[];
}

function clean(value: string) {
  return stripVTControlCharacters(value).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ');
}

export function CoverageReport({ entries }: CoverageReportProps) {
  if (!entries.length) return <Text>No coverage data</Text>;
  return <Box flexDirection="column">
    {entries.map(({ id, path, covered, total, target }) => {
      const valid = Number.isSafeInteger(total) && Number.isSafeInteger(covered)
        && total > 0 && covered >= 0 && covered <= total;
      const percent = covered / total * 100;
      const showTarget = target !== undefined && target >= 0 && target <= 100;
      return <Text key={id}>
        {clean(path)}  {valid ? percent.toFixed(1) + '%' : 'N/A'}
        {valid && showTarget && (percent < target ? ' below ' : ' meets ') + target + '%'}
      </Text>;
    })}
  </Box>;
}
