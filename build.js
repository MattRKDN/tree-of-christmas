const fs = require('fs');
const path = require('path');

const page = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');
const cut = page.indexOf('<div class="app">');
if (cut < 0) throw new Error('index.html has no app container');
const head = page.slice(0, cut).replace(/<meta name="claude:[^>]*>\s*/g, '');
const out = [
  '<!doctype html>',
  '<html lang="en">',
  '<head>',
  '<meta charset="utf-8">',
  '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">',
  '<meta name="description" content="Design your own Christmas tree, wrap presents and build a toy train to go round it.">',
  '<meta name="theme-color" content="#131739">',
  head.trim(),
  '</head>',
  '<body>',
  page.slice(cut).trim(),
  '</body>',
  '</html>',
  ''
].join('\n');
fs.mkdirSync(path.join(__dirname, 'docs'), { recursive: true });
fs.writeFileSync(path.join(__dirname, 'docs', 'index.html'), out);
console.log('Wrote docs/index.html');
