// Data guard for the wrestling sponsor wall (2026-12-27). Runs in `npm test`
// (and so in ship-website.command): a bad edit to lib/sponsors.js stops the
// deploy instead of publishing a broken sponsor card.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { WRESTLING_SPONSORS, WRESTLING_FAMILY_SUPPORTERS } from '../lib/sponsors.js';

const FIELDS = new Set(['id', 'name', 'line', 'logo', 'website', 'address', 'phone', 'officePhone', 'email', 'instagram', 'facebook']);
const PLACEHOLDER = /\[|\]|TBD|lorem/i;
const host = (url) => {
  const u = new URL(url);
  assert.equal(u.protocol, 'https:', `not https: ${url}`);
  return u.hostname.replace(/^www\./, '');
};

test('every sponsor has the required fields and nothing unknown', () => {
  for (const s of WRESTLING_SPONSORS) {
    for (const k of Object.keys(s)) assert.ok(FIELDS.has(k), `unknown field "${k}" on ${s.id}`);
    assert.match(s.id, /^[a-z0-9]+(-[a-z0-9]+)*$/);
    for (const v of [s.name, s.line, s.website.label]) {
      assert.ok(v && v.trim(), `blank text on ${s.id}`);
      assert.doesNotMatch(v, PLACEHOLDER);
    }
    assert.ok(s.line.length <= 100, `line too long for the card on ${s.id}`);
  }
});

test('sponsor ids are unique', () => {
  const ids = WRESTLING_SPONSORS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('sponsor logos exist in public/ and have size, alt text and a background', () => {
  for (const { id, logo } of WRESTLING_SPONSORS) {
    assert.match(logo.src, /^\/photos\/sponsors\/[a-z0-9-]+\.(png|jpg|webp)$/);
    assert.ok(existsSync(new URL(`../public${logo.src}`, import.meta.url)), `missing logo file for ${id}: ${logo.src}`);
    assert.ok(logo.width > 0 && logo.height > 0 && logo.alt);
    assert.match(logo.bg, /^#[0-9a-f]{6}$/i);
  }
});

test('sponsor links and contact details are well formed', () => {
  for (const s of WRESTLING_SPONSORS) {
    assert.ok(host(s.website.url));
    if (s.instagram) assert.equal(host(s.instagram), 'instagram.com');
    if (s.facebook) assert.equal(host(s.facebook), 'facebook.com');
    if (s.phone) assert.match(s.phone, /^\d{3}-\d{3}-\d{4}$/);
    if (s.officePhone) assert.match(s.officePhone, /^\d{3}-\d{3}-\d{4}$/);
    if (s.email) assert.match(s.email, /^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    if (s.address) {
      assert.ok(s.address.lines.length > 0);
      assert.equal(host(s.address.mapUrl), 'google.com');
    }
  }
});

test('family supporters are plain, unique, non-empty names', () => {
  for (const n of WRESTLING_FAMILY_SUPPORTERS) {
    assert.ok(typeof n === 'string' && n.trim());
    assert.doesNotMatch(n, PLACEHOLDER);
  }
  assert.equal(new Set(WRESTLING_FAMILY_SUPPORTERS).size, WRESTLING_FAMILY_SUPPORTERS.length);
});
