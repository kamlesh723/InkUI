import React, { useState, useEffect } from 'react';
import { Box, Text, useApp } from 'ink';
import { Spinner } from '@inkui-cli/spinner';
import { Badge } from '@inkui-cli/badge';
import { darkTheme } from '@inkui-cli/core';
import { copyFile, mkdir } from 'node:fs/promises';
import { constants } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { REGISTRY, componentNames, pkgSrcDir } from '../registry.js';

interface FileResult {
  name: string;
  status: 'written' | 'kept' | 'failed';
  error?: string;
}

interface ComponentResult {
  component: string;
  destDir: string;
  files: FileResult[];
  skipped?: string; // reason if not attempted
  peerDeps?: string[]; // npm packages user must install
}

async function copyComponent(
  componentName: string,
  cwd: string,
  overwrite: boolean,
): Promise<ComponentResult> {
  const entry   = REGISTRY[componentName];
  const uiDir   = join(cwd, 'components', 'ui');
  const destDir = join(uiDir, componentName);

  if (!Object.hasOwn(REGISTRY, componentName)) {
    return {
      component: componentName,
      destDir,
      files: [],
      skipped: `unknown component "${componentName}"`,
    };
  }

  const srcDir = pkgSrcDir(componentName);

  try {
    await mkdir(destDir, { recursive: true });
    // Keep existing shared themes, even when replacing component files.
    await copyFile(join(dirname(srcDir), '_core.ts'), join(uiDir, '_core.ts'), constants.COPYFILE_EXCL)
      .catch((err: NodeJS.ErrnoException) => {
        if (err.code !== 'EEXIST') throw err;
      });
  } catch (err) {
    return {
      component: componentName,
      destDir,
      files: [],
      skipped: err instanceof Error ? err.message : String(err),
    };
  }

  const files: FileResult[] = await Promise.all(
    entry.files.map(async (filename) => {
      try {
        await copyFile(
          join(srcDir, filename),
          join(destDir, filename),
          overwrite ? 0 : constants.COPYFILE_EXCL,
        );
        return { name: filename, status: 'written' };
      } catch (err) {
        if (!overwrite && (err as NodeJS.ErrnoException).code === 'EEXIST') {
          return { name: filename, status: 'kept' };
        }
        return {
          name: filename,
          status: 'failed',
          error: err instanceof Error ? err.message : String(err),
        };
      }
    }),
  );

  return {
    component: componentName,
    destDir,
    files,
    peerDeps: entry.peerDeps,
  };
}

// ─── component result display ────────────────────────────────────────────────

function toRelDisplay(absPath: string): string {
  return './' + relative(process.cwd(), absPath).replace(/\\/g, '/');
}

const ResultBlock: React.FC<{ result: ComponentResult }> = ({ result }) => {
  const relDest = toRelDisplay(result.destDir);

  if (result.skipped) {
    return (
      <Box gap={1}>
        <Badge variant="warning" theme={darkTheme}>skip</Badge>
        <Text>{result.component}</Text>
        <Text dimColor>— {result.skipped}</Text>
      </Box>
    );
  }

  const allOk = result.files.every((f) => f.status !== 'failed');

  return (
    <Box flexDirection="column">
      <Box gap={1}>
        <Badge variant={allOk ? 'success' : 'error'} theme={darkTheme}>
          {allOk ? ' ok ' : 'fail'}
        </Badge>
        <Text bold>{result.component}</Text>
        <Text dimColor>→ {relDest}</Text>
      </Box>
      {result.files.map((f) => (
        <Box key={f.name} gap={1} marginLeft={2}>
          <Text>{f.name}</Text>
          {f.status === 'kept' ? <Text dimColor>kept existing file</Text> : null}
          {f.status === 'written' ? <Text color={darkTheme.colors.success}>✔</Text> : null}
          {f.error ? <Text color={darkTheme.colors.error}>{f.error}</Text> : null}
        </Box>
      ))}
    </Box>
  );
};

// ─── add command ─────────────────────────────────────────────────────────────

export interface AddCommandProps {
  /** Component names or '--all' */
  targets: string[];
  overwrite: boolean;
}

type Phase = 'running' | 'done';

export const AddCommand: React.FC<AddCommandProps> = ({ targets, overwrite }) => {
  const { exit } = useApp();
  const [phase, setPhase]     = useState<Phase>('running');
  const [results, setResults] = useState<ComponentResult[]>([]);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const names = targets.includes('--all') ? componentNames : [...new Set(targets)];

    (async () => {
      const out: ComponentResult[] = [];
      for (const name of names) {
        setCurrent(name);
        const res = await copyComponent(name, process.cwd(), overwrite);
        out.push(res);
      }
      if (out.some((r) => r.skipped || r.files.some((f) => f.status === 'failed'))) {
        process.exitCode = 1;
      }
      setResults(out);
      setPhase('done');
    })();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (phase !== 'done') return;
    const t = setTimeout(() => exit(), 120);
    return () => clearTimeout(t);
  }, [phase, exit]);

  const totalFiles = results.reduce((s, r) => s + r.files.filter((f) => f.status === 'written').length, 0);
  const failed = results.some((r) => r.skipped || r.files.some((f) => f.status === 'failed'));

  return (
    <Box flexDirection="column" gap={1}>
      <Box gap={2}>
        <Text bold>InkUI</Text>
        <Badge variant="info" theme={darkTheme}>add</Badge>
      </Box>

      {phase === 'running' ? (
        <Box gap={1}>
          <Spinner type="dots" theme={darkTheme} />
          <Text dimColor>Adding {current}…</Text>
        </Box>
      ) : null}

      {results.map((r) => (
        <ResultBlock key={r.component} result={r} />
      ))}

      {phase === 'done' ? (
        <Box flexDirection="column" marginTop={1}>
          <Text color={failed ? darkTheme.colors.error : darkTheme.colors.success}>
            {failed ? 'Completed with errors' : 'Done'} — {totalFiles} component file{totalFiles !== 1 ? 's' : ''} written
          </Text>
          {results
            .filter((r) => !r.skipped && r.files.every((f) => f.status !== 'failed'))
            .map((r) => (
              <Text key={r.component} dimColor>
                {'  '}import {'{ … }'} from &apos;{toRelDisplay(r.destDir)}&apos;
              </Text>
            ))}
          {results
            .filter((r) => r.peerDeps && r.peerDeps.length > 0 && !r.skipped)
            .map((r) => (
              <Text key={r.component} color={darkTheme.colors.warning}>
                {'  '}⚠  {r.component} requires: npm install {r.peerDeps!.join(' ')}
              </Text>
            ))}
        </Box>
      ) : null}
    </Box>
  );
};
