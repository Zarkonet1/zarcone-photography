// Shared BRHS Panther Wrestling dual-meet schedule data — mirrors
// lib/footballSchedule.js. Single source of truth for both the wrestling
// page's Record/Next Match tracker and the wrestling-only Upcoming bar
// (components/AnnouncementBar.jsx) — don't hand-edit a second copy anywhere.
//
// TIER 1 REFACTOR (2026-07-10): dual-meet schedule for 2026-27. MaxPreps has
// not published one yet (confirmed empty as of this writing), so this starts
// empty and Record/Next Match fall back to the honest "preseason" text — and
// the wrestling Upcoming bar simply won't show a Next Match item until this
// fills in (it'll show only whatever wrestling-tagged events exist in
// lib/events.js, or disappear entirely on the wrestling page if there are
// none — it never falls back to football or sitewide content). Once dates
// are released, add entries here the same way as football's SCHEDULE_2026 —
// { date, opponent, home, result: null } — and Record / Next Match
// everywhere start deriving automatically. Tournament placements
// (Districts/Regions/States) still go in RESULTS_2025_26 on the wrestling
// page as hand-written result strings — those aren't simple win/loss and
// shouldn't be forced into this array. See lib/teamSchedule.js for why.
//
// UPDATE 2026-11-13 (per Tom): 2026-27 schedule loaded from the preliminary
// schedule Coach Murphy gave Tom (screenshot, received 2026-11-13). EVERY ROW
// IS TENTATIVE (tentative: true) until MaxPreps / BRRSD / Trackwrestling or
// another independent source confirms it — the daily sweep should flip
// `tentative` to false and update `source` row by row as it confirms them.
// Times intentionally omitted per Tom ('TBA', or the sheet's own 'All Day' /
// 'All Afternoon' wording). Home/away and B/G come straight from the sheet;
// rows with no B/G marking carry squad: null rather than a guess.
// Locations Tom supplied: Boys Districts at BRHS; Girls Districts TBD;
// Regions (B & G) at Union High School; States at Boardwalk Hall.
// Interpretations to confirm (flagged to Tom 2026-11-13):
//  - 'Emerson Park/Ridge (Host)' read as the Emerson/Park Ridge co-op team.
//  - 'North Highlands' read as Northern Highlands Regional.
//  - 'Counties Boys' read as the Somerset County Tournament.
//  - 'Bound Brook Rec. Night' kept verbatim (not assumed to be a dual).
//  - Sam Cali / Skyland / team-sectional hosts left TBD (sheet gives no site).
//
// FULL_SCHEDULE_2026_27 = everything (duals, tri/quads, tournaments, events,
// postseason) — drives the schedule table, Next Match hero and the Upcoming
// bar. DUAL_SCHEDULE_2026_27 = duals only — drives the W-L record, so
// tournaments/quads never get forced into a single win/loss.
// UPDATE 2026-11-29 sweep: the school's own athletics site (BRHS Athletics on
// DigitalSports/VantageSportz, brhsathletics.digitalsports.com, boys + girls
// varsity wrestling 2026-27 schedules) now lists the season. 27 rows whose
// date + opponent/event + site match were flipped to tentative: false and
// re-sourced; locations filled only where that site names the venue. Times
// still omitted per Tom's 2026-11-13 instruction, even though the site lists
// them. Left tentative on purpose: Dec 20 Somerville Jamboree and Jan 30
// Skyland Tournament (not on the site); Jan 8 (site lists a boys AND girls
// MATCH vs Bound Brook, sheet says 'Rec Night'); Feb 1-7 team-sectional
// placeholders; Feb 25-27 States (site's 'BRHS Main Gym' venue is a
// placeholder). Not added (single source, flagged to Tom): girls Wed Jan 27
// at Hunterdon Central 5:30 PM. Site calls Feb 13/14 'NJSIAA District 16'.
// UPDATE 2026-12-04 sweep: MaxPreps now publishes a 2026-27 BR varsity wrestling
// schedule (6 duals: Dec 18 Bernards, Dec 23 Ridge, Jan 2 at Montgomery, Jan 6
// North Hunterdon, Jan 22 Voorhees, Jan 25 at Somerville). All six match the rows
// below on date/opponent/home-away, so MaxPreps was added to their source. Times
// still omitted per Tom; note MaxPreps lists Jan 2 at Montgomery at 11:00 AM vs
// 10:00 AM on BRHS Athletics (other five times agree across both sites).
// UPDATE 2026-12-14 sweep: MaxPreps 2026-27 now lists 14 events (was 6). Newly matched and MaxPreps added to source:
// Dec 16 at Immaculata, Dec 19 at Moorestown, Dec 30 home quad (MaxPreps shows Hackettstown + Pennsville only, no Vernon),
// Jan 13 at Phillipsburg, Jan 20 at Manville, Jan 28 at Newton. MaxPreps also lists Fri Jan 8 6:00 PM vs Bound Brook as a
// home dual; this file carries 'Bound Brook Rec Night' (event, tentative) - left unchanged, flagged. Times still omitted per Tom.
// UPDATE 2026-12-16 sweep: Dec 13 girls Dessino placements added (TAPinto). Dec 20 Somerville girls jamboree now on BRHS
// Athletics (row stays tentative: its JV Boys at Ridge half is unconfirmed). Fri Dec 18 Bernards start time conflicts: MaxPreps +
// BRRSD article 3663265 say 6:00 PM, BRHS Athletics says 7:00 PM (Old Gym). RESOLVED 2026-12-16 per Tom: varsity is 7:00 PM.
// Only that row carries a time; all other times still omitted per Tom (2026-11-13).
// UPDATE 2026-12-17 sweep: Dec 16 at Immaculata L 10-57. Score is from one outlet, Garden State HS Wrestling (both its BR and
// Immaculata team pages); NJ.com's headline confirms an Immaculata win but was not opened. MaxPreps still says 'Score Not Reported' and
// MyCentralJersey's daily results page (Dec 16, 8:57 PM ET) does not list the dual. RESOLVED 2026-12-18: Tom was at the match and confirms 10-57. Do not re-flag.
// UPDATE 2026-12-18 (Tom, night of the match): Bernards W 69-11. Bout results list 69-12; Bernards lost one team point for a bench
// infraction, so 69-11 is the official final (scoreboard photo agrees). An outlet showing 69-12 is not a conflict - do not re-flag.
export const FULL_SCHEDULE_2026_27 = [
  { date: "Fri, Dec 11", opponent: "at Delaware Valley · JV Jamboree", home: false, siteLabel: "Away", type: "Varsity Girls / JV Jamboree", dual: false, squad: "Girls (V) · JV", time: "All Afternoon", location: "Delaware Valley Regional High School (Hutch Gym), Frenchtown, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sat, Dec 12", opponent: "Dessino Invitational", home: false, siteLabel: "Away", type: "Tournament", dual: false, squad: "Boys", time: "All Day", location: "Middlesex High School, Middlesex, NJ", note: "Team champions (15 teams). Champions: Chartowich (106), Churpakovich (138), McCann (190, Upper Weight OW). Runners-up: Garcia (126), Barnwell (132). 3rd: Vella (165). 4th: Mayo (113).", tentative: false, result: { win: true, score: "1st Place · 178 pts" } /* added 2026-12-14: MyCentralJersey (Mendlowitz) results + roundup via Yahoo Sports, NJ.com via NewsBreak; missed by the 12-13 and 12-14 sweeps */, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sun, Dec 13", opponent: "Dessino Invitational", home: false, siteLabel: "Away", type: "Tournament", dual: false, squad: "Girls", time: "All Day", location: "Middlesex High School, Middlesex, NJ", note: "Kelly champion at 100; A. Gonzalez runner-up at 120 (inaugural girls event).", tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; placements: TAPinto (Dec 14 2026), 2026-12-16 sweep" },
  { date: "Wed, Dec 16", opponent: "at Immaculata", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: { win: false, score: "10-57", usScore: 10, themScore: 57 }, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep); result: Garden State HS Wrestling (2026-12-17 sweep), confirmed by Tom, who was at the match (2026-12-18)" },
  { date: "Fri, Dec 18", opponent: "vs Bernards", home: true, siteLabel: "Home", type: "Dual", dual: true, squad: null, time: "7:00 PM", location: "Bridgewater-Raritan High School", note: "Won 12 of 14 bouts, nine by pin: Karp (120), Garcia (126), Barnwell (132), Churpakovich (138), Puorro (144), Hesse (150), Kozubal (157), Vella (165), McCann (190). Bogdan (175) won by decision, 18-16. Chartowich (106) and Mayo (113) won by forfeit.", tentative: false, result: { win: true, score: "69-11", usScore: 69, themScore: 11 }, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep; varsity time confirmed by Tom 2026-12-16; result: Tom Zarcone, who photographed the dual, plus the bout-by-bout results he supplied and the final scoreboard in his gallery, 2026-12-18; 69-11 also listed by Garden State HS Wrestling (2026-12-19 sweep)" },
  // 2026-12-20 sweep: the Moorestown meet was a quad (Ocean City joined) and BR went 3-0. Split into three dual rows so the record
  // counts each one (4-1), the way 2024-25's 21-8 and 2025-26's 20-9 counted quad duals. Scores: Garden State HS Wrestling (one
  // outlet) for all three; Shore Conference Wrestling independently has Pinelands 50-22. MaxPreps still says 'Score Not Reported'.
  // 2026-12-23: BRRSD 3681891 confirms 41-35 and 47-26 but has Pinelands 51-22. SOURCE DISAGREEMENT, one point (win either way): row left
  // at 50-22 (two outlets). RESOLVED 2026-12-23 per Tom: keep 50-22. Do not re-flag.
  { date: "Sat, Dec 19", opponent: "at Moorestown", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: "Moorestown High School, Moorestown, NJ", note: "Moorestown quad", tentative: false, result: { win: true, score: "41-35", usScore: 41, themScore: 35 }, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep); result: Garden State HS Wrestling (2026-12-20 sweep), BRRSD 3681891" },
  { date: "Sat, Dec 19", opponent: "vs Ocean City", home: false, siteLabel: "Neutral", type: "Dual", dual: true, squad: null, time: "TBA", location: "Moorestown High School, Moorestown, NJ", note: "Moorestown quad", tentative: false, result: { win: true, score: "47-26", usScore: 47, themScore: 26 }, source: "Bound and Shore Conference Wrestling (opponent, date, site); result: Garden State HS Wrestling (2026-12-20 sweep), BRRSD 3681891" },
  { date: "Sat, Dec 19", opponent: "vs Pinelands Regional", home: false, siteLabel: "Neutral", type: "Dual", dual: true, squad: null, time: "TBA", location: "Moorestown High School, Moorestown, NJ", note: "Moorestown quad", tentative: false, result: { win: true, score: "50-22", usScore: 50, themScore: 22 }, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; result: Garden State HS Wrestling and Shore Conference Wrestling (2026-12-20 sweep)" },
  // 2026-12-27 sweep: girls results found at last. Mat Whizzer (matwhizzer.com/jamborees/c62c3e78-3673-4d5f-94ac-d14b101a8c72, listed there as
  // 'Lady Pioneer Jamboree', 13 teams incl. host Somerville): BR 42 team points, 6-4 in pairings, 8 bout wins, 6 by pin. Single source for the
  // bouts; its boys dual scores and both Dessino results match ours. Everyone named is on lib/wrestlingRoster.js. No team result field: not a dual.
  { date: "Sun, Dec 20", opponent: "Somerville Jamboree (Girls) · at Ridge (JV Boys)", home: false, siteLabel: "Away", type: "Jamboree", dual: false, squad: "Girls · JV Boys", time: "All Day", location: null, note: "Girls: two wins each for Bolanos (two pins), Leonard (two pins), Soriano (one pin) and Quevedo (one pin).", tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; girls jamboree at Somerville HS also on BRHS Athletics girls schedule (2026-12-16 sweep); JV Boys at Ridge confirmed by FloWrestling event 16219168, 2026 Ridge JV Tournament, Dec 20, which lists BR placers (2026-12-26 sweep); girls bouts: Mat Whizzer (2026-12-27 sweep)" },
  // 2026-12-23: 4:00 PM per Tom (BRRSD 3681891 agrees). BRHS Athletics, MaxPreps and MyCentralJersey list 4:30 - not a conflict.
  // 2026-12-24 sweep: FINAL W 47-27, MyCentralJersey results page (via Yahoo); its bout list adds up to 47-27. Evening sweep: Garden State HS Wrestling now matches, so two outlets.
  { date: "Wed, Dec 23", opponent: "vs Ridge", home: true, siteLabel: "Home", type: "Dual", dual: true, squad: null, time: "4:00 PM", location: "Bridgewater-Raritan High School", note: "Alumni Night. Won 9 of 14 bouts, four by pin: Chartowich (106), Puorro (144), Kozubal (157), Vella (165). Mayo (113) won by technical fall, 16-1. Karp (120) and Hesse (150) won by decision. Bogdan (175) and McCann (215) won by forfeit.", tentative: false, result: { win: true, score: "47-27", usScore: 47, themScore: 27 }, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep; result: MyCentralJersey, bout by bout, Garden State HS Wrestling (2026-12-24 sweeps), NJ.com game/1254293 (from Tom) and TAPinto recap (2026-12-28)" },
  // 2026-12-28 sweep: Day 1 is single source (NorthJersey.com live page). Quarterfinals: Chartowich 8-4 over Migliaccio (Mount Olive), McCann 5-2 over
  // Bullock (Mount Olive). It lists no wrestlebacks, so others may still be alive in consolations. Mat Whizzer had no bouts yet. Semifinals and the
  // girls event are Mon Dec 28: add final places to the Dec 28 row and update the McCann bio on the page. siteLabel TBD -> Neutral (armory).
  { date: "Sun, Dec 27", opponent: "Sam Cali Tournament", home: false, siteLabel: "Neutral", type: "Tournament", dual: false, squad: "Boys", time: "All Day", location: "Morristown National Guard Armory, Morristown, NJ", note: "Day 1: Chartowich (106) and McCann (190) won their quarterfinals to reach the semifinals. Puorro (144) and Vella (165) reached the round of 16.", tentative: false, completed: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; Day 1 results: NorthJersey.com via Yahoo Sports (2026-12-28 sweep)" },
  // 2026-12-28 afternoon sweep: Day 2 from the same NorthJersey.com page (single source; Mat Whizzer still has no bouts). Semifinals: Cotter (Green
  // Farms Academy) pinned Chartowich 0:59; Harty (Green Farms Academy) major dec. McCann 13-3. Girls quarterfinals: Patel (Paramus Catholic) major dec.
  // Kelly 13-1; Conte (Hanover Park) pinned Bolanos 1:28. Places were not up at that point.
  // 2026-12-29 sweep: final places posted, two outlets agree on every one (NorthJersey.com page and Mat Whizzer bout lists). Chartowich lost the
  // 3rd-place bout 7-2 (Dipsey, St. Peter's Prep) = 4th; McCann won the 5th-place bout 8-1 (Sawyer, Delsea) = 5th; Kelly won the 3rd-place bout 5-4
  // (Branco, Watchung Hills) = 3rd; Bolanos was pinned in the 5th-place bout (Nieves, Passaic Tech) = 6th. Mat Whizzer alone has team places
  // (boys 18th, girls 19th): not on the page.
  // 2026-12-29, per Tom: Vella (165) earned honorable mention; he was due to wrestle for 7th but did not. No outlet lists a 7th-place bout. Tom
  // also confirmed Bolanos 6th. Roster spellings used: Madison Kelly, Isabel Bolanos.
  { date: "Mon, Dec 28", opponent: "Sam Cali Tournament", home: false, siteLabel: "Neutral", type: "Tournament", dual: false, squad: "Boys & Girls", time: "All Day", location: "Morristown National Guard Armory, Morristown, NJ", note: "Day 2. Boys: Chartowich placed 4th at 106, McCann placed 5th at 190, and Carmine Vella earned honorable mention at 165, reaching the 7th-place bout, which was not wrestled. Girls: Madison Kelly placed 3rd at 100, winning four straight after a quarterfinal loss, and Isabel Bolanos placed 6th at 107.", tentative: false, completed: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; Day 2 results: NorthJersey.com via Yahoo Sports and Mat Whizzer (2026-12-29 sweep); Vella honorable mention per Tom, 2026-12-29" },
  // 2026-12-28, per Tom: Vernon dropped out, so the home quad is now a tri. BRHS Athletics, Mat Whizzer, Garden State HS Wrestling and Open Mike
  // may still list Vernon - superseded, do not add it back. When results post, split into one dual row per opponent (as with Dec 19 Moorestown).
  { date: "Wed, Dec 30", opponent: "vs Hackettstown, Pennsville", home: true, siteLabel: "Home", type: "Tri", dual: false, squad: null, time: "10:00 AM", location: "Bridgewater-Raritan High School", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep); Vernon out and 10:00 AM start per Tom, 2026-12-28" },
  { date: "Sat, Jan 2", opponent: "at Montgomery", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep" },
  { date: "Wed, Jan 6", opponent: "vs North Hunterdon", home: true, siteLabel: "Home", type: "Dual", dual: true, squad: null, time: "TBA", location: "Bridgewater-Raritan High School", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep" },
  { date: "Fri, Jan 8", opponent: "Bound Brook Rec Night", home: true, siteLabel: "Home", type: "Event", dual: false, squad: null, time: "TBA", location: "Bridgewater-Raritan High School", note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Sat, Jan 9", opponent: "Quad vs Clearview, Middletown South, Point Pleasant Boro", home: false, siteLabel: "Away", type: "Quad", dual: false, squad: null, time: "TBA", location: "Clearview Regional High School, Mullica Hill, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sun, Jan 10", opponent: "Bound Brook Tournament", home: false, siteLabel: "Away", type: "Tournament", dual: false, squad: "Girls", time: "All Day", location: "Bound Brook High School, Bound Brook, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Wed, Jan 13", opponent: "at Phillipsburg", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep)" },
  { date: "Sat, Jan 16", opponent: "Somerset County Tournament", home: false, siteLabel: "Away", type: "Tournament", dual: false, squad: "Boys", time: "All Day", location: "Hillsborough High School, Hillsborough, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Wed, Jan 20", opponent: "at Manville", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep)" },
  { date: "Fri, Jan 22", opponent: "vs Voorhees", home: true, siteLabel: "Home", type: "Dual", dual: true, squad: null, time: "TBA", location: "Bridgewater-Raritan High School", note: "Senior Night", tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep" },
  { date: "Sat, Jan 23", opponent: "at Emerson/Park Ridge · with Hunterdon Central, Northern Valley", home: false, siteLabel: "Away", type: "Quad", dual: false, squad: null, time: "TBA", location: "Emerson/Park Ridge High School", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Mon, Jan 25", opponent: "at Somerville", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; also on MaxPreps 2026-27 varsity schedule, 2026-12-04 sweep" },
  { date: "Thu, Jan 28", opponent: "at Newton", home: false, siteLabel: "Away", type: "Dual", dual: true, squad: null, time: "TBA", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep; MaxPreps (2026-12-14 sweep)" },
  { date: "Sat, Jan 30", opponent: "Skyland Conference Tournament", home: false, siteLabel: "TBD", type: "Tournament", dual: false, squad: "Girls", time: "All Day", location: null, note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by Mat Whizzer BR girls schedule (matwhizzer.com/girls/schools/131), 2026-12-27 sweep; not on BRHS Athletics" },
  { date: "Mon, Feb 1", opponent: "NJSIAA Team Sectional Quarterfinals / Semifinals", home: false, siteLabel: "TBD", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: null, note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Wed, Feb 3", opponent: "NJSIAA Team Sectional Finals", home: false, siteLabel: "TBD", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: null, note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Fri, Feb 5", opponent: "NJSIAA Team State Semifinals", home: false, siteLabel: "TBD", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: null, note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Sat, Feb 6", opponent: "Quad vs Kinnelon, Wayne Hills, Northern Highlands", home: false, siteLabel: "Away", type: "Quad", dual: false, squad: null, time: "TBA", location: "Kinnelon High School, Kinnelon, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sun, Feb 7", opponent: "NJSIAA Team Group Finals", home: false, siteLabel: "TBD", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: null, note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Sat, Feb 13", opponent: "NJSIAA District Tournament", home: true, siteLabel: "Home", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: "Bridgewater-Raritan High School", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sun, Feb 14", opponent: "NJSIAA District Tournament", home: false, siteLabel: "TBD", type: "Postseason", dual: false, squad: "Girls", time: "TBA", location: "South Plainfield High School, South Plainfield, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Fri, Feb 19", opponent: "NJSIAA Region Tournament", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: "Union High School, Union, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sat, Feb 20", opponent: "NJSIAA Region Tournament", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Boys", time: "TBA", location: "Union High School, Union, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Sun, Feb 21", opponent: "NJSIAA Region Tournament", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Girls", time: "TBA", location: "Union High School, Union, NJ", note: null, tentative: false, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13; confirmed by BRHS Athletics schedule (brhsathletics.digitalsports.com), 2026-11-29 sweep" },
  { date: "Thu, Feb 25", opponent: "NJSIAA State Championships", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Boys & Girls", time: "TBA", location: "Boardwalk Hall, Atlantic City, NJ", note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Fri, Feb 26", opponent: "NJSIAA State Championships", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Boys & Girls", time: "TBA", location: "Boardwalk Hall, Atlantic City, NJ", note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
  { date: "Sat, Feb 27", opponent: "NJSIAA State Championships", home: false, siteLabel: "Away", type: "Postseason", dual: false, squad: "Boys & Girls", time: "TBA", location: "Boardwalk Hall, Atlantic City, NJ", note: null, tentative: true, result: null, source: "Coaching staff preliminary schedule, received 2026-11-13 — unverified" },
];

export const DUAL_SCHEDULE_2026_27 = FULL_SCHEDULE_2026_27.filter((g) => g.dual);
