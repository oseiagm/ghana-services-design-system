// Copies the built files into the WordPress theme, then packs the theme as a zip people can upload.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { crc32, deflateRawSync } from 'node:zlib';
const at = (p) => new URL(p, import.meta.url);
const theme = at('../packages/wordpress/theme/');
const css = readFileSync(at('../packages/core/dist/gs.min.css'), 'utf8');
writeFileSync(new URL('assets/gs.min.css', theme), css);
// The editor is always light, so the page inside it is too.
writeFileSync(new URL('assets/gs.editor.css', theme), css.replaceAll(/@media\s*\(prefers-color-scheme:\s*dark\)/g, '@media not all'));
copyFileSync(at('../packages/core/dist/gs.min.js'), new URL('assets/gs.min.js', theme));
copyFileSync(at('../packages/core/dist/okoh.woff2'), new URL('assets/okoh.woff2', theme));

const files = readdirSync(theme, { recursive: true, withFileTypes: true }).filter((f) => f.isFile())
  .map((f) => `${f.parentPath}/${f.name}`.replaceAll('\\', '/')).map((full) => [full.slice(full.lastIndexOf('/wordpress/theme/') + 17), readFileSync(full)]).sort(([a], [b]) => (a < b ? -1 : 1));
const parts = []; const index = []; let offset = 0;
for (const [name, data] of files) {
  const path = Buffer.from(`ghana-services/${name}`); const body = deflateRawSync(data, { level: 9 });
  const head = Buffer.alloc(26); // version, flags, method, time, date, crc, sizes, name length
  head.writeUInt16LE(20, 0); head.writeUInt16LE(8, 4); head.writeUInt16LE(0x5c21, 8);
  head.writeUInt32LE(crc32(data), 10); head.writeUInt32LE(body.length, 14); head.writeUInt32LE(data.length, 18); head.writeUInt16LE(path.length, 22);
  parts.push(Buffer.from('PK\x03\x04', 'latin1'), head, path, body);
  const tail = Buffer.alloc(14); tail.writeUInt32LE(offset, 10);
  index.push(Buffer.from('PK\x01\x02\x14\x00', 'latin1'), head, tail, path);
  offset += 30 + path.length + body.length;
}
const list = Buffer.concat(index); const end = Buffer.alloc(22);
end.write('PK\x05\x06', 'latin1'); end.writeUInt16LE(files.length, 8); end.writeUInt16LE(files.length, 10); end.writeUInt32LE(list.length, 12); end.writeUInt32LE(offset, 16);
mkdirSync(at('../apps/docs/public/download/'), { recursive: true });
const zip = Buffer.concat([...parts, list, end]);
writeFileSync(at('../apps/docs/public/download/ghana-services-theme.zip'), zip);
console.log(`WordPress theme: ${files.length} files, ${(zip.length / 1024).toFixed(0)} KB`);
