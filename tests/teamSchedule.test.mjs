import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextGame, getNextMatch } from '../lib/teamSchedule.js';

// Fixed copy of the late-December 2026 wrestling rows as they stood on Dec 28.
// Not the live schedule: that broke both tests as soon as the Dec 30 results
// were entered (2026-12-31 sweep).
const SCHEDULE = [
  { date: 'Wed, Dec 23', opponent: 'vs Ridge', tentative: false, result: { win: true, score: '47-27' } },
  { date: 'Sun, Dec 27', opponent: 'Sam Cali Tournament', tentative: false, completed: true, result: null },
  { date: 'Mon, Dec 28', opponent: 'Sam Cali Tournament', tentative: false, completed: true, result: null },
  { date: 'Wed, Dec 30', opponent: 'vs Hackettstown, Pennsville', tentative: false, result: null },
  { date: 'Sat, Jan 2', opponent: 'at Montgomery', tentative: false, result: null },
];

test('a completed tournament is not the next match, even on its own date', () => {
  const now = new Date('2026-12-28T16:30:00');
  const next = getNextGame(SCHEDULE, now);
  assert.equal(next.date, 'Wed, Dec 30');
  assert.equal(next.tentative, false);
  assert.match(getNextMatch(SCHEDULE, null, now), /^Dec 30/);
});

test('an unfinished event still counts as next on its own date', () => {
  const now = new Date('2026-12-30T08:00:00');
  assert.equal(getNextGame(SCHEDULE, now).date, 'Wed, Dec 30');
});
