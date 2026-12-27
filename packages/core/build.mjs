// Makes the ready-to-use files: one stylesheet, one optional script and the font. Fails if they grow past the budget.
import { build } from 'esbuild';
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { gzipSync } from 'node:zlib';
const at = (p) => new URL(p, import.meta.url);
const path = (p) => at(p).pathname.replace(/^\/([A-Z]:)/i, '$1');
mkdirSync(at('dist/'), { recursive: true });
const { version } = JSON.parse(readFileSync(at('package.json')));
const banner = `/* Ghana Services Design System ${version} | Apache-2.0 */`;
const css = [
  readFileSync(at('../tokens/dist/tokens.css'), 'utf8'),
  readFileSync(at('../font/dist/okoh.css'), 'utf8'),
].join('\n');
// The bundle must start with the layer order, so tokens and font come after it.
await build({ entryPoints: [path('src/css/index.css')], bundle: true, minify: true, write: false, target: ['chrome111', 'safari16.4', 'firefox113'] })
  .then(({ outputFiles }) => build({ stdin: { contents: css, loader: 'css' }, minify: true, write: false, target: ['chrome111', 'safari16.4', 'firefox113'] })
    .then((base) => writeFileSync(at('dist/gs.min.css'), `${banner}\n${base.outputFiles[0].text}${outputFiles[0].text}`)));
await build({ stdin: { contents: "import { enhance } from './src/js/index.js'; export * from './src/js/index.js'; enhance();", resolveDir: path('.') }, bundle: true, minify: true, format: 'esm', banner: { js: banner }, outfile: path('dist/gs.min.js'), target: 'es2022' });
copyFileSync(at('../font/dist/okoh.woff2'), at('dist/okoh.woff2'));
copyFileSync(at('../font/OFL.txt'), at('dist/OFL.txt'));
// Types for TypeScript projects, made from the comments in the code.
rmSync(at('dist/types/'), { recursive: true, force: true });
const tsc = join(dirname(createRequire(import.meta.url).resolve('typescript/package.json')), 'bin/tsc');
execFileSync(process.execPath, [tsc, '-p', path('.')], { stdio: 'inherit' });
const budgets = { 'gs.min.css': 20, 'gs.min.js': 6 };
for (const [file, max] of Object.entries(budgets)) {
  const kb = gzipSync(readFileSync(at(`dist/${file}`))).length / 1024;
  console.log(`${file} ${kb.toFixed(1)} KB gzipped, budget ${max}`);
  if (kb > max) { console.error(`${file} is over budget`); process.exitCode = 1; }
}
const font = readFileSync(at('dist/okoh.woff2')).length / 1024;
console.log(`okoh.woff2 ${font.toFixed(1)} KB, budget 60`);
if (font > 60) process.exitCode = 1;
