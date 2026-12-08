import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

const games = [
  { name: 'PRISM BREAKER: Overdrive', file: 'prism-breaker.html' },
  { name: 'Ludo Royale', file: 'ludo-royale.html' },
];

describe.each(games)('$name loading behaviour', ({ file }) => {
  const html = readFileSync(join(process.cwd(), 'public', 'games', file), 'utf8');

  it('does not block HTML parsing on third-party scripts', () => {
    const externalScripts =
      html.match(/<script\\b(?=[^>]*\\bsrc=["']https?:\\/\\/)[^>]*>/gi) ?? [];

    expect(externalScripts.length).toBeGreaterThan(0);
    expect(externalScripts.every((tag) => /\\b(?:async|defer)\\b/i.test(tag))).toBe(
      true,
    );
  });

  it('loads remote fonts without blocking the first paint', () => {
    const fontStylesheet = html.match(
      /<link\\b(?=[^>]*\\brel=["']stylesheet["'])(?=[^>]*\\bhref=["']https:\\/\\/fonts\\.googleapis\\.com)[^>]*>/i,
    )?.[0];

    expect(fontStylesheet).toBeDefined();
    expect(fontStylesheet).toMatch(/\\bmedia=["']print["']/i);
    expect(fontStylesheet).toMatch(/\\bonload=["']this\\.media='all'["']/i);
  });
});
