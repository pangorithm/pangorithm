'use strict';

// Run from the profile repository root; stdout is the complete static HTML.
const { readFileSync } = require('node:fs');
const { resolve } = require('node:path');

const root = resolve(__dirname, '..');
const markedPath = process.argv[2]
  ? resolve(process.argv[2])
  : resolve(root, '../resume-nextjs/node_modules/marked');
const marked = require(markedPath);
const renderer = new marked.Renderer();
const renderLink = renderer.link;
renderer.link = function (href, title, text) {
  const destination = href === 'https://resume.pangorithm.xyz/resume/' ? '/resume/' : href;
  return renderLink.call(this, destination, title, text);
};

const markdown = readFileSync(resolve(root, 'README.md'), 'utf8');
const css = readFileSync(resolve(__dirname, 'style.css'), 'utf8');
const content = marked(markdown, { gfm: true, renderer });
process.stdout.write(`<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <title>방현석 · pangorithm | DevOps 엔지니어</title>
  <link rel="canonical" href="https://resume.pangorithm.xyz/">
  <style>${css}</style>
</head>
<body>
  <main>
${content}  </main>
</body>
</html>
`);
