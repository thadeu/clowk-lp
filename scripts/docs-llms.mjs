// Writes public/docs/llms.txt: every English docs page in one Markdown file, for AI agents.
//
//   node scripts/docs-llms.mjs

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const ROOT = new URL('../content/docs/', import.meta.url);
const SITE = 'https://clowk.in/docs';
const SECTIONS = ['quickstart', 'integrations', 'sdks', 'authentication', 'concepts', 'api', 'reference'];

function parse(path) {
  const raw = readFileSync(new URL(path, ROOT), 'utf8');
  const match = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  const front = match?.[1] ?? '';
  const field = (name) => front.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, 'm'))?.[1] ?? '';

  return { title: field('title'), description: field('description'), body: raw.slice(match?.[0].length ?? 0).trim() };
}

function page(path, url) {
  const { title, description, body } = parse(path);

  return [`# ${title}`, '', `URL: ${url}`, '', ...(description ? [`> ${description}`, ''] : []), body, ''].join('\n');
}

const header = [
  '# Clowk auth docs',
  '',
  '> Clowk is an authentication broker. Your app sends the user to Clowk, Clowk runs the OAuth dance (Google, GitHub, X, Apple, magic link, email and password) and sends the user back with a signed JWT. Your app keeps its own screens.',
  '',
  'This file holds every page of https://clowk.in/docs in one place, for AI coding agents.',
  'To add sign-in to an app, read the Quickstart for its framework first, then the Integration and SDK pages of the same framework.',
  '',
  'Keys: the publishable key (pk_live_... or pk_test_...) is public. Rails and React apps need only the publishable key. The Next.js middleware, Express and Hono also need the secret key (sk_...) to verify the JWT: keep it on the server, never in client code.',
  '',
].join('\n');

const pages = [page('index.mdx', `${SITE}/`)];

for (const section of SECTIONS) {
  const meta = JSON.parse(readFileSync(new URL(`${section}/meta.json`, ROOT), 'utf8'));

  for (const slug of meta.pages) {
    pages.push(page(`${section}/${slug}.mdx`, `${SITE}/${section}/${slug}/`));
  }
}

const out = new URL('../public/docs/llms.txt', import.meta.url);

mkdirSync(new URL('.', out), { recursive: true });
writeFileSync(out, [header, ...pages].join('\n---\n\n'));

console.log('public/docs/llms.txt', pages.length, 'pages');
