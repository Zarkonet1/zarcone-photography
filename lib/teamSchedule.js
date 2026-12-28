// Shared helpers for BRHS team hub pages (wrestling, football, and any future
// team page built the same way).
//
// TIER 1 REFACTOR (2026-07-10): these functions turn a single schedule/results
// array into the derived facts that used to be separately hand-typed in each
// page's SEASON_TRACKER array (Record, Next Match/Game, Latest Result). Enter
// a game/match once — as { date, opponent, result } — and these compute the
// rest. No database, no API, no server — pure functions over static data,
// evaluated at render time like everything else on these pages.
//
// Scope, on purpose: this only covers dual meets / games, where "result" is a
// clean win/loss. Tournament placements (Districts, Regions, States, sectional
// brackets) stay hand-written result strings in their own results array —
// "3 Champions: McCann, Levash, Vella" isn't a derivable win/loss, and trying
// to model full brackets here would mean rebuilding Trackwrestling. Not doing
// that. See project memory project_content_tier_framework_2026-07-09.

/**
 * A schedule entry looks like:
 *   { date: 'Thu, Aug 27', opponent: 'at Woodbridge', home: false, result: null }
 * Once played:
 *   { date: 'Thu, Aug 27', opponent: 'at Woodbridge', home: false,
 *     result: { win: true, score: '21–14' } }
 */

// Strips a leading "Thu, " / "Fri, " weekday prefix for the compact tracker
// display, matching the existing hand-written style ("Aug 27 — at Woodbridge").
function shortDate(date) {
  return date.replace(/^[A-Za-z]+,\s*/, '');
}

// `scrimmage: true` on a schedule row (added 2026-08-26, first used by
// volleyball's Aug 25 preseason match vs. Piscataway) marks a game that
// isn't part of the counted regular season — it's excluded from Record,
// Next Match/Game, and Latest Result below, the same way a bye week would
// be. Without this, a played-but-unscored (or scored) scrimmage with no
// real result would either get skipped incorrectly or, worse, get treated
// as "the next game" forever once its date passed, since these functions
// only ever checked `!g.result`, never whether the date itself was already
// in the past. That's exactly what happened on the volleyball page: the
// Aug 25 scrimmage stayed "Next Game" through Aug 26 because it had no
// result recorded and nothing here knew it wasn't a countable game.
//
// FIXED MORE GENERALLY 2026-09-08: the same class of bug recurred without a
// scrimmage involved — volleyball's Sep 5 Old Bridge/Jefferson Township
// matches went unreported on MaxPreps for several days (genuinely no score
// posted anywhere publicly, not a data-entry gap — same "still unreported"
// pattern documented repeatedly in BRHS-SWEEP-LOG.md), so `result` stayed
// `null` past their game date. Since getNextGame/getNextMatch only checked
// `!g.result`, the site kept showing "last Saturday's game" as the
// upcoming/hero game days after it was actually played, instead of
// advancing to the real next game (Sep 8 vs. Mount St. Mary). `isPastDate`
// below fixes this at the source: a schedule entry only counts as "next"
// if its own date hasn't passed yet, regardless of whether a result has
// been entered. A past-dated, still-unresolved entry (like the two Sep 5
// matches) is simply skipped for Next Match/Game purposes — it still shows
// in the full schedule table as-is, and still gets picked up once a real
// result is entered, same as before. This does NOT change getRecord or
// getLastPlayedGame, which already only look at games that HAVE a result.

// Schedule dates carry no year ('Sat, Sep 5'), so this parses against
// whichever of {now's year, now's year - 1, now's year + 1} lands closest
// to `now` — handles both fall-sport pages (Aug-Nov, single calendar year)
// and wrestling's Nov-Mar schedule, which crosses a New Year's boundary.
// Returns null (never throws) for anything unparseable, and callers treat
// null as "can't tell, don't hide it" — fail open rather than silently
// dropping a game from Next Match/Game over a formatting quirk.
function parseGameDate(dateStr, now) {
  const cleaned = shortDate(dateStr);
  const year = now.getFullYear();
  const candidates = [year - 1, year, year + 1]
    .map((y) => new Date(`${cleaned}, ${y} 00:00:00`))
    .filter((d) => !isNaN(d));
  if (candidates.length === 0) return null;
  return candidates.reduce((closest, d) =>
    Math.abs(d - now) < Math.abs(closest - now) ? d : closest
  );
}

// Exported 2026-10-27 for hubs whose season crosses New Year's (Girls
// Basketball, Dec-Mar): pass as NextGameHero's `resolveGameDate` prop.
// Same closest-year logic used internally above. Returns an Invalid Date
// (never null, never throws) on unparseable input, so callers can safely
// call .toDateString() / do date math on the result.
export function resolveScheduleDate(dateStr, now = new Date()) {
  return (dateStr && parseGameDate(dateStr, now)) || new Date(NaN);
}

// True once a schedule entry's own date has fully passed (i.e. is before
// today), independent of whether `result` has been filled in yet. Compares
// by calendar day, not exact time, so a game happening later today (not yet
// played, no result yet) still counts as NOT past.
function isPastDate(dateStr, now) {
  const gameDate = parseGameDate(dateStr, now);
  if (!gameDate) return false;
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return gameDate < todayStart;
}

// `completed: true` on a schedule row (added 2026-12-28) marks an event that is
// over but has no win/loss score, such as a tournament. Next Match/Game skips it
// right away; without it, a finished tournament stayed "next" until midnight.
export function getRecord(games, fallback = 'Preseason · 0–0') {
  const played = games.filter((g) => g.result && !g.scrimmage);
  if (played.length === 0) return fallback;
  // `result.win === null` marks a tie (added 2026-09-26 for Mahwah's Sep 25
  // 7-7 tie vs. New Milford — the first tie recorded on any of these team
  // pages). Ties count toward neither wins nor losses; a 3rd number is
  // appended to the record only when at least one tie exists, so every
  // existing win/loss-only page's record string is unchanged.
  const wins = played.filter((g) => g.result.win === true).length;
  const losses = played.filter((g) => g.result.win === false).length;
  const ties = played.filter((g) => g.result.win == null).length;
  return ties > 0 ? `${wins}-${losses}-${ties}` : `${wins}-${losses}`;
}

export function getNextMatch(games, fallback = 'TBA', now = new Date()) {
  const upcoming = games.find((g) => !g.result && !g.completed && !g.scrimmage && !isPastDate(g.date, now));
  if (!upcoming) return fallback;
  return `${shortDate(upcoming.date)} — ${upcoming.opponent}`;
}

export function getLatestResult(games, fallback) {
  const played = [...games].reverse().find((g) => g.result && !g.scrimmage);
  if (!played) return fallback;
  const letter = played.result.win == null ? 'T' : played.result.win ? 'W' : 'L';
  return `${shortDate(played.date)}: ${letter} ${played.result.score} ${played.opponent}`;
}

// Raw next-game object (not a formatted string) — added 2026-08-25 for the
// football dashboard rebuild's dynamic hero, which needs opponent/date/time/
// home/location as separate fields to lay out, not one pre-joined string
// like getNextMatch() above returns. Returns null once the schedule is
// exhausted (season complete) — callers should handle that themselves,
// same pattern as getNextMatch's fallback.
export function getNextGame(games, now = new Date()) {
  return games.find((g) => !g.result && !g.completed && !g.scrimmage && !isPastDate(g.date, now)) || null;
}

// Raw most-recently-played game object — same rationale as getNextGame,
// for the hero's "Final" state (needs opponent/date/result.usScore/
// result.themScore separately, not getLatestResult()'s joined string).
// Returns null before the season's first result posts.
export function getLastPlayedGame(games) {
  return [...games].reverse().find((g) => g.result && !g.scrimmage) || null;
}

// Ordinal suffix for small positive integers (4 -> "4th", 5 -> "5th", ...).
// Used for coach tenure so "Nth season" / "Nth year at BRHS" stop being
// separately hand-typed strings that silently go stale every offseason —
// exactly what happened to the football coach-tenure stat in July 2026.
export function ordinal(n) {
  const suffixes = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return `${n}${suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]}`;
}

/**
 * Computes a coach's season number and years-at-school from two start years
 * and the current season year — bump CURRENT_SEASON_YEAR once a year on each
 * page and both figures (and every place that quotes them) update together.
 */
export function getCoachTenure({ headCoachStartYear, joinedProgramYear, currentSeasonYear }) {
  return {
    seasonNumber: currentSeasonYear - headCoachStartYear + 1,
    yearsAtSchool: currentSeasonYear - joinedProgramYear + 1,
  };
}
