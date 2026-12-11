import React, { useEffect, useState } from 'react';
import { Box, Text, render, useApp, useInput, useStdin } from 'ink';
import { LogView, type LogEntry, type LogLevel } from '../src/index.js';

const buildOutput: { level: LogLevel; message: string }[] = [
  { level: 'info', message: 'Resolving workspace dependencies' },
  { level: 'debug', message: 'Restored package manager cache' },
  { level: 'info', message: 'Building component bundles' },
  { level: 'warn', message: 'Docs examples will use fallback fonts' },
  { level: 'success', message: 'Component bundles built' },
  { level: 'info', message: 'Running the test suite' },
  { level: 'error', message: 'Terminal snapshot changed on Windows' },
  { level: 'info', message: 'Retrying terminal snapshot test' },
  { level: 'success', message: 'All tests passed' },
];
const limit = 50;

function Demo() {
  const { exit } = useApp();
  const interactive = useStdin().isRawModeSupported === true;
  const [entries, setEntries] = useState<LogEntry[]>([]);

  useInput(input => {
    if (input === 'q') exit();
  }, { isActive: interactive });

  useEffect(() => {
    let id = 0;
    const timer = setInterval(() => {
      const entry = { ...buildOutput[id % buildOutput.length], id };
      id += 1;
      setEntries(previous => [...previous.slice(1 - limit), entry]);
      if (!interactive && id === buildOutput.length) clearInterval(timer);
    }, 450);
    return () => clearInterval(timer);
  }, [interactive]);

  useEffect(() => {
    if (!interactive && entries.length === buildOutput.length) exit();
  }, [entries.length, exit, interactive]);

  return (
    <Box flexDirection="column">
      <Text bold>Workspace build</Text>
      <LogView entries={entries} height={5} maxEntries={limit} />
      {interactive && <Text dimColor>Press q to quit</Text>}
    </Box>
  );
}

await render(<Demo />).waitUntilExit();
