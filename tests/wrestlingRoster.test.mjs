// Data-integrity + privacy guard for the BRHS Wrestling hub roster (2026-12-09).
// Runs in `npm test` (and so in ship-website.command): a bad edit to
// lib/wrestlingRoster.js stops the deploy instead of reaching production.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  WRESTLERS_2026_27, STATISTICIANS_2026_27, PORTRAIT_SLUGS, LEVELS, TEAMS, GRADE_ORDER, ROSTER_AS_OF,
} from '../lib/wrestlingRoster.js';
import { slugifyPlayerName } from '../lib/players.js';

const NAME = /^[A-Za-zÀ-ÿ' .-]+$/;

test('wrestler rows carry only published roster fields (privacy)', () => {
  const allowed = new Set(['first', 'last', 'grade', 'team', 'level']);
  for (const p of WRESTLERS_2026_27) {
    for (const k of Object.keys(p)) assert.ok(allowed.has(k), `field "${k}" not allowed on ${p.first} ${p.last}`);
    assert.match(p.first, NAME); assert.match(p.last, NAME);
    assert.ok(!/\s/.test(p.first.trim()), `first name should not carry a middle name: ${p.first}`);
    assert.ok(GRADE_ORDER.includes(p.grade), `bad grade ${p.grade}`);
    assert.ok(TEAMS.includes(p.team), `bad team ${p.team}`);
    assert.ok(LEVELS.includes(p.level), `bad level ${p.level}`);
  }
});

test('statistician rows carry only name + grade', () => {
  const allowed = new Set(['first', 'last', 'grade']);
  for (const p of STATISTICIANS_2026_27) {
    for (const k of Object.keys(p)) assert.ok(allowed.has(k), `field "${k}" not allowed on statistician ${p.first} ${p.last}`);
    assert.ok(GRADE_ORDER.includes(p.grade));
  }
});

test('names are unique and every portrait slug maps to a roster entry', () => {
  const slugs = new Set();
  for (const p of [...WRESTLERS_2026_27, ...STATISTICIANS_2026_27]) {
    const s = slugifyPlayerName(`${p.first} ${p.last}`);
    assert.ok(!slugs.has(s), `duplicate name/slug ${s}`);
    slugs.add(s);
  }
  for (const s of PORTRAIT_SLUGS) assert.ok(slugs.has(s), `portrait slug "${s}" has no roster entry`);
});

test('roster has a dated source', () => {
  assert.match(ROSTER_AS_OF, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(WRESTLERS_2026_27.length > 0);
});
