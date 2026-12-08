import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

const games = [
  { name: 'PRISM BREAKER: Overdrive', file: 'prism-breaker.html' },
  { name: 'Ludo Royale', file: 'ludo-royale.html' },
];

const prismHtml = readFileSync(
  join(process.cwd(), 'public', 'games', 'prism-breaker.html'),
  'utf8',
);

it('starts PRISM BREAKER when the DOM is ready, without waiting for remote assets', () => {
  expect(prismHtml).not.toMatch(/window\\.onload\\s*=/);
  expect(prismHtml).toMatch(/DOMContentLoaded/);
});

describe.each(games)('$name loading behaviour', ({ file }) => {
  const html = readFileSync(
    join(process.cwd(), 'public', 'games', file),
    'utf8',
  );

  it('does not block HTML parsing on third-party scripts', () => {
    const scriptTags = html.match(/<script\b[^>]*>/gi) ?? [];
    const externalScripts = scriptTags.filter((tag) =>
      /\bsrc=["']https?:\/\//i.test(tag),
    );

    expect(externalScripts.length).toBeGreaterThan(0);
    expect(
      externalScripts.every((tag) => /\b(?:async|defer)\b/i.test(tag)),
    ).toBe(true);
  });

  it('loads remote fonts without blocking the first paint', () => {
    const linkTags = html.match(/<link\b[^>]*>/gi) ?? [];
    const fontStylesheets = linkTags.filter(
      (tag) =>
        /\brel=["']stylesheet["']/i.test(tag) &&
        /\bhref=["']https:\/\/fonts\.googleapis\.com/i.test(tag),
    );

    expect(fontStylesheets).toHaveLength(1);
    expect(fontStylesheets[0]).toMatch(/\bmedia=["']print["']/i);
    expect(fontStylesheets[0]).toMatch(/\bonload=["']this\.media='all'["']/i);
  });
});
