#!/usr/bin/env node
/**
 * Build-time gallery manifest generator.
 * Scans assets/images/<project>/ for <project>-gallery-NN.(webp|png|jpg|jpeg|avif).
 * The generated JSON is consumed by the project-page carousel at runtime.
 */
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const imagesRoot = path.join(root, 'assets', 'images');
const projects = ['adekem-finance', 'assistask', 'candydaddy', 'instascript', 'projectbist', 'taxbuddy'];
const extensions = new Set(['.webp', '.png', '.jpg', '.jpeg', '.avif']);
const manifest = {};

for (const project of projects) {
  const folder = path.join(imagesRoot, project);
  let files = [];
  if (fs.existsSync(folder)) {
    files = fs.readdirSync(folder, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => {
        const ext = path.extname(name).toLowerCase();
        const match = name.match(new RegExp('^' + project + '-gallery-(\\d+)' + ext.replace('.', '\\.') + '$', 'i'));
        return extensions.has(ext) && match;
      })
      .sort((a, b) => {
        const number = (name) => Number(name.match(/-gallery-(\d+)\./i)?.[1] || 0);
        return number(a) - number(b) || a.localeCompare(b);
      });
  }
  manifest[project] = files.map((name) => `../assets/images/${project}/${name}`);
}

const output = path.join(imagesRoot, 'gallery-manifest.json');
fs.mkdirSync(imagesRoot, { recursive: true });
fs.writeFileSync(output, `${JSON.stringify(manifest, null, 2)}\n`);
const total = Object.values(manifest).reduce((sum, images) => sum + images.length, 0);
console.log(`Generated gallery manifest: ${total} image(s) across ${projects.length} project(s).`);
