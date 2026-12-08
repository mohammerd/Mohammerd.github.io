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
  expect(prismHtml).not.toMatch(/window\.onload\s*=/);
  expect(prismHtml).toMatch(/DOMContentLoaded/);
});

it('keeps PRISM BREAKER rendering within a mobile performance budget', () => {
  expect(prismHtml).toMatch(/maxDpr: LOW_POWER_DEVICE \? 1\.25 : 1\.75/);
  expect(prismHtml).toMatch(/starCount: LOW_POWER_DEVICE \? 30 : 65/);
  expect(prismHtml).toMatch(/maxParticles: LOW_POWER_DEVICE \? 140 : 360/);
  expect(prismHtml).toMatch(/trailLength: LOW_POWER_DEVICE \? 6 : 12/);
  expect(prismHtml).toMatch(/ctx\.shadowBlur = LOW_POWER_DEVICE \? 0/);
  expect(prismHtml).toMatch(
    /getContext\('2d', \{ alpha: false, desynchronized: true \}\)/,
  );
});

it('does not rewrite the HUD on every PRISM BREAKER animation frame', () => {
  const updateStart = prismHtml.indexOf('function update(rawDt) {');
  const updateEnd = prismHtml.indexOf('function damageBoss(', updateStart);
  expect(updateStart).toBeGreaterThanOrEqual(0);
  expect(updateEnd).toBeGreaterThan(updateStart);

  const updateSource = prismHtml.slice(updateStart, updateEnd);
  const finalStatements = updateSource
    .trimEnd()
    .split('\n')
    .slice(-2)
    .join('\n');

  expect(finalStatements).not.toMatch(/updateHUD\(\)/);
  expect(prismHtml).not.toMatch(/hudLives\.innerHTML\s*=/);
  expect(prismHtml).toMatch(/while \(hudLives\.children\.length < 3\)/);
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
