import React from 'react';
import { Box, Text } from 'ink';

export interface ValidationIssue {
  id: string;
  field: string;
  message: string;
  hint?: string;
}

export interface ValidationSummaryProps {
  issues: readonly ValidationIssue[];
}

export function ValidationSummary({ issues }: ValidationSummaryProps) {
  if (!issues.length) return null;
  return <Box flexDirection="column">
    <Text bold>{issues.length} validation {issues.length === 1 ? 'error' : 'errors'}</Text>
    {issues.map(issue => <Box key={issue.id} flexDirection="column">
      <Text><Text bold>{issue.field}: </Text>{issue.message}</Text>
      {issue.hint && <Text>  {issue.hint}</Text>}
    </Box>)}
  </Box>;
}
