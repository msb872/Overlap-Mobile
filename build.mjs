import { mkdirSync, copyFileSync } from 'node:fs';
import { build } from 'esbuild';

mkdirSync('www', { recursive: true });
for (const file of ['index.html', 'script.js', 'style.css']) {
  copyFileSync(file, `www/${file}`);
}
const indexPath = 'www/index.html';
import { readFileSync, writeFileSync } from 'node:fs';
const html = readFileSync(indexPath, 'utf8').replace(
  '<script src="script.js"></script>',
  '<script src="script.js"></script>\n  <script src="native-plugins.js"></script>'
);
writeFileSync(indexPath, html);

await build({
  entryPoints: ['native-plugins.js'],
  bundle: true,
  platform: 'browser',
  target: ['es2020'],
  outfile: 'www/native-plugins.js'
});

// Rebuild trigger: ensure the native plugin bundle is included in Android builds.
