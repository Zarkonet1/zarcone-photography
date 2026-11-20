// Shared BRHS Panther Football schedule data — single source of truth.
//
// Lives here (not inline in app/brhs-panther-football/page.jsx) so both the
// football page itself AND components/AnnouncementBar.jsx (which narrows its
// "Upcoming" content to football-only on the football page — Media Day,
// Season Opener / Next Game) can derive the same Record / Next Game / Latest
// Result without duplicating data. Don't hand-edit a second copy anywhere —
// that duplication is exactly what caused the coach-tenure stat to go stale
// before (see CLAUDE.md "Known issues").
//
// 2026 schedule as published by MaxPreps / Big Central Conference (subject to
// change — confirm kickoff times before heading to games).
// TIER 1: `result` is the single source of truth for this season. Leave it
// `null` until the game is played, then set it to { win: true/false, score:
// '21–14', usScore: 21, themScore: 14 } — Record, Next Game, and Latest
// Result (in the football page's SEASON_TRACKER, and the AnnouncementBar's
// football-only feed) all derive from this array automatically. Don't also
// hand-edit those; that duplication is what goes stale.
//
// `usScore`/`themScore` added 2026-08-25 for the dashboard rebuild's dynamic
// hero (needs BRHS's score and the opponent's score as separate numbers to
// render "BRHS 28 / WOODBRIDGE 17" — the pre-existing `score` string like
// '21-14' can't be split reliably, home/away order isn't consistent in it).
// Keep `score` too — still used by the existing schedule table's Result
// column. Fill both when a result posts.
//
// `location` added same day for the dashboard hero's venue line. Home games
// verified via web search: Bridgewater-Raritan's own field is Basilone
// Memorial Field (Bridgewater, NJ) — matches the existing RESULTS_2025 sectional-final
// copy elsewhere on the page ("Basilone Memorial Field"). Away game venues
// are NOT yet confirmed — placeholder 'TBD — confirm venue' below for each.
// Fill in from BRRSD's Game Sites page (hs.brrsd.org/athletics/game-sites)
// or each opponent's own site before these render on the live dashboard.
const HOME_FIELD = 'Basilone Memorial Field, Bridgewater, NJ';

export const SCHEDULE_2026 = [
  // Corrected 2026-08-13: had shown 7:00 PM since the game was first added,
  // matching all 3 public schedule sources (BR's own MaxPreps, Woodbridge's
  // own MaxPreps, On3) — flagged as a discrepancy 2026-08-09 when Evan
  // Fromberg's (BRHS Football Asst. Coach/Director of Ops) Aug 8 email to
  // football families stated 6 PM. Held at 7 PM for several sweeps (3-vs-1
  // against the email) pending direct confirmation. Tom confirmed directly
  // with Fromberg on 2026-08-13: both Fromberg and Head Coach D.J. Catalano
  // say 6 PM — this direct program correspondence outranks the lagging
  // public aggregators. Corrected to 6:00 PM.
  // POSTPONED 2026-08-27: Evan Fromberg emailed football families at 11:46 AM
  // ET ("BRHS Football schedule change- please share..") that the varsity
  // opener moved from tonight (Thu 8/27) to tomorrow, Fri 8/28, 6 PM, same
  // site (Woodbridge HS) — weather. Direct Tier 1a program correspondence,
  // no second source needed. Same email also moved freshman (10 AM) and JV
  // (~12 PM, following freshman) to Monday 8/31 on the "1000s field" — not
  // reflected here since this array only tracks the varsity schedule.
  //
  // `postponedFrom` drives NextGameHero's temporary "postponed" banner
  // (components/team-dashboard/NextGameHero.jsx) — it only renders on the
  // original date (today, 8/27), self-expires the moment the calendar rolls
  // to 8/28 (no redeploy needed), and is otherwise inert. Safe to leave in
  // place after the game is played; harmless dead data at that point. Remove
  // once next season's schedule replaces this array.
  // FINAL 2026-08-28 (confirmed via CJ Sports Radio recap, published 2026-08-29T00:48:57Z —
  // https://cjsportsradio.com/2026/08/28/sophomore-qb-baxter-shines-as-no-6-bridgewater-raritan-opens-26-with-28-7-win-at-no-8-woodbridge/):
  // BR won 28-7. Sophomore J.B. Baxter (not senior Evan Woodring) won the starting QB job —
  // 13/20, 253 yds, 3 TD, 1 INT, including a 48-yd TD pass to Woodring (moved to a receiving
  // role). Jahmier Black: 118 rush yds, 1 TD (3-yd, 3rd quarter). BR ranked No. 6, Woodbridge
  // No. 8. Team totaled 448 yards of offense.
  // Additional coverage found 2026-08-29 (Tom's call: publish the additional sources rather
  // than pick a winner on this detail) — TAPinto's Woodbridge/Carteret edition and
  // MyCentralJersey (Andy Mendlowitz) both independently put the Woodring TD pass at 47 yds,
  // not 48, and agree with each other on the fuller scoring sequence: Woodbridge tied it 7-7
  // in the 2nd quarter on a Dylan Stephen 28-yd TD run before Baxter's 64-yd TD pass to Jack
  // Winne put BR ahead for good; Baxter's 3rd TD pass went 30 yds to Jasper Schwamberger.
  // CJSR's 48-yd figure is left as-is above rather than "corrected" — three outlets, minor
  // disagreement on one play's exact yardage, not resolved. Both new articles added to
  // ARTICLES in page.jsx so readers can see all the coverage directly. Not rendered anywhere
  // on the live site itself — this comment is sourcing detail only.
  { date: 'Fri, Aug 28', time: '6:00 PM', opponent: 'at Woodbridge', home: false, location: 'Woodbridge HS', result: { win: true, score: '28-7', usScore: 28, themScore: 7 }, postponedFrom: 'Thu, Aug 27' },
  // Added 2026-07-30: newly confirmed on MaxPreps as of a Jul 29 update on
  // both BR's own schedule page AND St. Joseph's own schedule page (mutual
  // cross-listing) — this is the same game PJR's team preview had listed as
  // an extra since 2026-07-17, which had gone unconfirmed by MaxPreps/On3
  // every sweep since. On3 hasn't picked it up yet; not held back on that
  // basis since both sides of the MaxPreps listing agree with each other.
  // Result added 2026-09-05 (2nd sweep run): confirmed L 36-43 via CJ Sports
  // Radio's game recap (published 2026-09-05, high-scoring back-and-forth —
  // BR led 29-28 in the 4th before St. Joseph (No. 2, undefeated in openers
  // under coach Bill Tracy since 2023) answered with 15 unanswered points)
  // and independently corroborated by the MaxPreps box score (PF 36/PA 43).
  // No TAPinto/MyCentralJersey recap had published yet as of this sweep —
  // same-day publish lag, consistent with pattern.
  { date: 'Sat, Sep 5', time: '1:00 PM', opponent: 'at St. Joseph (Metuchen)', home: false, location: 'Brenner Family Field, Metuchen, NJ', result: { win: false, score: '36-43', usScore: 36, themScore: 43 } },
  // Corrected 2026-08-01: this had shown Thu, Sep 10, 6:00 PM since the game
  // was first added, but BR's own MaxPreps page began showing Fri, Sep 11,
  // 4:00 PM starting 2026-07-30 and held there for 3 straight sweeps (flagged
  // as an unresolved anomaly on 07-30 and 07-31, held back each time by a 2-1
  // read against it: Hillsborough's own MaxPreps page, last updated Jul 15 —
  // i.e. BEFORE the change appeared — plus a lagging On3 listing). Today,
  // PJR's team preview (re-fetched in full) independently states "Friday,
  // 9/11, Hillsborough at home, 4 PM" — a second, independent source agreeing
  // with the new MaxPreps date/time. Given PJR has now been vindicated on
  // all 3 of its previously-unconfirmed "extra" games this same sweep (St.
  // Joseph, Westfield, Watchung Hills), and both holdout sources are
  // demonstrably stale/lagging (same pattern as St. Joseph's slow On3
  // pickup), the weight of evidence flipped — corrected to Sep 11, 4:00 PM.
  // Result added 2026-09-12 sweep: confirmed W 40-14 via MaxPreps box score/
  // recap (final Bridgewater-Raritan 40, Hillsborough 14, first Big Central -
  // American Silver league game of the season for both) and independently
  // corroborated by SI's Sep 11 NJ final-scores roundup. BR advances to 2-1
  // overall / 1-0 league; Hillsborough drops to 1-2. No press recap (CJSR/
  // TAPinto/MyCentralJersey) had published as of this sweep — same publish
  // lag as prior same-night results — so individual player stats for this
  // game aren't yet reflected in lib/footballStats.js; pick up next sweep.
  { date: 'Fri, Sep 11', time: '4:00 PM', opponent: 'vs Hillsborough', home: true, league: true, location: HOME_FIELD, result: { win: true, score: '40-14', usScore: 40, themScore: 14 } },
  // Result added 2026-09-18 sweep (2nd run, post-game): confirmed W 7-3 via
  // MaxPreps box score/recap and independently corroborated by CJ Sports
  // Radio's full game recap (published 2026-09-19T02:26 GMT, "Panthers'
  // pick up long-awaited win over Red Devils" — BR's first win over Ridge
  // since 2015, snapping an 8-game Ridge win streak dating to 2018).
  // Jahmier Black scored the game's only TD (7-yd run, 1:19 left in the
  // 2nd); Ridge's only points were a 29-yd Herik Villalba-Ozuna field goal
  // with 8:55 left in the 4th; Jack Winne's 2nd INT of the game sealed it.
  // BR advances to 3-1 overall / 2-0 league; Ridge drops to 2-1 overall / 0-1 league.
  { date: 'Fri, Sep 18', time: '6:00 PM', opponent: 'vs Ridge', home: true, league: true, location: HOME_FIELD, result: { win: true, score: '7-3', usScore: 7, themScore: 3 } },
  // Added 2026-08-01: newly confirmed on MaxPreps (BR's own schedule page
  // jumped from 7 to 9 games as of the Aug 1 update) — same mutual
  // cross-listing corroboration technique used for St. Joseph on 2026-07-30:
  // Westfield's own MaxPreps page independently lists this identical game
  // (9/26, 1:00 PM @ Bridgewater-Raritan). Not a league/division opponent
  // (Westfield plays Big Central American Gold, not BR's American Silver),
  // so no league: true flag.
  // CORRECTED 2026-09-23 sweep: home -> AWAY, at Gary Kehler Stadium,
  // Westfield. Conflict first flagged 2026-09-21 (Todoist 6hXrwfW86554FJ29):
  // Evan Fromberg's Sep 21 family email (Tier 1a, direct program
  // correspondence) says "Saturday at Westfield 1 PM... Gary Kehler stadium
  // at 751 Rahway Ave, Westfield." A second, independent source now agrees:
  // Hi's Eye Sports (hiseyesports.org — Westfield HS's student sports outlet)
  // lists this game's venue as Gary Kehler Stadium on both its 2026-27
  // football schedule table and the game's own event page. Two more
  // independent sources, same sweep: NJRecordBook's BR team page lists it
  // "Sat Sep 26 · Westfield · Away · 1 PM", and CJ Sports Radio's Week 4
  // Top Ten (2026-09-21) says the Panthers "visit Westfield for a 1:00 kick
  // Saturday afternoon." 4 sources vs. MaxPreps. That clears the
  // two-independent-source bar and matches the Woodbridge-kickoff precedent
  // (direct program correspondence beat lagging aggregators). BR's and
  // Westfield's own MaxPreps pages both STILL show BR hosting as of
  // 2026-09-23 (BR's last updated Sep 21) — treated as stale, same as
  // Woodbridge's 7pm listing was. Re-check MaxPreps next sweep.
  // Result added 2026-09-26 sweep (4th run): confirmed W 20-0 via two
  // independent sources — MaxPreps (team page, schedule page, and the
  // individual game page all agree, "Bridgewater-Raritan 20, Westfield 0")
  // and BRRSD's own athletics news feed (cr.brrsd.org/o/brrhs/article/3154090,
  // published same day: "Bridgewater-Raritan pitched a 20-0 shutout over
  // Westfield High School during a rain-free but breezy afternoon on
  // Saturday, September 26, at Kehler Stadium in Westfield" — independently
  // confirms the away venue already corrected above). BRRSD names Trent
  // Levash, Jamelle Jones, James Locrotondo, and Evan Woodring as defensive
  // standouts (stopped Westfield twice deep in BR territory) and Jahmier
  // Black (spelled "Jahmire" in this BRRSD piece) as the offensive workhorse.
  // Two more sources found 2026-09-27, both Tom-flagged: (1) NJ.com High
  // School Sports (Advance Local) — "Okolo two TDs spark Bridgewater-Raritan
  // football over Westfield" — nj.com blocks automated fetching, so only
  // the headline's claim (Jonathan Okolo, a real BR senior RB/DE per his
  // MaxPreps profile, scored two touchdowns) was usable at first. (2)
  // TAPinto — "Football: Bridgewater-Raritan Blanks Westfield, 20-0" —
  // oddly syndicated under the West Essex edition rather than BR's or
  // Westfield's own (canonical URL confirmed); confirms score/location,
  // body not fetchable (same TAPinto JS-rendering limitation documented in
  // VOLLEYBALL-SOURCES.md).
  // Re-fetched BRRSD's article same day (Tom linked the www.brrsd.org
  // mirror directly) and got fuller body text than the cr.brrsd.org mirror
  // first found — now have a real TD split: Jonathan Okolo 2 TDs, Jahmier
  // Black 1 TD (matches NJ.com's Okolo figure exactly, 2-source agreement),
  // plus a fuller defensive shout-out list (linemen Trent Levash and Nick
  // Bogolashvilli, end Jamelle Jones, linebackers Anthony Lorino and Nick
  // Crovelli, corner James Locrotondo, safety Evan Woodring). Still no
  // yardage/attempt-level box-score figures from any source, so no
  // lib/footballStats.js entry added yet (no-fabrication rule) — pick up
  // if/when NJRB posts its box score. BR improves to 4-1 overall (still
  // 2-0 league — Westfield is non-league); Westfield drops to 1-4.
  { date: 'Sat, Sep 26', time: '1:00 PM', opponent: 'at Westfield', home: false, location: 'Gary Kehler Stadium, 751 Rahway Ave, Westfield, NJ', result: { win: true, score: '20-0', usScore: 20, themScore: 0 } },
  // Result added 2026-10-03 sweep: W 35-18 — BR improves to 5-1 (still 2-0
  // league; Hunterdon Central is non-league per MaxPreps' own record
  // display, though NJRB tags the game "Big Central"). Confirmed by MaxPreps
  // (BR schedule page + two auto-generated recaps, "Bridgewater-Raritan Pulls
  // Away from Hunterdon Central") and independently by NJRB (BR team page
  // schedule table + box score njrecordbook.com/football/game/18574/) and
  // CJ Sports Radio's Friday roundup ("#6 Bridgewater-Raritan 35, Hunterdon
  // Central 18"). NJRB's box score carries only Hunterdon Central's stat
  // lines — no BR individual stats reported — so no WEEKLY_BOX_SCORES_2026
  // entry yet (no-fabrication rule). Hunterdon Central falls to 1-5.
  { date: 'Fri, Oct 2', time: '6:00 PM', opponent: 'vs Hunterdon Central', home: true, location: HOME_FIELD, result: { win: true, score: '35-18', usScore: 35, themScore: 18 } },
  // Location updated 2026-10-08 from Evan Fromberg's 10.8 family email ("Union HS... 2369 Morris Ave, Union NJ"), which also confirms the 7 PM kickoff and a Hudl livestream.
  // FINAL 2026-10-10: BR won 28-7 at Union (6-1 overall, 2-0 league) — MaxPreps (updated Oct 10 1:35am GMT) + NJRB team page/game 18798 agree. No press recap found yet; NJRB player stats posted by 2026-10-12 (game/18798, folded into lib/footballStats.js).
  { date: 'Fri, Oct 9', time: '7:00 PM', opponent: 'at Union', home: false, location: 'Union High School, 2369 Morris Ave, Union, NJ', result: { win: true, score: '28-7', usScore: 28, themScore: 7 } },
  // FINAL 2026-10-17: BR lost 14-35 at Phillipsburg (6-2 overall, 2-1 league; three-way American Silver title split with Ridge + Phillipsburg) — MaxPreps game page + NJRB team page/game 18918 + CJSR Oct 17 roundup all agree.
  { date: 'Fri, Oct 16', time: '7:00 PM', opponent: 'at Phillipsburg', home: false, league: true, location: 'TBD — confirm venue (Phillipsburg HS)', result: { win: false, score: '14-35', usScore: 14, themScore: 35 } },
  // Added 2026-08-01: same corroboration as Westfield above — Watchung Hills
  // Regional's own MaxPreps page independently lists this identical game
  // (10/23, 7:00 PM vs Bridgewater-Raritan, i.e. BR travels). Watchung Hills
  // plays Big Central Liberty Silver, not BR's American Silver — no league
  // flag. This is the last of the 3 "extra" games PJR's team preview had
  // predicted since 2026-07-17 (St. Joseph, Westfield, Watchung Hills) —
  // all 3 are now independently confirmed via MaxPreps, closing out a
  // discrepancy tracked across 15+ sweeps.
  // CORRECTED 2026-09-23 sweep: away -> HOME. The Aug 1 note above read
  // Watchung Hills' listing as "BR travels," but as of today two
  // independent sources both say BR hosts: (1) BR's own MaxPreps schedule
  // ("10/23 7:00pm vs Watchung Hills Regional") and the shared MaxPreps
  // game page ("WHRHS Varsity Football @ Bridgewater-Raritan... Game
  // Details: Bridgewater-Raritan High School," GoFan tickets sold by BR);
  // (2) NJRecordBook's BR team page ("Fri Oct 23 · Watchung Hills · Home").
  // KICKOFF DISCREPANCY, flagged not resolved: MaxPreps says 7:00 PM, NJRB
  // says 6 PM. Kept MaxPreps' 7:00 PM (unchanged from before); re-check
  // both next sweep and confirm with Fromberg closer to the date.
  // KICKOFF SET TO 6:00 PM 2026-09-29 (Tom's call: "err early" until he can
  // confirm). Supporting evidence: Evan Fromberg's Jul 25, 2026 season-
  // schedule email (Tier 1a, highest authority) lists "10/23/2026 Watchung
  // Hills Home 6:00 PM Senior Night," matching NJRB; his Sep 27 email
  // reconfirms Fri Oct 23 home Senior Night but gives no time. MaxPreps'
  // 7:00 PM is the outlier. Re-check if MaxPreps/Fromberg later change it.
  { date: 'Fri, Oct 23', time: '6:00 PM', opponent: 'vs Watchung Hills Regional', home: true, location: HOME_FIELD, result: { win: true, score: '28-7', usScore: 28, themScore: 7 } }, // result added 2026-10-24 per NJRB game/19096 (final only; box score not yet posted)

  // Added 2026-10-26 sweep: NJSIAA playoff quarterfinal at Passaic County Tech, Fri Oct 30.
  // Two independent sources agree on game/date/site: NJRecordBook's BR team page ("Fri Oct 30 · Passaic Tech (NJSIAA Quarterfinal) · Away")
  // and BR's MaxPreps schedule (stamp Oct 26 9:28am GMT: Oct 30, Passaic County Tech, Away, playoff marker). 6:00 PM kickoff is MaxPreps-only
  // (NJRB lists no time) and venue address not confirmed — re-check both and the NJSIAA bracket; seed not listed on either page.
  // Updated 2026-10-27: seed 'No. 5' per CJSR Oct 26 Top Ten (single source, added at Tom's direction). Venue address 45 Reinhardt Road, Wayne NJ 07470 per Fromberg's Oct 25 'Senior Week and Playoffs Update' email; he says start 'likely 6 PM' (not final; start time/tickets to follow).
  { date: 'Fri, Oct 30', time: '6:00 PM', opponent: 'at Passaic County Tech (Quarterfinal)', home: false, playoff: true, location: 'Passaic County Tech, 45 Reinhardt Road, Wayne, NJ 07470', result: { win: false, score: '0-35', usScore: 0, themScore: 35 } }, // result added 2026-10-31 sweep: score 35-0 Passaic Tech per BRRSD article 3226515 (Oct 31, single-source for the score); NorthJersey.com via Yahoo (Oct 31) independently confirms the Passaic Tech win and BR's 7-3 final record but gives no final score. NJRB/MaxPreps not yet reachable/posted - re-check score on NJRB next sweep. 2026-11-20 sweep: BR's MaxPreps football page now lists Fri Oct 30 L 0-35 vs Passaic County Tech (7-3 / 2-1 league) - score now two-source (BRRSD + MaxPreps). MaxPreps 'Schedule at a Glance' box dates it Sat 10/31 (internal MaxPreps inconsistency; BRRSD + results list say Fri Oct 30, kept).
];
