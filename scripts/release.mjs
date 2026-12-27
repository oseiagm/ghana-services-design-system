// Checks the packages, and puts them on npm.
//   pnpm release:check   do everything except publish
//   pnpm release         publish. Run "npm login" first. pnpm skips any version that is already there.
import { execFileSync, execSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const packages = ['tokens', 'font', 'core', 'astro', 'react'];
const run = (command, options) => execSync(command, { stdio: 'inherit', ...options });
const out = mkdtempSync(join(tmpdir(), 'gs-release-'));
const wrong = [];
try {
  run('pnpm build');
  run('pnpm test:unit');
  const { version } = JSON.parse(readFileSync('packages/core/package.json', 'utf8'));
  for (const name of packages) {
    run(`pnpm pack --pack-destination "${out}"`, { cwd: `packages/${name}`, stdio: 'ignore' });
    const file = readdirSync(out).find((f) => f.startsWith(`ghana-services-${name}-`));
    // Run inside the folder, as tar reads C: in a Windows path as another computer.
    const tar = (...rest) => execFileSync('tar', [...rest], { cwd: out, encoding: 'utf8' });
    const files = tar('-tzf', file).trim().split(/\r?\n/).map((f) => f.replace('package/', ''));
    const about = JSON.parse(tar('-xzOf', file, 'package/package.json'));
    const say = (problem) => wrong.push(`${name}: ${problem}`);
    if (about.version !== version) say(`is version ${about.version}, but core is ${version}`);
    if (JSON.stringify(about).includes('workspace:')) say('still points to the workspace');
    if (!files.includes('README.md')) say('has no README');
    if (!files.includes(name === 'font' ? 'OFL.txt' : 'LICENSE')) say('has no licence');
    // Everything the package offers must be inside it.
    const paths = JSON.stringify(about.exports).match(/\.\/[^"]+/g).filter((p) => /\.\w+$/.test(p) && !p.includes('*'));
    for (const p of new Set(paths.map((x) => x.slice(2)))) if (!files.includes(p) && !Object.keys(about.exports).includes(`./${p}`)) say(`${p} is missing`);
    console.log(`${about.name} ${about.version}: ${files.length} files`);
  }
  if (wrong.length) throw new Error(wrong.join('\n'));
  if (process.argv.includes('--publish')) run(`pnpm -r ${packages.map((n) => `--filter ./packages/${n}`).join(' ')} publish`);
  else console.log('\nReady. Nothing was published. To publish: npm login, then pnpm release');
} catch (error) {
  console.error(`\nStopped. ${error.message}`);
  process.exitCode = 1;
} finally { rmSync(out, { recursive: true, force: true }); }
