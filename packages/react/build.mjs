// Turns each file into plain JavaScript on its own, so 'use client' stays where it was written, then makes the types.
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { globSync, rmSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url));
rmSync(join(here, 'dist'), { recursive: true, force: true });
await build({ entryPoints: globSync('src/*.{ts,tsx}', { cwd: here }).map((f) => join(here, f)), outdir: join(here, 'dist'), format: 'esm', target: 'es2022', jsx: 'automatic', logLevel: 'warning' });
const tsc = join(dirname(createRequire(import.meta.url).resolve('typescript/package.json')), 'bin/tsc');
execFileSync(process.execPath, [tsc, '-p', here], { stdio: 'inherit' });
