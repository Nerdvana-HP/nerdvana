import { appendFile } from 'node:fs/promises';

// Netlify sets CONTEXT to production, branch-deploy, deploy-preview, or dev.
// Apply this only to non-production Netlify builds, keeping production indexable.
if (process.env.NETLIFY === 'true' && process.env.CONTEXT && process.env.CONTEXT !== 'production') {
  await appendFile(new URL('../dist/_headers', import.meta.url), '\n/*\n  X-Robots-Tag: noindex\n');
}
