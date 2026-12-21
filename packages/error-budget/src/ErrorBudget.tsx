import React from 'react';
import { Text } from 'ink';

export interface ErrorBudgetProps {
  failures: number;
  allowance: number;
}

export function ErrorBudget({ failures, allowance }: ErrorBudgetProps) {
  if (![failures, allowance].every(value => Number.isSafeInteger(value) && value >= 0)) {
    return <Text>Error budget unavailable</Text>;
  }
  const remaining = allowance - failures;
  const summary = remaining < 0 ? Math.abs(remaining) + ' over' : remaining + ' remaining';
  return <Text>Failures {failures}/{allowance} · {summary}</Text>;
}
