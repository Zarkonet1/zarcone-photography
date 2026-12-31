// BRHS Panther Girls Varsity Basketball — 2026-27 schedule, single source of
// truth. Same pattern as lib/footballSchedule.js / lib/volleyballSchedule.js:
// the hub page (app/brhs-panther-girls-basketball/page.jsx), the
// AnnouncementBar and the team-stat helpers (lib/teamStats.js) all derive
// Record / Next Game / Latest Result / points per game from this one array.
//
// WHO UPDATES THIS: the daily `brhs-daily-source-sweep` scheduled task, using
// BASKETBALL-SOURCES.md (project root). No coach, player or parent is asked to
// enter anything. Every row must come from a public source (MaxPreps, NJ
// Record Book, BRRSD Athletics) — never invented. tests/girlsBasketball.test.mjs
// validates the shape of every row, so a malformed sweep edit fails `npm test`
// (and therefore ship-website.command) instead of reaching production.
//
// STATUS AS OF 2026-10-27: no 2026-27 schedule is published anywhere public.
// MaxPreps' girls basketball page still shows 2025-26 (last updated Jan 26,
// 2026); NJ Record Book and BRRSD Athletics show no 2026-27 games. Last
// season BRRSD published its preseason preview on Dec 10, 2025, and the opener
// was Dec 16, so expect the 2026-27 schedule in late November or early
// December. Until then this array stays EMPTY and the page shows its
// "schedule coming soon" states. Do not seed it from last season.
//
// ROW SHAPE (dates carry no year; lib/teamSchedule.js resolves the closest
// year, which handles the Dec -> Mar New Year's crossing):
//   {
//     date: 'Wed, Dec 16',            // required, 'Ddd, Mmm D'
//     time: '5:30 PM',                // required ('TBA' if unpublished)
//     opponent: 'vs Pingry',          // required, prefix 'vs' (home) or 'at' (away)
//     home: true,                     // required boolean
//     location: 'Vaughn Stapleton Gymnasium, Bridgewater, NJ', // or 'TBD — confirm venue'
//     league: false,                  // Skyland Conference game (MaxPreps '*' flag)
//     status: 'scheduled',            // 'scheduled' | 'postponed' | 'canceled'
//     postponedFrom: null,            // original date string when status was postponed and rescheduled
//     seniorNight: false,             // true only when a public source says so
//     postseason: null,               // e.g. 'Somerset County Tournament — Round 1'
//     scrimmage: false,               // excluded from record/next game
//     result: null,                   // once final: { win: true, score: '57-14', usScore: 57, themScore: 14 }
//     galleryId: null,                // id of the matching lib/girlsBasketballGalleries.js entry
//     source: 'MaxPreps, NJRB',       // where this row was verified
//   }
//
// Home venue: BRRSD Athletics (Jan 2026 SCT recap) names Vaughn Stapleton
// Gymnasium as the home court. Use the constant below for home rows; use
// 'TBD — confirm venue' for away rows unless a source names the gym.
// UPDATE 2026-11-29 sweep: the school's own athletics site (BRHS Athletics on
// DigitalSports/VantageSportz, brhsathletics.digitalsports.com/team/girls-basketball/
// ?level_id=2&season_id=4&ds_menu=schedule) now publishes the 2026-27 varsity
// schedule. 20 rows match it exactly (date, time, home/away) and are now
// two- or three-source ('BRHS Athletics' added to source). NOT changed, flagged
// to Tom: (1) Sat Dec 12 vs West Morris Central is a SCRIMMAGE on the school
// site (MaxPreps lists it as a game); (2) Franklin is Wed Jan 13 6:00 PM on the
// school site vs Thu Jan 14 6:00 PM here (MaxPreps); (3) Voorhees is 'at
// Voorhees' Sat Jan 16 5:30 PM on the school site (MaxPreps also away) vs Tom's
// 2026-11-27 NJRB call (home 11:30 AM); (4) the school site still lists Sat Jan 23
// vs Princeton 11:30 AM (home), dropped here 11-21 when MaxPreps removed it;
// (5) school site adds scrimmages Dec 7 at Manville and Dec 9 vs Princeton Day,
// the Pete Tierney Holiday Tournament at Summit HS (Dec 28 vs Morris Knolls
// 1:00 PM, Dec 29 TBA), and an SCIAA (Somerset County) tournament placeholder
// Sat Jan 30 10:00 AM; (6) school site labels Sat Feb 20 vs Allentown 'BR Senior
// Day' (seniorNight left false until Tom confirms) and shows it rescheduled
// from 02-03-27, which explains MaxPreps' stale Feb 3 Allentown row.
// 2026-12-14 sweep: NJRB 2026-27 jumped from 11 to 25 upcoming. NJRB added to sources of Dec 22 Mendham, Jan 7 Ridge,
// Jan 9 Warren Hills, Jan 13 Franklin, Jan 26 Watchung Hills, Jan 28 Phillipsburg, Feb 3 New Providence, Feb 4 South
// Plainfield, Feb 6 SPF, Feb 18 Spotswood (NJRB time now 5 PM, matching). NJRB tags Jan 9 Warren Hills and Jan 13 Franklin
// 'Skyland' -> league: true per Tom's 2026-11-28 'go with NJRB' ruling. Jan 23 vs Princeton re-added (NJRB + BRHS Athletics).
// NOT changed: NJRB lists Feb 13 Gov. Livingston and Feb 20 Allentown as AWAY (MaxPreps + BRHS Athletics: home - rows kept
// home); NJRB lists Dec 28 Morris Knolls 1 PM AWAY (MaxPreps home, BRHS Athletics neutral at Summit HS - still not ingested);
// NJRB, like MaxPreps, also carries a duplicate Thu Jan 14 at Franklin (not ingested).
export const HOME_VENUE = 'Vaughn Stapleton Gymnasium, Bridgewater, NJ';

// UPDATE 2026-11-13: loaded from MaxPreps' 2026-27 team schedule (page
// "last updated Nov 12, 2026"), per Tom ("put it on the page, we can confirm
// later"). SINGLE SOURCE — every row is marked source 'MaxPreps (unconfirmed)'.
// The sweep should re-source each row (e.g. 'MaxPreps, NJRB') once NJ Record
// Book, BRRSD or the Panther Playbook corroborates it.
// league: true = MaxPreps '*' flag (page league label 'Skyland - Raritan').
// OMITTED on purpose: MaxPreps also lists 'vs Allentown, Tue Feb 3, 6:00 PM',
// which clashes with 'vs New Providence, Feb 3, 5:30 PM' and duplicates the
// Feb 20 Allentown game. Add it back only if a second source confirms it.
// UPDATE 2026-11-21 sweep: MaxPreps schedule re-stamped 'last updated Nov 20,
// 2026'. Changes mirrored: + Sat Jan 16 at Voorhees, + Tue Jan 19 at Pingry
// (MaxPreps 'TPS*'; NJRB 2026-27 team page names Pingry, Skyland, 4:15 PM -
// two-source), + Thu Feb 18 at Spotswood; - Sat Jan 23 at Princeton (no longer
// on MaxPreps; it was the row's only source). NJRB 2026-27 page lists 3 games
// (Pingry Jan 19, Hillsborough Jan 21, Immaculata Feb 11), all matching
// MaxPreps date/time/site, so those three are now 'MaxPreps, NJRB'.
// Hillsborough: NJRB tags it 'Skyland', MaxPreps has no '*'. Tom ruled
// 2026-11-28 'go with NJRB' - league: true.
// 2026-11-30 sweep: NJRB 2026-27 page now lists 6 upcoming (+ Thu Feb 18 at
// Spotswood, 6:30 PM). Date and site match the row below, but the time
// disagrees: MaxPreps (stamp Nov 20) and BRHS Athletics both say 5:00 PM at
// Spotswood High School. Kept 5:00 PM (two-source); NJRB not added to the
// row's source until its time matches.
export const SCHEDULE_2026_27 = [
// 2026-12-05 sweep: NJRB 2026-27 team page now 0 played / 9 upcoming (was 7): + Tue Dec 15 at Rutgers Prep
//   ('Skyland', 5:30 PM) and + Tue Jan 5 vs Gill St. Bernard's ('Skyland', 5:30 PM). Both match existing rows on
//   date/time/site, so NJRB added to both sources. Rutgers Prep: NJRB tags it 'Skyland' but MaxPreps has no '*'
//   (same pattern as Hillsborough/Immaculata) - applied Tom's 2026-11-28 'go with NJRB' ruling, league false -> true;
//   flagged to Tom. MaxPreps re-stamped Dec 4 2:51pm GMT, same 24 rows. BRHS Athletics unchanged vs 12-04.
// 2026-12-03 sweep: NJRB 2026-27 team page now 0 played / 7 upcoming (was 6): + Tue Feb 9 at Montgomery,
//   'Skyland Raritan', 5:30 PM. Matches the existing row (MaxPreps '@ Montgomery*' 5:30, BRHS Athletics 5:30
//   at 'MHS Main Gym'), so NJRB added to that row's source. Venue left 'TBD' pending Tom's venue decision
//   (school site only). MaxPreps re-stamped Dec 3 12:02am GMT, same 24 rows. BRHS Athletics unchanged vs 12-02.
// 2026-12-02 sweep: MaxPreps re-stamped Dec 1 7:37pm GMT; same 24 rows (stale Feb 3 Allentown still there) but
// Thu Feb 11 vs Immaculata no longer carries the '*' league flag. NJRB still tags Immaculata 'Skyland' (same
// pattern as Hillsborough, which Tom ruled 'go with NJRB' 11-28), so the row keeps league: true; flagged to Tom.
// BRHS Athletics now shows '(Rescheduled from 01-07-27)' on Jan 7 Ridge and '(Rescheduled from 02-11-27)' on
// Feb 11 Immaculata - same date both ways, so likely a time/venue edit with no visible change; rows unchanged.
// The school site now names home games 'BRHS Main Gym' (GL Feb 13 still 'BRHS Old Gym'). NJRB unchanged (6 upcoming).
// 2026-12-01 sweep: MaxPreps schedule re-stamped Nov 30 8:45pm GMT (was Nov 20); rows unchanged vs this file
// except it still carries the stale Feb 3 6:00 PM Allentown row (school site: moved to Feb 20). MaxPreps
// Jan 16 now reads '@ Voorhees 11:30am'. BRHS Athletics (DigitalSports) Jan 16 changed from 5:30 PM to
// 'at Voorhees High School 11:30 AM'. All three sources now agree on 11:30 AM; the remaining conflict is
// home/away only (NJRB home vs MaxPreps + BRHS Athletics away). Row left as Tom's 11-27 call (home).
// BRHS Athletics lists Feb 13 vs Governor Livingston at 'BRHS Old Gym' (single source; row keeps HOME_VENUE).
// 2026-12-07 sweep: MaxPreps re-stamped Dec 7 7:58am GMT and RE-ADDED Sat Jan 23 '@ Princeton 10:00am' (removed
// 11-21). BRHS Athletics still lists Sat Jan 23 vs Princeton 11:30 AM at BRHS Main Gym (home). Date + opponent now
// two-source, but home/away AND time conflict, and NJRB (9 upcoming, unchanged) does not list it. Row NOT added -
// flagged to Tom (decision task). All other MaxPreps rows unchanged vs 12-06 (stale Feb 3 Allentown still listed).
// 2026-12-08 sweep: MaxPreps re-stamped Dec 8 7:57am GMT and ADDED Mon Dec 28 'vs Morris Knolls 1:00pm' (26 rows).
// BRHS Athletics has had this since 11-29 as Pete Tierney Holiday Tournament, Morris Knolls, 1:00 PM, at Summit
// High School (neutral), plus Dec 29 TBA. Date/opponent/time now two-source; venue split (MaxPreps 'vs' = home vs
// school site neutral at Summit HS) and NJRB (9 upcoming, unchanged) doesn't list it. Row NOT added - pending
// Tom's decision item 5 (holiday tournament). No other row changes.
// 2026-12-11 sweep: NJRB 2026-27 now 10 upcoming (+Thu Dec 17 home vs Hunterdon Central, 'Skyland Raritan' 5:30 PM) -
// matches the page row; NJRB added to its sources. MaxPreps re-stamped Dec 11 8:04am GMT (27 rows) and ADDED
// Wed Jan 13 'vs Franklin 6:00pm' while still listing Thu Jan 14 '@ Franklin 6:00pm'. BRHS Athletics lists
// Wed Jan 13 6:00 PM AT Franklin HS. Jan 13 date/time now two-source, but home/away split and MaxPreps carries
// both dates - Jan 14 row NOT changed, pending Tom's call (decision task item 2). Dec 12 WMC still a
// 'Scrimmage' on BRHS Athletics vs MaxPreps 'Next Game' non-league (decision item 1, unanswered).
  // 2026-12-11 Tom decision: Dec 12 WMC is a SCRIMMAGE (school site BRHS Athletics lists it as 'Scrimmage';
  // MaxPreps lists it as a non-league game). scrimmage: true keeps it out of the record and 'next game'.
  { date: 'Sat, Dec 12', time: '10:00 AM', opponent: 'vs West Morris Central', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: true, result: null, galleryId: null, source: 'BRHS Athletics (scrimmage), MaxPreps (per Tom 2026-12-11)' },
  // 2026-12-16 sweep: FINAL L 38-69 - MaxPreps (BR and Rutgers Prep pages, stamp Dec 16 1:05pm GMT) + NJRB game/2661 agree.
  // Venue: Rutgers Prep's own athletics calendar + BRHS Athletics. League flag: NJRB tags it 'Skyland' and CJSR (Dec 14) calls
  // it Skyland Conference play; MaxPreps still says non-league (BR 0-0 league).
  { date: 'Tue, Dec 15', time: '5:30 PM', opponent: 'at Rutgers Prep', home: false, location: 'Rutgers Prep School, Somerset, NJ', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: false, score: '38-69', usScore: 38, themScore: 69 }, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics (league flag per NJRB, per Tom 2026-11-28 ruling)' },
  // 2026-12-18 sweep: FINAL W 47-28 - NJRB game/3420, and the same score and player points in NJ.com's recap summary (read on an
  // aggregator; nj.com itself is blocked to the sweep). MaxPreps (stamp Dec 17 7:04pm GMT, pre-game) has no score yet.
  // 2026-12-19 sweep: AP's Dec 17 statewide score list (baytobaynews.com, 'Thursday's Scores') also has 47-28. MaxPreps still blank.
  { date: 'Thu, Dec 17', time: '5:30 PM', opponent: 'vs Hunterdon Central', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: true, score: '47-28', usScore: 47, themScore: 28 }, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics (result: NJRB, AP, MaxPreps)' },
  // 2026-12-13 sweep: NJRB 2026-27 now 11 upcoming (+Sat Dec 19 Home vs Middlesex, 1 PM, no league tag) - matches this row.
  // 2026-12-16 sweep: tip moved 1:00 PM -> 11:30 AM. NJRB and BRHS Athletics both changed to 11:30 AM (both had 1 PM on 12-13);
  // MaxPreps still lists 1:00 PM (not updated).
  // 2026-12-20 sweep: FINAL W 51-36 - NJRB game/3505 + AP 'Saturday's Scores' (Dec 19). MaxPreps (stamp Dec 18) has no score for Dec 17 or 19.
  { date: 'Sat, Dec 19', time: '11:30 AM', opponent: 'vs Middlesex', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: true, score: '51-36', usScore: 51, themScore: 36 }, galleryId: null, source: 'NJRB, BRHS Athletics (time); MaxPreps (date) (result: NJRB, AP, MaxPreps)' },
  // 2026-12-23: FINAL W 38-26 - NJRB game/3582, MaxPreps (stamp Dec 23 2:35am GMT) and AP 'Tuesday's Scores' agree. Venue: BRHS Athletics.
  { date: 'Tue, Dec 22', time: '7:00 PM', opponent: 'at West Morris Mendham', home: false, location: 'West Morris Mendham High School, Mendham, NJ', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: true, score: '38-26', usScore: 38, themScore: 26 }, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics (result: NJRB, MaxPreps, AP)' },
  // 2026-12-22 sweep: Dec 28 ADDED. NJRB, MaxPreps and BRHS Athletics all list Morris Knolls, Mon Dec 28, 1:00 PM. Held since 12-08 only
  // because the site was split. NJRB now tags it 'In-Season Tournament', away, which fits BRHS Athletics (Pete Tierney Holiday Tournament,
  // 'at Morris Knolls', Summit High School); MaxPreps' 'vs' (home) is the outlier. Venue is from BRHS Athletics only. The Dec 29 second
  // game (TBA, BRHS Athletics only) is not added until an opponent is named.
  // 2026-12-29 sweep: FINAL L 34-44 - NJRB game/3641, CJSR (Dec 28) and AP 'Monday's Scores' agree. MaxPreps (stamp Dec 24) has no score yet.
  { date: 'Mon, Dec 28', time: '1:00 PM', opponent: 'at Morris Knolls', home: false, neutral: true, siteLabel: 'Neutral', location: 'Pete Tierney Holiday Tournament, Summit High School, Summit, NJ', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: false, score: '34-44', usScore: 34, themScore: 44 }, galleryId: null, source: 'NJRB, BRHS Athletics, MaxPreps, CJSR (date/time); venue: BRHS Athletics, CJSR (2026-12-28 sweep); result: NJRB, CJSR, AP (2026-12-29 sweep)' },
  // 2026-12-29 sweep: Dec 29 ADDED. CJSR names the pairing (consolation game vs A.L. Johnson, who lost 34-46 to Summit; NJRB agrees on that
  // score). BRHS Athletics and the Skyland Conference site list the date, event and Summit HS, with time and opponent still TBA.
  // 2026-12-29 evening sweep: FINAL W 53-42 - NJRB game/5056 (also on both NJRB team schedules). Single source so far: MaxPreps, AP and CJSR
  // had not posted it by about 8:35 PM ET. 2026-12-30 sweep: CJSR's Dec 29 roundup has the same 53-42, so now two sources.
  { date: 'Tue, Dec 29', time: 'TBA', opponent: 'vs A.L. Johnson', home: false, neutral: true, siteLabel: 'Neutral', location: 'Pete Tierney Holiday Tournament (consolation game), Summit High School, Summit, NJ', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: { win: true, score: '53-42', usScore: 53, themScore: 42 }, galleryId: null, source: 'CJSR, NJRB (opponent); BRHS Athletics, CJSR (date, venue) (2026-12-29 sweep); result: NJRB (2026-12-29 evening sweep), CJSR (2026-12-30 sweep), TAPinto (2026-12-31 sweep)' },
  { date: 'Tue, Jan 5', time: '5:30 PM', opponent: 'vs Gill St. Bernard\'s', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Thu, Jan 7', time: '5:30 PM', opponent: 'vs Ridge', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Sat, Jan 9', time: '11:30 AM', opponent: 'at Warren Hills Regional', home: false, location: 'TBD — confirm venue', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics (league flag per NJRB, per Tom 2026-11-28 ruling)' },
  // 2026-11-23 sweep: NJRB 2026-27 team page now lists 5 upcoming (was 3): + Tue Jan 12 Home vs Mount St. Mary
  // (Skyland Raritan, 5:30 PM) - matches MaxPreps date/time/home/league, so this row is now two-source.
  { date: 'Tue, Jan 12', time: '5:30 PM', opponent: 'vs Mount St. Mary Academy', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  // 2026-12-11 Tom decision: Franklin moved Thu Jan 14 -> Wed Jan 13 6:00 PM, AWAY at Franklin HS (school site).
  // MaxPreps (stamp Dec 11) carries both 'vs Franklin' Jan 13 and '@ Franklin' Jan 14 - treated as a half-done edit.
  { date: 'Wed, Jan 13', time: '6:00 PM', opponent: 'at Franklin', home: false, location: 'Franklin High School', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'BRHS Athletics, NJRB, MaxPreps (date/time; per Tom 2026-12-11; league flag per NJRB, per Tom 2026-11-28 ruling)' },
  // RESOLVED 2026-11-27 per Tom: NJRB is correct - Sat Jan 16 vs Voorhees 11:30 AM is a HOME Skyland
  // league game. MaxPreps (stamp Nov 20) still lists '@ Voorhees' with no '*'; superseded by Tom's call.
  { date: 'Sat, Jan 16', time: '11:30 AM', opponent: 'vs Voorhees', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'NJRB (confirmed by Tom 2026-11-27)' },
  { date: 'Tue, Jan 19', time: '4:15 PM', opponent: 'at Pingry', home: false, location: 'TBD — confirm venue', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Thu, Jan 21', time: '5:30 PM', opponent: 'vs Hillsborough', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics (league flag per NJRB, confirmed by Tom 2026-11-28)' },
  // 2026-12-14 sweep: NJRB now lists Sat Jan 23 HOME vs Princeton 11:30 AM (no league tag), matching BRHS Athletics
  // (BRHS Main Gym, 11:30 AM). Two-source; MaxPreps' '@ Princeton 10:00am' is the outlier. Row re-added.
  { date: 'Sat, Jan 23', time: '11:30 AM', opponent: 'vs Princeton', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'NJRB, BRHS Athletics' },
  { date: 'Tue, Jan 26', time: '5:30 PM', opponent: 'at Watchung Hills Regional', home: false, location: 'TBD — confirm venue', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Thu, Jan 28', time: '7:00 PM', opponent: 'at Phillipsburg', home: false, location: 'TBD — confirm venue', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Wed, Feb 3', time: '5:30 PM', opponent: 'vs New Providence', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Thu, Feb 4', time: '5:30 PM', opponent: 'at South Plainfield', home: false, location: 'TBD — confirm venue', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Sat, Feb 6', time: '12:30 PM', opponent: 'at Scotch Plains-Fanwood', home: false, location: 'TBD — confirm venue', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Tue, Feb 9', time: '5:30 PM', opponent: 'at Montgomery', home: false, location: 'TBD — confirm venue', league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Thu, Feb 11', time: '5:30 PM', opponent: 'vs Immaculata', home: true, location: HOME_VENUE, league: true, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Sat, Feb 13', time: '11:30 AM', opponent: 'vs Governor Livingston', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, BRHS Athletics' },
  { date: 'Thu, Feb 18', time: '5:00 PM', opponent: 'at Spotswood', home: false, location: 'TBD — confirm venue', league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, NJRB, BRHS Athletics' },
  { date: 'Sat, Feb 20', time: '11:30 AM', opponent: 'vs Allentown', home: true, location: HOME_VENUE, league: false, status: 'scheduled', postponedFrom: null, seniorNight: false, postseason: null, scrimmage: false, result: null, galleryId: null, source: 'MaxPreps, BRHS Athletics' },
];

// Rows that count as games for record/next-game purposes. Canceled games stay
// visible in the full schedule table (struck through) but never count.
export function countedGames(schedule = SCHEDULE_2026_27) {
  return schedule.filter((g) => g.status !== 'canceled');
}

// BR's played Raritan DIVISION games: regular-season league games against the teams in the standings table. `league: true` alone
// is wider, covering any Skyland Conference game (Rutgers Prep, Pingry, Gill St. Bernard's are Delaware Division).
export function divisionGamesPlayed(teams, schedule = SCHEDULE_2026_27) {
  const names = new Set(teams.map((t) => t.team));
  return countedGames(schedule).filter(
    (g) => g.league && g.result && !g.postseason && !g.scrimmage && names.has(g.opponent.replace(/^(vs|at) /, ''))
  );
}
