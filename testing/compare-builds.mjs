// npm run compare:builds
// Builds both versions in memory (nothing is written to disk) and prints how
// much JavaScript and CSS the browser downloads to open each page.
import { gzipSync } from 'node:zlib';
import { build } from 'vite';

async function bundle(configFile) {
  const { output } = await build({ configFile, logLevel: 'error', build: { write: false } });
  return output;
}

// A chunk also needs every chunk it imports, and their CSS.
function filesFor(output, startChunks) {
  const byName = new Map(output.map((file) => [file.fileName, file]));
  const needed = new Set();
  const visit = (fileName) => {
    if (needed.has(fileName)) return;
    needed.add(fileName);
    const file = byName.get(fileName);
    file.imports?.forEach(visit);
    file.viteMetadata?.importedCss.forEach((css) => needed.add(css));
  };
  startChunks.forEach((chunk) => visit(chunk.fileName));
  return [...needed].map((name) => byName.get(name));
}

const content = (file) => file.code ?? file.source;
const sum = (files, ext, size) =>
  files.filter((f) => f.fileName.endsWith(ext)).reduce((total, f) => total + size(content(f)), 0);
const kb = (bytes) => `${(bytes / 1000).toFixed(1)} kB`;
const row = (label, files) => ({
  Page: label,
  'JS files': files.filter((f) => f.fileName.endsWith('.js')).length,
  JS: kb(sum(files, '.js', (c) => Buffer.byteLength(c))),
  'JS gzip': kb(sum(files, '.js', (c) => gzipSync(c).length)),
  CSS: kb(sum(files, '.css', (c) => Buffer.byteLength(c))),
});

const entryOf = (output) => output.find((f) => f.isEntry);

const original = await bundle('vite.config.js');
console.log('\nOriginal app — every page downloads the same file');
console.table([row('any page', filesFor(original, [entryOf(original)]))]);

const optimized = await bundle('vite.config.optimized.js');
const entry = entryOf(optimized);
const lazyPages = optimized
  .filter((f) => f.isDynamicEntry && /[\\/](pages|dashboard)[\\/][^\\/]+\.jsx$/.test(f.facadeModuleId) && !/Panel\.jsx$/.test(f.facadeModuleId))
  .sort((a, b) => a.name.localeCompare(b.name));

console.log('Optimized app — first visit, opening this page directly');
console.table([
  row('Home', filesFor(optimized, [entry])),
  ...lazyPages.map((page) => row(page.name, filesFor(optimized, [entry, page]))),
]);

const vendor = optimized.find((f) => f.name === 'react-vendor');
if (vendor) {
  console.log(
    `react-vendor is ${kb(gzipSync(vendor.code).length)} (gzip). It stays in the browser cache when only AgriConnect code changes.\n`
  );
}
