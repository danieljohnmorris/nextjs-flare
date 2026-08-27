import { copyFileSync } from 'node:fs';
import { build } from 'esbuild';

await build({
  entryPoints: ['src/main.ts'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: 'es2022',
  outfile: 'dist/index.js',
  loader: { '.wgsl': 'text' },
  legalComments: 'none',
  logLevel: 'info',
});

copyFileSync('index.html', 'dist/index.html');
