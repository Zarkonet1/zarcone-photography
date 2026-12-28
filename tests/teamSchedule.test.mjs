import test from 'node:test';
import assert from 'node:assert/strict';
import { getNextGame, getNextMatch } from '../lib/teamSchedule.js';
import { FULL_SCHEDULE_2026_27 } from '../lib/wrestlingSchedule.js';

test('a completed tournament is not the next match, even on its own date', () => {
  const now = new Date('2026-12-28T16:30:00');
  const next = getNextGame(FULL_SCHEDULE_2026_27, now);
  assert.equal(next.date, 'Wed, Dec 30');
  assert.equal(next.tentative, false);
  assert.match(getNextMatch(FULL_SCHEDULE_2026_27, null, now), /^Dec 30/);
});

test('an unfinished event still counts as next on its own date', () => {
  const now = new Date('2026-12-30T08:00:00');
  assert.equal(getNextGame(FULL_SCHEDULE_2026_27, now).date, 'Wed, Dec 30');
});
