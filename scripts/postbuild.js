#!/usr/bin/env node
/**
 * Post-build step for custom files not managed by Jakefile.js.
 * Copies them into ./build/ alongside the jake output.
 * Runs automatically via the npm `postbuild` lifecycle hook.
 */

const fs   = require('fs');
const path = require('path');

const root  = path.resolve(__dirname, '..');
const build = path.join(root, 'build');

const customFiles = [
    'index.html',
    '.htaccess',
    'php/connector.php',
    'css/nord-dark.json',
    'css/nord-dark.css',
];

console.log('post-build: copying custom files to build/...');

let ok = true;
for (const file of customFiles) {
    const src = path.join(root, file);
    const dst = path.join(build, file);

    if (!fs.existsSync(src)) {
        console.error('  ✗ MISSING: ' + file);
        ok = false;
        continue;
    }

    fs.mkdirSync(path.dirname(dst), { recursive: true });
    fs.copyFileSync(src, dst);
    console.log('  ✓ ' + file);
}

if (!ok) {
    console.error('post-build: one or more custom files are missing.');
    process.exit(1);
}

console.log('post-build: done.');
