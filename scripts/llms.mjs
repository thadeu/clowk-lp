// Writes public/llms.txt from lib/products.ts, so the file never drifts from the site.
//
//   node --experimental-strip-types scripts/llms.mjs

import { writeFileSync } from 'node:fs';
import { products, SITE_URL } from '../lib/products.ts';

const lines = [
  '# Clowk',
  '',
  '> Clowk makes small tools: sign-in, search on NDJSON, deploys, background jobs, NFS-e, email and a game to learn English. Each product does one job, and they work well together.',
  '',
  'ndb, voodu and anway run on your own servers. auth, cronota, 1billion and bitspeak are hosted by Clowk.',
  '',
  'Product names are lowercase: auth, ndb, voodu, anway, cronota, 1billion, bitspeak.',
  '',
  '## Products',
  '',
  ...products.map(p => `- [${p.name}](${SITE_URL}/${p.slug}/): ${p.tagline}${p.status ? ` (${p.status.toLowerCase()})` : ''} ${p.summary}`),
  ...products.filter(p => p.noDocs).map(p => `- [${p.name} site](${p.docsUrl})`),
  '',
  '## Docs',
  '',
  ...products
    .filter(p => !p.status && !p.noDocs)
    .flatMap(p => [
      `- [${p.name} docs](${p.docsUrl.startsWith('/') ? SITE_URL + p.docsUrl + '/' : p.docsUrl})`,
      ...(p.llmsUrl ? [`- [${p.name} docs in Markdown, for agents](${p.llmsUrl})`] : []),
    ]),
  `- [auth docs in Markdown, for agents](${SITE_URL}/docs/llms.txt)`,
  `- [auth in depth for agents](${SITE_URL}/llm.txt)`,
  '',
];

writeFileSync(new URL('../public/llms.txt', import.meta.url), lines.join('\n'));

console.log('public/llms.txt', lines.length, 'lines');
