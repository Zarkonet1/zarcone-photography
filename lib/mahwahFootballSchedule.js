// Shared Mahwah Thunderbirds Football schedule data — single source of truth
// for the Mahwah Football Hub concept build (app/mahwah-thunderbirds-football).
// Same pattern as lib/footballSchedule.js (BRHS) — see that file's header
// comment for the full rationale on why `result` is the single source of
// truth Record/Next Game/Latest Result all derive from.
//
// SOURCED 2026-08-27, via MaxPreps' own Mahwah schedule page (the only
// source with a complete, internally-consistent 2026 slate — see note
// below on the conflicting/stale On3 listing from the original Prospect
// Trigger research on 2026-08-14):
//   https://www.maxpreps.com/nj/mahwah/mahwah-thunderbirds/football/schedule/
// Page metadata: "League: Super - American Red · Record: 0-0", last updated
// August 26, 2026 — one day before this file was built. All 8 games show
// "Upcoming" with no scores posted; nothing has been played yet.
//
// IMPORTANT — supersedes the Trigger data: lib/prospectTriggers/data/
// mahwah-football.js (built 2026-08-14) states the 2026 opener is "August
// 28 — at Morristown-Beard," sourced to a since-superseded MaxPreps
// snapshot. The current MaxPreps schedule (this file, fetched 2026-08-27)
// shows NO Morristown-Beard game anywhere on the slate — the real opener is
// Thu, Sep 3 at home vs Pequannock. This is very likely a schedule change
// made between 8/14 and 8/26 (not a research error) but was not
// independently re-confirmed against a second source before this file was
// built, given how recently the MaxPreps page itself was updated (8/26) and
// the lack of any second public source with a full slate. Flagged to Tom —
// the Trigger page's "2026 season opens August 28 — at Morristown-Beard"
// line is now stale and should be corrected there too before that page is
// shown to anyone; out of scope for this file, which only feeds the Hub.
//
// League flag: MaxPreps' page marks league games with an asterisk but the
// fetched page text didn't preserve which rows carried one. Rather than
// guess, `league: true` here is derived independently from each member's
// own MaxPreps schedule page (all listing "League: Super - American Red",
// cross-checked 2026-08-27): Dumont, Lakeland, Mahwah, Ramsey, Westwood.
// Of Mahwah's 8 opponents, four are American Red members — Dumont,
// Lakeland Regional, Ramsey, Westwood — and are flagged `league: true`
// below; the other four (Pequannock, New Milford, Hanover Park, Fair Lawn)
// are Super Football Conference crossover games from other divisions, not
// flagged. Same division-membership-inference method BRHS's own
// footballSchedule.js/page.jsx already uses for its non-schedule-derived
// standings rows — see OTHER_STANDINGS in that file.
//
// Corrected 2026-08-27 (per Tom, cross-checked against MaxPreps): the
// division is Dumont / Lakeland / Mahwah / Ramsey / Westwood, not the
// earlier Dumont / Pascack Hills / Ramsey / Ridgefield Park / Westwood
// Regional list this file originally shipped with — that also means the
// Sep 18 Lakeland Regional game is a league game and is now flagged
// accordingly below.
//
// Home field: Mahwah's own stadium/turf name was not verified via public
// search (searched directly, no result) — home games are listed simply as
// "Mahwah High School, Mahwah, NJ" rather than guessing a stadium name. Away
// venues follow BRHS's own convention exactly: 'TBD — confirm venue
// (Opponent HS)' rather than guessing.
const HOME_FIELD = 'Mahwah High School, Mahwah, NJ';

export const MAHWAH_SCHEDULE_2026 = [
  // Result added 2026-09-04 sweep: confirmed W 28-12 via MaxPreps box score,
  // cross-checked against Pequannock's own MaxPreps schedule page (mutual
  // cross-listing, same technique used throughout these checklists) — both
  // sides agree exactly. Season-opening win, Mahwah's first game of 2026.
  { date: 'Thu, Sep 3', time: '7:00 PM', opponent: 'vs Pequannock', home: true, location: HOME_FIELD, result: { win: true, score: '28-12', usScore: 28, themScore: 12 } },
  // Result added 2026-09-12 sweep: confirmed L 21-22 via MaxPreps box score/
  // recap ("Dumont holds off Mahwah... 22-21 in Thursday's league outing").
  // Mahwah drops to 1-1 overall / 0-1 league; Dumont improves to 1-1 overall
  // / 1-0 league (their only league game played so far this season).
  { date: 'Thu, Sep 10', time: '6:00 PM', opponent: 'at Dumont', home: false, league: true, location: 'TBD — confirm venue (Dumont HS)', result: { win: false, score: '21-22', usScore: 21, themScore: 22 } },
  // Result added 2026-09-18 sweep (2nd run, post-game): confirmed L 14-20
  // via Mahwah's own MaxPreps box score/schedule page, independently
  // corroborated by Lakeland Regional's own MaxPreps game page (both agree:
  // Lakeland 20, Mahwah 14). Mahwah drops to 1-2 overall / 0-2 league;
  // Lakeland improves to 4-0 overall / 1-0 league (still unbeaten).
  { date: 'Fri, Sep 18', time: '7:00 PM', opponent: 'vs Lakeland Regional', home: true, league: true, location: HOME_FIELD, result: { win: false, score: '14-20', usScore: 14, themScore: 20 } },
  // Result added 2026-09-26 sweep: confirmed 7-7 TIE via MaxPreps' own recap
  // ("Football Recap: New Milford Ends Even with Mahwah" — infoSentience-
  // generated, no play-by-play detail) and the mirror recap on New
  // Milford's own side ("Football Recap: Mahwah Plays to a Tie"), mutual
  // cross-listing agreeing on the tie. New Milford moves to 3-1-1, Mahwah
  // to 1-2-1 — first tie either team has recorded this season, and the
  // first tie tracked anywhere on this site. Represented as
  // `win: null, tie: true` since the existing win:true/false schema has no
  // slot for a tie; lib/teamSchedule.js's getRecord/getLatestResult and
  // this page's standings-row computation were extended (backward-
  // compatibly) the same sweep to handle it. Not a league (American Red)
  // game — New Milford isn't a division member.
  // 2026-10-19 per Tom: use NJRB results for Mahwah. NJRB lists Sep 25 as W 28-21 (MaxPreps recap said 7-7 tie, previously kept) — now W 28-21; Mahwah overall 3-4 (league unchanged 1-2). Earlier tie comments above are superseded.
  { date: 'Fri, Sep 25', time: '7:00 PM', opponent: 'vs New Milford', home: true, location: HOME_FIELD, result: { win: true, score: '28-21', usScore: 28, themScore: 21 } },
  // Result added 2026-10-03 sweep: W 24-14 at Ramsey — Mahwah's first
  // Super - American Red league win (1-2 league, 2-2-1 overall). Confirmed by
  // MaxPreps' game page + two recaps ("Ramsey Falls to Mahwah", "Mahwah Claims
  // First League Win") and independently by Ramsey's own MaxPreps schedule
  // (mutual cross-listing: L 14-24, Ramsey 4-2 / 1-2 league).
  // CORRECTED 2026-10-06 sweep: score is 31-28, not 24-14. MaxPreps' recap was
  // retitled "Mahwah Sets Scoring Season-High Against Ramsey" (Mahwah 31, Ramsey 28),
  // SI/High School On SI game page says 31-28, and MaxPreps' Mahwah schedule
  // (updated Oct 5) shows W 31-28 with season totals 101 PF / 89 PA, which only
  // sums with 31-28. Ramsey's own MaxPreps page still showed L 24-14 (stale/not
  // yet corrected) — disagreeing source noted; re-check next sweep.
  { date: 'Fri, Oct 2', time: '6:30 PM', opponent: 'at Ramsey', home: false, league: true, location: 'TBD — confirm venue (Ramsey HS)', result: { win: true, score: '31-28', usScore: 31, themScore: 28 } },
  // Result added 2026-10-11 sweep: L 3-7 vs Hanover Park (non-league) — Mahwah 2-3-1 overall, league unchanged 1-2. Confirmed by TWO sources: MaxPreps Mahwah page (recap "Mahwah Comes Up Short Against Hanover Park", stamp Oct 11 1:34am GMT) and NJRB (game/18796). NOTE: NJRB lists the Sep 25 New Milford game as W 28-21 (Mahwah 3-3) while MaxPreps + New Milford's own page say T 7-7 — disagreement left as-is (MaxPreps value kept); re-check.
  { date: 'Fri, Oct 9', time: '7:00 PM', opponent: 'vs Hanover Park', home: true, location: HOME_FIELD, result: { win: false, score: '3-7', usScore: 3, themScore: 7 } },
  // Result added 2026-10-17 sweep: L 0-14 at Fair Lawn (non-league) — Mahwah 2-5-1 overall, league unchanged 1-2. Confirmed by TWO sources: MaxPreps Mahwah page (stamp Oct 17 1:22am GMT, L 14-0) + NJRB (Mahwah team page, '0-14', labeled 'SFC Upset'). NJRB still lists Sep 25 New Milford as W 28-21 (open flag, MaxPreps T 7-7 kept).
  { date: 'Fri, Oct 16', time: '6:30 PM', opponent: 'at Fair Lawn', home: false, location: 'TBD — confirm venue (Fair Lawn HS)', result: { win: false, score: '0-14', usScore: 0, themScore: 14 } },
  { date: 'Fri, Oct 23', time: '7:00 PM', opponent: 'at Westwood', home: false, league: true, location: 'TBD — confirm venue (Westwood HS)', result: { win: false, score: '23-44', usScore: 23, themScore: 44 } }, // result added 2026-10-24 sweep: MaxPreps Mahwah schedule (stamp Oct 24 1:01am GMT, L 44-23) + Super-American Red standings (Westwood 4-0 league / 6-2, Mahwah 1-3 league) agree
  // Result added 2026-11-17 per Tom (approved ingesting on MaxPreps alone, exception to the two-source rule): L 8-35 vs Pascack Valley (non-league), Thu Oct 29 6:00 PM. Source: MaxPreps Mahwah schedule (stamp Nov 4 2026 10:33pm GMT, 26-27 data, overall 3-6 / 1-3 league) plus MaxPreps auto-recap 'Football Recap: Tough Loss for Mahwah' (Nov 2 2026) - same publisher, not independent. Not yet on Pascack Valley's own MaxPreps (stamp Oct 19) or NJRB (fetch failed). Re-check NJRB when reachable and correct if it disagrees.
  // 2026-11-24 sweep: NOW TWO-SOURCE — NJRB Mahwah team page lists Thu Oct 29 Home vs Pascack Valley, L 8-35, final 3-6 / 1-3 (agrees with MaxPreps).
  { date: 'Thu, Oct 29', time: '6:00 PM', opponent: 'vs Pascack Valley', home: true, location: HOME_FIELD, result: { win: false, score: '8-35', usScore: 8, themScore: 35 } },
];
