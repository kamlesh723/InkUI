import React from 'react';
import { Box, Text } from 'ink';
import { stripVTControlCharacters } from 'node:util';

export interface TestResult {
  id: string;
  name: string;
  status: 'passed' | 'failed' | 'skipped';
  reason?: string;
}

export interface TestSummaryProps {
  results: readonly TestResult[];
}

function clean(value: string) {
  return stripVTControlCharacters(value).replace(/[\x00-\x1f\x7f-\x9f]/g, ' ');
}

export function TestSummary({ results }: TestSummaryProps) {
  if (!results.length) return <Text>No tests</Text>;
  const failures = results.filter(test => test.status === 'failed');
  const passed = results.filter(test => test.status === 'passed').length;
  const skipped = results.length - passed - failures.length;
  return <Box flexDirection="column">
    <Text bold>{passed} passed · {failures.length} failed · {skipped} skipped</Text>
    {failures.map(test => <Text key={test.id}>
      {clean(test.name)}{test.reason && ' — ' + clean(test.reason)}
    </Text>)}
  </Box>;
}
