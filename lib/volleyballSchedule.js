// Shared BRHS Panther Girls Volleyball schedule data — single source of truth,
// same pattern as lib/footballSchedule.js. Lives here (not inline in
// app/brhs-panther-volleyball/page.jsx) so both the volleyball page AND
// components/AnnouncementBar.jsx (team-page-specific "Upcoming" banner) can
// derive the same Record / Next Match / Latest Result without duplicating data.
//
// 2026 schedule as published on MaxPreps (fetched 2026-08-22 — confirm dates
// close to each match; high school schedules shift). Matches marked `league:
// true` are Skyland Conference opponents per MaxPreps' own "*" flag (Hillsborough,
// North Hunterdon, Hunterdon Central) — BRHS Girls Volleyball plays in the
// Skyland Conference (confirmed via a Sept 2025 TAPinto match recap citing a
// "1-1 Skyland Conference" record), unlike football, which plays Big Central.
// Don't assume the two team pages share a conference.
//
// TIER 1: `result` is the single source of truth for this season. Leave it
// `null` until the match is played, then set it to { win: true/false, score:
// '2-0' } (or '3-1' for a 5-set match) — Record, Next Match, and Latest Result
// all derive from this array automatically, same as football. Once results
// start posting, also set `usScore`/`themScore` alongside `score` (e.g.
// `result: { win: true, score: '2-0', usScore: 2, themScore: 0 }`) — the
// dashboard hero's Final state reads the split fields, same convention as
// football's SCHEDULE_2026.
//
// `location` added 2026-08-25 for the dashboard rebuild's NextGameHero,
// which needs a venue string per game the way football's does. Home venue
// verified via a real BRRSD Athletics article (brrsd.org/o/brrhs/article/2409792,
// Sept 10, 2025), which names "Vaughn Stapleton Gymnasium" directly in its
// own text describing the Sept 9, 2025 Hillsborough home opener — not
// guessed. Away venues use the same honest 'TBD — confirm venue' placeholder
// pattern as football rather than inventing gym names.
const HOME_VENUE = 'Vaughn Stapleton Gymnasium, Bridgewater, NJ';

export const SCHEDULE_2026 = [
  // Confirmed by Tom (2026-08-26): this was a PRESEASON SCRIMMAGE, not a
  // counted regular-season match — flagged `scrimmage: true` so
  // getNextGame/getRecord/etc. (lib/teamSchedule.js) skip it. Without this
  // flag it stayed stuck as "Next Game" on the dashboard through Aug 26,
  // since those helpers only checked for a missing result, never whether
  // the date had already passed. Kept in the array (not deleted) since the
  // gallery from this scrimmage is real, dated content — just excluded from
  // record/next-game/latest-result math.
  { date: 'Tue, Aug 25', time: '10:00 AM', opponent: 'at Piscataway', home: false, location: 'TBD — confirm venue (Piscataway)', result: null, scrimmage: true },
  // Result added 2026-09-04 sweep: confirmed via MaxPreps box score
  // (BR won the away conference match 2-1) — genuinely unreported for 3
  // days after the match, closing out the "still unreported" note tracked
  // across the 09-01/09-02/09-03 sweep entries.
  { date: 'Tue, Sep 1', time: '5:30 PM', opponent: 'at Hillsborough', home: false, league: true, location: 'TBD — confirm venue (Hillsborough)', result: { win: true, score: '2-1', usScore: 2, themScore: 1 } },
  // Added 2026-08-27 sweep: missing from this array since it was first built
  // (2026-08-22) despite being on MaxPreps the whole time (BR's own schedule
  // page shows "Schedule last updated on Aug 18, 2026" — predates the array).
  // Confirmed via the same mutual cross-listing technique used for football's
  // Westfield addition: Westfield's own MaxPreps volleyball page independently
  // lists this identical match ("Wed, 9/2 vs Bridgewater-Raritan 4:00pm").
  // Not a Skyland Conference opponent (Westfield plays Union County/Watchung
  // Conference, not Skyland) — no league flag, same pattern as football's
  // non-league Westfield/Watchung Hills entries.
  // Result added 2026-09-04 sweep: confirmed via MaxPreps box score — BR
  // won sets 1-2 (25-21, 25-21) then lost sets 3-5 (14-25, 20-25, 9-15),
  // final 2-3, a 5-set non-conference road loss to Westfield.
  { date: 'Wed, Sep 2', time: '4:00 PM', opponent: 'at Westfield', home: false, location: 'TBD — confirm venue (Westfield HS)', result: { win: false, score: '2-3', usScore: 2, themScore: 3 } },
  // Result added 2026-09-04 sweep: confirmed via MaxPreps box score (BR won
  // the home conference match 2-0).
  { date: 'Thu, Sep 3', time: '5:30 PM', opponent: 'vs North Hunterdon', home: true, league: true, location: HOME_VENUE, result: { win: true, score: '2-0', usScore: 2, themScore: 0 } },
  // Result added 2026-09-08 — MaxPreps still hadn't posted a score 3 days
  // after this match (the "still unreported" gap tracked across the
  // 09-06/09-07 sweep entries). Tom flagged a screenshot of NJRecordBook.com's
  // Daily Leaders page showing real BR player stat lines for this date,
  // which led to finding NJRB's own box score for this exact match — a
  // legitimate, established NJ HS stats site (every season since 2010),
  // added to VOLLEYBALL-SOURCES.md the same day. 15-25, 10-25, 22-25 — a
  // three-set sweep loss to Old Bridge (5-0, NJ #2 at the time).
  { date: 'Sat, Sep 5', time: '9:00 AM', opponent: 'vs Old Bridge', home: true, location: HOME_VENUE, result: { win: false, score: '0-3', usScore: 0, themScore: 3 } },
  // Result added 2026-09-08, same NJRecordBook.com discovery as Old Bridge
  // above. 27-25, 25-14, 25-15 — a straight-set win over Jefferson Township.
  { date: 'Sat, Sep 5', time: '12:00 PM', opponent: 'vs Jefferson Township', home: true, location: HOME_VENUE, result: { win: true, score: '3-0', usScore: 3, themScore: 0 } },
  // Result added 2026-09-11 sweep: confirmed via MaxPreps match page/recap —
  // Mount St. Mary Academy won 2-0 in a non-conference match. Set-by-set
  // score not available via NJRB or general search as of this sweep.
  { date: 'Tue, Sep 8', time: '5:30 PM', opponent: 'vs Mount St. Mary Academy', home: true, location: HOME_VENUE, result: { win: false, score: '0-2', usScore: 0, themScore: 2 } },
  { date: 'Thu, Sep 10', time: '4:30 PM', opponent: 'at Rutgers Prep', home: false, location: 'TBD — confirm venue (Rutgers Prep)', result: { win: false, score: '1-2', usScore: 1, themScore: 2 } }, // Updated 2026-09-15 — NJRecordBook box score (25-19, 18-25, 20-25)
  // Result added 2026-09-18 sweep: confirmed L 0-2 via MaxPreps match page
  // (Final: Hunterdon Central 2, Bridgewater-Raritan 0) and independently
  // corroborated by MaxPreps' own auto-generated recap ("Volleyball Recap:
  // Bridgewater-Raritan Picks Up Their First Blemish in League Play,"
  // published Sep 18, 2026, 1:33am) — both give BR's updated record as
  // 3-5 overall / 2-1 league, first league loss of the season. Note: the
  // team schedule/standings landing pages (both fetched fresh this same
  // sweep) still showed 3-4/2-0 with this match unplayed — a real
  // MaxPreps aggregation lag between the individual match page (updated)
  // and the schedule/standings pages (not yet updated as of this sweep).
  // Set-by-set score not available via NJRB or general search this run.
  { date: 'Tue, Sep 15', time: '5:30 PM', opponent: 'vs Hunterdon Central', home: true, league: true, location: HOME_VENUE, result: { win: false, score: '0-2', usScore: 0, themScore: 2 } },
  // REMOVED 2026-09-15 sweep, RESOLVED 2026-09-16 sweep: this array
  // previously had a 'Wed, Sep 16 at Delaware Valley' entry here, pulled
  // 2026-09-15 after fresh fetches of both teams' own MaxPreps schedules
  // showed no Sep 16 meeting anywhere. Re-checked today (Sep 16 itself —
  // confirmed via MaxPreps/NJRB, no BR match today, the removal was
  // correct), and the real Oct 22 date is now independently confirmed by
  // TWO sources: Delaware Valley's own MaxPreps schedule (still lists it as
  // "@Bridgewater-Raritan," i.e. DV traveling to BR) AND NJRecordBook.com's
  // BR team page (njrecordbook.com/girls-volleyball/bridgewater-raritan/,
  // game preview id 19325) — satisfies the standing two-source rule even
  // though BR's own MaxPreps page (last updated Sep 10) still hasn't picked
  // it up. Added below as a real scheduled match. Note: NJRB's own home/away
  // column for this same match actually reads "Away" for BR (implying DV
  // hosts) — the opposite of what DV's own MaxPreps page says. Went with
  // DV's own page (explicit "@Bridgewater-Raritan," the same mutual
  // cross-listing convention already used for Westfield/Phillipsburg below)
  // over NJRB's home/away column, which is a secondary-source convenience
  // field, not a school's own schedule listing — flagging the conflict here
  // in case it turns out to matter (e.g. if NJRB corrects itself later).
  // Result added 2026-09-19 sweep: confirmed L 1-2 via MaxPreps match page
  // (og:description: "the Roxbury varsity volleyball team won their away
  // non-conference match against Bridgewater-Raritan... by a score of 2-1").
  // Set-by-set score not available via NJRB or general search this run.
  { date: 'Thu, Sep 17', time: '4:00 PM', opponent: 'vs Roxbury', home: true, location: HOME_VENUE, result: { win: false, score: '1-2', usScore: 1, themScore: 2 } },
  // Result added 2026-09-19 sweep: confirmed W 2-0 via MaxPreps match page
  // (og:description: "the Hillsborough varsity volleyball team lost their
  // away conference match against Bridgewater-Raritan... by a score of
  // 2-0"). Both this and the Roxbury result above were still showing as
  // unplayed on BR's own schedule/standings pages as of this sweep (schedule
  // last updated Sep 15) — same MaxPreps-internal aggregation lag already
  // documented 2026-09-18 (team page lags the individual match page); the
  // match pages themselves, fetched directly, are unambiguous. BR's overall
  // record is now 4-6 (league 3-1), confirmed via both match pages' team
  // record display and independently via the Skyland - Delaware East league
  // standings page (fetched fresh, same sweep).
  { date: 'Fri, Sep 18', time: '5:30 PM', opponent: 'vs Hillsborough', home: true, league: true, location: HOME_VENUE, result: { win: true, score: '2-0', usScore: 2, themScore: 0 } },
  // Added 2026-09-25 sweep: found via NJRB's BR team page, which had newly
  // caught up on several previously-unposted matches (had been lagging at
  // 3-4/2-2 through Sep 10 as of the 09-24 sweep). Confirmed via 3
  // independent sources: MaxPreps' own BR team page (Sep 22, away, L 0-2,
  // most-recent-match display), North Hunterdon's own MaxPreps schedule
  // page (Sep 22, home, W 2-0 — mutual cross-listing agrees), and NJRB's
  // box score (game/21266/: sets 25-16, 25-19; BR totals 11K/11A/32D/1B/6Ace,
  // led by Camille Hilton 11 digs, Brooke Krizan 10 assists). This is BR's
  // 2nd meeting with North Hunterdon this season (also played Sep 3, home,
  // W 2-0) — both are Skyland Delaware East league games per each team's
  // own MaxPreps standings page (BR's league record moved 3-1 -> 3-2 the
  // same day this match posted, confirming the league flag).
  { date: 'Tue, Sep 22', time: 'TBA', opponent: 'at North Hunterdon', home: false, league: true, location: 'TBD — confirm venue (North Hunterdon HS)', result: { win: false, score: '0-2', usScore: 0, themScore: 2 } },
  // Result added 2026-10-02 sweep: L 1-2, confirmed by TWO sources — MaxPreps BR schedule (stamp Oct 2 7:07am GMT) and NJRB BR team page (marked an upset).
  { date: 'Tue, Sep 29', time: '4:00 PM', opponent: 'vs Rutgers Prep', home: true, location: HOME_VENUE, result: { win: false, score: '1-2', usScore: 1, themScore: 2 } },
  // Result added 2026-10-02 sweep: W 3-1, confirmed by MaxPreps + NJRB (same two sources as above).
  { date: 'Wed, Sep 30', time: 'TBA', opponent: 'vs Governor Livingston', home: true, location: HOME_VENUE, result: { win: true, score: '3-1', usScore: 3, themScore: 1 } },
  // Results added 2026-10-03 sweep: Oct 1 W 2-0 vs. Sparta (25-15, 25-19) and
  // Oct 2 W 2-0 vs. Hopewell Valley Central (25-21, 25-21) — BR now 7-8.
  // Each confirmed by TWO sources: MaxPreps recaps ("Sparta Falls to
  // Bridgewater-Raritan" 6-8; "...Third Straight Win" 7-8) + NJRB box scores
  // (game/17518, game/17595) and NJRB's team page (7-8 overall).
  { date: 'Thu, Oct 1', time: '4:00 PM', opponent: 'vs Sparta', home: true, location: HOME_VENUE, result: { win: true, score: '2-0', usScore: 2, themScore: 0 } },
  { date: 'Fri, Oct 2', time: '4:00 PM', opponent: 'vs Hopewell Valley Central', home: true, location: HOME_VENUE, result: { win: true, score: '2-0', usScore: 2, themScore: 0 } },
  // Results added 2026-10-08 sweep: Oct 6 L 0-2 at Hunterdon Central and Oct 7 W 2-0 vs. Colonia (BR now 8-9, league 3-3). Each confirmed by two sources — BR's MaxPreps schedule (stamp Oct 8 7:13am GMT) AND the opponent's own MaxPreps schedule (cross-listing). Set scores not available (NJRB volleyball URL 404).
  { date: 'Tue, Oct 6', time: '5:30 PM', opponent: 'at Hunterdon Central', home: false, league: true, location: 'TBD — confirm venue (Hunterdon Central)', result: { win: false, score: '0-2', usScore: 0, themScore: 2 } },
  { date: 'Wed, Oct 7', time: '4:00 PM', opponent: 'vs Colonia', home: true, location: HOME_VENUE, result: { win: true, score: '2-0', usScore: 2, themScore: 0 } },
  // Result added 2026-10-11 sweep: W 2-1 (24-26, 26-24, 25-18) at Montgomery — BR now 9-9. Confirmed by TWO sources: BR's MaxPreps page (recap "Bridgewater-Raritan Escapes with a Win", stamp Oct 10 7:00pm GMT) and NJRB (game/17907 + team page 9-9). MaxPreps league record stays 3-3 (NJRB's own division column shows 3-6 — different counting, not used). Montgomery isn't a league game per MaxPreps' asterisks.
  { date: 'Fri, Oct 9', time: '5:30 PM', opponent: 'at Montgomery', home: false, location: 'TBD — confirm venue (Montgomery)', result: { win: true, score: '2-1', usScore: 2, themScore: 1 } },
  // Added 2026-08-28 sweep: missing from this array since 2026-08-22 despite
  // being on MaxPreps the whole time. Confirmed via mutual cross-listing —
  // Phillipsburg's own MaxPreps volleyball schedule independently lists
  // "10/12 5:15pm @ Bridgewater-Raritan" (BR hosts). Phillipsburg plays
  // Skyland Delaware West, BR plays Skyland Delaware East — not a league
  // opponent for BR, so no `league` flag, same pattern as the Westfield entry.
  // 2026-10-08 sweep FLAG: BR's MaxPreps (stamp Oct 8) now lists 10/12 as '@ Phillipsburg 6:00 PM' (away), but Phillipsburg's own MaxPreps (stamp Aug 28, stale) still says 5:15 PM '@ Bridgewater-Raritan'. Only one fresh source — NOT changed; re-check next sweep.
  // Corrected 2026-10-08 audit: was 'vs Phillipsburg' (home, 5:15). Both MaxPreps (updated Oct 8 7:04pm GMT, 6:00 PM) and NJRB (5:15 PM) list it as AWAY; time per MaxPreps, the page's cited schedule source.
  // Removed 2026-10-13 sweep: the Oct 12 Phillipsburg match no longer appears on BR's MaxPreps (stamp Oct 12 11:31pm GMT), NJRB's BR page, or Phillipsburg's own MaxPreps (stamp Oct 11; lists High Point Oct 12) — three sources agree it is not on the schedule and no result was posted.
  // Result added 2026-10-18 sweep: L 1-2 (13-25, 25-23, 15-25), confirmed by MaxPreps (stamp Oct 17 7:00pm GMT; lists it as the 5:35 PM HOME row, L 2-1 from MSM's view) AND NJRB (game/17993, Away). Home/away and time still conflict between sources (MaxPreps 4:00 away + 5:35 home rows; NJRB Away, no time) - row left as away 4:00.
  { date: 'Tue, Oct 13', time: '4:00 PM', opponent: 'at Mount St. Mary Academy', home: false, location: 'TBD — confirm venue (Mount St. Mary Academy)', result: { win: false, score: '1-2', usScore: 1, themScore: 2 } },
  // Removed 2026-10-13 sweep: 'at Union Catholic' Oct 13 appears on neither BR's MaxPreps nor NJRB (both list only Mount St. Mary that day). OPEN FLAG: MaxPreps lists Mount St. Mary twice on 10/13 (4:00 and 4:30 PM) while NJRB says 5:30 PM — time left at 4:00 PM, unresolved. Also MaxPreps now lists Voorhees Oct 19 at 4:00 PM vs NJRB 5:30 PM, and Delaware Valley Oct 22 as home vs NJRB away — left unchanged.
  // Result added 2026-10-18 sweep: W 3-1 (25-11, 25-19, 18-25, 25-14), confirmed by MaxPreps (stamp Oct 17 7:00pm GMT) AND NJRB (game/18008).
  { date: 'Wed, Oct 14', time: '4:00 PM', opponent: 'vs Piscataway', home: true, location: HOME_VENUE, result: { win: true, score: '3-1', usScore: 3, themScore: 1 } },
  // Added 2026-09-16 sweep — missing from this array despite being on both
  // MaxPreps and NJRB the whole time (same never-actually-added gap as the
  // Delaware Valley entry above; the checklist's prior "reconfirmed accurate"
  // note on 2026-09-15 referred to the underlying MaxPreps listing, not this
  // array, which never had the row). Confirmed via BR's own MaxPreps
  // schedule ("10/19 5:30pm @ Voorhees") AND NJRecordBook.com's BR team page
  // (game preview id 20887), which both independently agree BR travels to
  // Voorhees. Voorhees is a Skyland Conference member (per NJRB) but not in
  // BR's own Delaware East division — no `league` flag, same pattern as
  // Montgomery/Phillipsburg above.
  // Added 2026-10-19 per Tom ('the 10/17 VB game is correct'): W 3-1 (25-19, 16-25, 25-16, 25-20) vs Hillsborough, Somerset County Tournament quarterfinal per NJRB game/21641; MaxPreps lists it as a 10:00 AM home league match with no result. Tom confirmed the result.
  { date: 'Sat, Oct 17', time: '10:00 AM', opponent: 'vs Hillsborough', home: true, league: true, location: HOME_VENUE, result: { win: true, score: '3-1', usScore: 3, themScore: 1 } },
  // 2026-10-18 sweep FLAG (not added): NJRB game/21641 lists Sat Oct 17 vs Hillsborough as a FINAL Somerset County Tournament quarterfinal, W 3-1 (25-19, 16-25, 25-16, 25-20) - single source. BR's MaxPreps (stamp Oct 17 7:00pm GMT) lists Oct 17 10:00 AM Hillsborough as a home LEAGUE match with no result; Hillsborough's own MaxPreps (stale, Oct 2) has no such game. Row held until a second source posts the result.
  // Result added 2026-10-20 sweep: W 3-0 (25-8, 25-11, 25-14), MaxPreps schedule (stamp Oct 20 5:45am GMT) + two MaxPreps recaps (BR-side 'Rolls Past Voorhees', Voorhees-side 'Tough Loss for Voorhees') agree; NJRB fetch errored so not cross-checked (same outlet family). Time still 4:00 PM MaxPreps vs 5:30 NJRB - left.
  { date: 'Mon, Oct 19', time: '5:30 PM', opponent: 'at Voorhees', home: false, location: 'TBD — confirm venue (Voorhees)', result: { win: true, score: '3-0', usScore: 3, themScore: 0 } },
  // Added 2026-10-21 sweep: W 3-2 (20-25, 25-21, 29-27, 22-25, 15-7) at Rutgers Prep, Somerset County Tournament semifinal, per NJRB game/21710 (full box score posted; NJRB team page home page shows 12-10). SINGLE-SOURCE RESULT: BR's MaxPreps (stamp Oct 20 5:45am GMT, pre-match) lists Oct 20 4:00 PM @ Rutgers Prep as 'Preview' - the match itself is corroborated, the result is NJRB-only until MaxPreps posts. Time per MaxPreps; re-check next sweep.
  { date: 'Tue, Oct 20', time: '4:00 PM', opponent: 'at Rutgers Prep', home: false, location: 'TBD — confirm venue (Rutgers Prep)', result: { win: true, score: '3-2', usScore: 3, themScore: 2 } },
  // Added 2026-09-16 sweep — see the sourcing note above (before the Sep 17
  // Roxbury entry) for how this date was confirmed.
  // Added 2026-10-08 audit: new on MaxPreps (updated Oct 8 7:04pm GMT), not previously on this page. No league asterisk on MaxPreps.
  // Corrected 2026-10-13 sweep: was 'vs' (home). BR's MaxPreps (stamp Oct 12) lists '@ Warren Hills Regional 5:30pm' and NJRB lists Away 5:15 PM — two sources agree it is away; time per MaxPreps.
  { date: 'Wed, Oct 21', time: '5:30 PM', opponent: 'at Warren Hills Regional', home: false, location: 'TBD — confirm venue (Warren Hills Regional)', result: { win: false, score: '1-2', usScore: 1, themScore: 2 } },
  // Added 2026-10-27 per Tom's NJRB screenshot of BR's team page (25 played, 13-12): Oct 21 @ Warren Hills L 1-2; Oct 22 @ Mount St. Mary L 0-3 (Somerset County Tournament Final Round); Oct 30 home vs Delaware Valley 5 PM. MaxPreps (stamp Oct 26 12:01am) lists the Oct 22 MSM game and Oct 30 DV 5:00 PM row too (no scores yet), so the rows have two sources; scores are NJRB-only. MaxPreps' separate 'Oct 22 vs Delaware Valley 5:30' row is not on NJRB and was dropped as a likely duplicate of the Oct 30 game.
  { date: 'Thu, Oct 22', time: '4:25 PM', opponent: 'at Mount St. Mary (County Tournament Final)', home: false, location: 'TBD — confirm venue (Mount St. Mary)', result: { win: false, score: '0-3', usScore: 0, themScore: 3 } },
  // 2026-11-14 sweep: Oct 30 vs Delaware Valley still shows NO result on BR's MaxPreps (stamp Nov 5 1:59pm GMT) and is not counted in MaxPreps' 13-13 final record; match page unreadable. Played/cancelled/postponed unknown - row left with result null. Also: BR's MaxPreps (stamp Nov 5) now posts Oct 20 W 3-2 Rutgers Prep, Oct 21 L 1-2 Warren Hills, Oct 22 L 0-3 Mount St. Mary, so those three NJRB-sourced results are now two-source confirmed.
  // 2026-11-25 sweep: NJRB team page now lists Oct 30 home vs Delaware Valley as L 1-3 (NJRB record 13-14). NOT ingested - single source: BR's MaxPreps (13-13 final) and Delaware Valley's own MaxPreps schedule both still show no score for 10/30. Flagged for Tom; result left null until a second source posts it.
  // 2026-11-27: PUBLISHED on NJRB alone per Tom (reply to the 11-27 sweep report). NJRB game/21847: Delaware Valley 3, BR 1 (21-25, 11-25, 25-21, 23-25), tagged 'Skyland' (conference crossover, not a Delaware East game - no league flag, league record stays 4-3). BR's MaxPreps still shows 'Report Score' (stamp Nov 5) - its 13-13 final will now differ from our derived 13-14, which matches NJRB.
  { date: 'Fri, Oct 30', time: '5:00 PM', opponent: 'vs Delaware Valley', home: true, location: HOME_VENUE, result: { win: false, score: '1-3', usScore: 1, themScore: 3 } },
  // Added 2026-11-14 sweep: L 2-3 at Fair Lawn, playoff match (set scores BR-FL 20-25, 22-25, 25-23, 26-24, 12-15). Confirmed by BR's MaxPreps schedule (stamp Nov 5, row marked '**' playoff, final 13-13 / 4-3 league), Fair Lawn's own MaxPreps schedule ('vs Bridgewater-Raritan** W 3-2'), and the MaxPreps match page ('lost their away playoff match'). Opponent's own page = the standing cross-listing corroboration technique; NJRB fetch failed, no press recap found. Bracket name (NJSIAA North Jersey Group 4, round) NOT stated on the match page - deliberately left off the label. Time not shown in what was read.
  { date: 'Tue, Nov 3', time: 'TBA', opponent: 'at Fair Lawn (Playoff)', home: false, location: 'TBD — confirm venue (Fair Lawn)', result: { win: false, score: '2-3', usScore: 2, themScore: 3 } },
];
