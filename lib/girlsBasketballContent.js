// BRHS Panther Girls Basketball hub — roster, news, standings, highlights
// and data-freshness records. Everything here is either sourced (URL + date
// in a comment) or deliberately empty. Updated by the daily
// brhs-daily-source-sweep task per BASKETBALL-SOURCES.md; validated by
// tests/girlsBasketball.test.mjs.

// ── Relationship status ────────────────────────────────────────────────
// 'independent' = no signed agreement (launch state, 2026-10-27).
// 'pilot'       = Coach Brooks has signed the 5-game pilot package. Flip this
//                 ONE line the day the agreement is signed; the header credit,
//                 About section, FAQ and footer disclaimer all switch wording.
// Either way the page never claims to be an official school/district site,
// never says "exclusive", and uses no BRHS crest without BRRSD's OK.
export const HUB_STATUS = 'independent';

// ── Season identity ────────────────────────────────────────────────────
export const SEASON_LABEL = '2026–27';
export const HEAD_COACH = 'Xavier Brooks';
// BRRSD Athletics, Dec 10, 2025 (article/2592287) and Feb 1, 2026
// (article/2671822): 2025-26 was Brooks' fourth season. 2026-27 = fifth.
// Derived, not hand-typed — bump CURRENT_SEASON_START each year.
export const COACH_FIRST_SEASON_START = 2022; // 2022-23 season
export const CURRENT_SEASON_START = 2026; // 2026-27 season

// Conference: BRRSD Athletics (Dec 26, 2025, article/2612991) says BR plays
// in the Skyland Conference, Raritan Division, for 2025-26. The 2026-27
// division alignment has not been published; the page says "Skyland
// Conference" and labels the division as the 2025-26 alignment until a
// 2026-27 source confirms it. Set divisionConfirmedFor to '2026-27' then.
export const CONFERENCE = {
  conference: 'Skyland Conference',
  division: 'Raritan Division',
  // 2026-11-21: 2026-27 Raritan Division confirmed by MaxPreps 26-27 schedule ('Skyland - Raritan')
  // and NJRB 2026-27 team page ('CONF Skyland - Raritan').
  divisionConfirmedFor: '2026-27',
  source: 'https://www.brrsd.org/o/brrhs/article/2612991',
};

// ── Roster ─────────────────────────────────────────────────────────────
// EMPTY until BRHS Athletics, MaxPreps or NJ Record Book publishes the
// 2026-27 varsity roster. Do NOT carry over the 2025-26 roster.
// Row shape: { number: 3, first: 'Jane', last: 'Doe', grade: 'Junior',
//              position: 'G', height: "5'8\"" (only if published), source: 'MaxPreps' }
// Grade must be one of Senior | Junior | Sophomore | Freshman.
// Never add contact info, birthdates, hometowns or anything not on the
// published roster.
// 2026-11-21 sweep: loaded from MaxPreps 2026-27 roster (16 players, 'Roster
// last updated Nov 13, 2026', Staff 0). Single source; NJRB 2026-27 page has no
// roster yet. Only published fields copied (height only where MaxPreps lists it).
// 2026-12-20 sweep: MaxPreps' '2026-27' roster is LAST SEASON'S LIST carried over with the grades not advanced: it is identical to
// its 2025-26 roster page (stamp Dec 21, 2025) minus one player. Fixed here: Briana Cacchio removed (Class of 2026 graduate, BRRSD
// 2710896 + 3675251); Paxson, Tremarco, Corbitt, Ciser, Brocklehurst, Kohutis grades per BRRSD 3675251 (Dec 19, 2026); Levash and
// Nemeth advanced one year (both in 2026-27 NJRB box scores; BRRSD says Schraft was the only freshman on the Dec 17 roster).
// NOT VERIFIED for 2026-27, left as MaxPreps has them and flagged to Tom: Votapek, Hurlbut, Farley, Albano, Franco, Zaranski,
// Kaschak (if they are on the team, their grades are a year behind). All jersey numbers are also last season's. Missing: freshman
// Kalaya Schraft (no published number). Do not re-import from MaxPreps until its roster stamp moves past Nov 13, 2026.
// 2026-12-23, per Tom ('hide the seven'): those seven rows removed. None is in any 2026-27 NJRB box score through Dec 22. Restore a
// player only from a real 2026-27 roster. Also still missing: Madison Brocklehurst (on NJRB box scores, no published number or grade).
// 2026-12-24 sweep: NJRB's 2026-27 team page now carries jersey numbers and class years for the 10 players in this season's box
// scores. The numbers are this season's, not carried over: its 2025-26 page has Ciser #12 and Cacchio #21, now Ciser #35 and Madison
// Brocklehurst #21. Applied: Ciser 12 -> 35, Levash 14 -> 4, Schraft (#5) and Madison Brocklehurst (#21) added. All class years
// match the grades already here. None of the seven removed names is on it. Single source for the numbers; it lists only players who
// have appeared in a box score, so it may not be the whole team. Positions are still MaxPreps'.
export const ROSTER_2026_27 = [
  { number: 1, first: 'Reese', last: 'Paxson', grade: 'Sophomore', position: 'SG, PG', source: 'NJRB 2026-27; BRRSD 3675251; position: MaxPreps' },
  { number: 2, first: 'Samantha', last: 'Tremarco', grade: 'Junior', source: 'NJRB 2026-27; BRRSD 3675251' },
  { number: 4, first: 'Quinn', last: 'Levash', grade: 'Sophomore', position: 'SF', source: 'NJRB 2026-27; position: MaxPreps' },
  { number: 5, first: 'Kalaya', last: 'Schraft', grade: 'Freshman', source: 'NJRB 2026-27; BRRSD 3675251' },
  { number: 10, first: 'Madeline', last: 'Corbitt', grade: 'Senior', position: 'SF, PF', source: 'NJRB 2026-27; BRRSD 3675251; position: MaxPreps' },
  { number: 15, first: 'Penelope', last: 'Nemeth', grade: 'Junior', position: 'SG', source: 'NJRB 2026-27; position: MaxPreps' },
  { number: 21, first: 'Madison', last: 'Brocklehurst', grade: 'Sophomore', source: 'NJRB 2026-27' },
  { number: 22, first: 'Erin', last: 'Brocklehurst', grade: 'Junior', position: 'SG', source: 'NJRB 2026-27; BRRSD 3675251; position: MaxPreps' },
  { number: 23, first: 'Juliet', last: 'Kohutis', grade: 'Senior', position: 'PF, SF', source: 'NJRB 2026-27; BRRSD 3675251; position: MaxPreps' },
  { number: 35, first: 'Amanda', last: 'Ciser', grade: 'Junior', source: 'NJRB 2026-27; BRRSD 3675251' },
];

// Jersey numbers that have an approved portrait on file at
// public/photos/girls-basketball-portraits/{number}.jpg. Add a number only
// after Tom supplies and approves that athlete's photo.
export const PORTRAIT_NUMBERS = new Set([]);

// ── Coaching staff ─────────────────────────────────────────────────────
// Head coach per Tom (brief, 2026-10-27) and BRRSD Athletics 2025-26
// coverage. Assistants added 2026-11-18 from the BRHS Athletics staff
// directory (brrsd.org/o/brrhs/page/contacts, Girls Basketball section; page
// is undated but reflects 2026-27 staffing elsewhere, e.g. football head coach
// Catalano and wrestling's new assistant Shane Raymond). Note: the full coach
// list only renders in a browser - a plain fetch returns just the AD office.
// The directory also confirms head coach Xavier Brooks.
export const ASSISTANT_COACHES = [
  { name: 'Mike Zaragoza', title: 'Varsity Assistant Coach', source: 'https://www.brrsd.org/o/brrhs/page/contacts' },
  { name: 'Kristin Bonczek', title: 'JV Coach', source: 'https://www.brrsd.org/o/brrhs/page/contacts' },
  { name: 'Matt Perlman', title: 'Freshman Coach', source: 'https://www.brrsd.org/o/brrhs/page/contacts' },
];

// ── Standings ──────────────────────────────────────────────────────────
// Other division teams' records, 2026-27. BR's own row derives from the
// schedule. Leave EMPTY until (a) the 2026-27 division membership is
// confirmed and (b) conference games have been played. Shape:
//   { team: 'Hunterdon Central', confWins: 0, confLosses: 0, wins: 0, losses: 0, asOf: '2027-01-10', source: 'MaxPreps' }
// 2026-12-18, per Tom ("fix the basketball standings"): populated, DIVISION games only (confWins/confLosses = division record).
// Source is NJRB: njrecordbook.com/girls-basketball/standings.php?conf=Skyland (SKYLAND - RARITAN block). Do NOT use MaxPreps'
// 'Skyland - Raritan' league page: it lists nine teams, wrongly including Gill St. Bernard's and Pingry, which NJRB and NJ.com's
// 2025-26 alignment place in the Delaware Division. Pull all six rows together each sweep so division wins and losses balance.
// `team` must match the opponent name in SCHEDULE_2026_27: the page uses these names to pick BR's division games.
// Source disagreement: MaxPreps had Montgomery 0-3 overall on Dec 18; NJRB 0-2 (used here).
// 2026-12-21 and 12-22 sweeps: NJRB standings page matches every row below (no change; re-dated).
// 2026-12-20 sweep: NJRB's standings page had not counted the Dec 19 games yet, so overall records come from each team's own NJRB page.
// 2026-12-23: Dec 22 results added from each team's own NJRB page (standings page had not caught up). Phillipsburg beat Montgomery
// 39-28 in a division game (NJRB, AP). Division W-L balances 4-4 with BR's 1-0.
// 2026-12-24 sweep: NJRB's standings page has caught up and matches every row (no change; re-dated).
// 2026-12-24 evening sweep: Hunterdon Central 2-2 -> 2-3 (L 32-40 vs Union City, Dec 23; NJRB standings and team page). Others unchanged.
// 2026-12-25 through 12-28 morning sweeps: NJRB's standings page matches every row (no change; re-dated).
// 2026-12-28 afternoon sweep: Mount St. Mary 3-2 -> 3-3 (L 42-56 at Holmdel, Dec 27; NJRB standings and team page). Others unchanged.
// 2026-12-29 sweep: Dec 28 non-division wins from each team's own NJRB page and CJSR (NJRB's standings page had not caught up): Montgomery
// 1-4 (47-42 Our Lady of Mercy), Ridge 3-2 (44-25 Randolph), Watchung Hills 2-2 (62-39 Spotswood). Division records unchanged.
// 2026-12-29 evening sweep, each team's own NJRB page: Mount St. Mary 4-3 (63-58 Ranney), Ridge 3-3 (44-47 North Hunterdon), Hunterdon
// Central 2-4 (22-49 Villa Walsh), Phillipsburg 4-1 (56-29 Wilson PA on Dec 28, not posted this morning; its Dec 29 game at Easton PA has no
// score yet). Montgomery and Watchung Hills next play Dec 30. Division records unchanged.
// 2026-12-30 sweep, each team's own NJRB page: Phillipsburg 4-2 (29-54 vs Easton PA, Dec 29). The other five rows match (re-dated).
// 2026-12-31 sweep, Dec 30 non-division games: Watchung Hills 3-2 (51-36 Our Lady of Mercy; NJRB, CJSR), Montgomery 1-5 (45-46 Spotswood; CJSR,
// AP), Hunterdon Central 2-5 (20-28 Notre Dame; AP only). NJRB had not posted the last two. The other three rows match NJRB (re-dated).
export const OTHER_DIVISION_TEAMS_2026_27 = [
  { team: 'Mount St. Mary Academy', confWins: 1, confLosses: 0, wins: 4, losses: 3, asOf: '2026-12-31', source: 'NJ Record Book' },
  { team: 'Phillipsburg', confWins: 2, confLosses: 0, wins: 4, losses: 2, asOf: '2026-12-31', source: 'NJ Record Book' },
  { team: 'Montgomery', confWins: 0, confLosses: 1, wins: 1, losses: 5, asOf: '2026-12-31', source: 'NJ Record Book, CJ Sports Radio, AP' },
  { team: 'Ridge', confWins: 0, confLosses: 0, wins: 3, losses: 3, asOf: '2026-12-31', source: 'NJ Record Book' },
  { team: 'Watchung Hills Regional', confWins: 0, confLosses: 1, wins: 3, losses: 2, asOf: '2026-12-31', source: 'NJ Record Book' },
  { team: 'Hunterdon Central', confWins: 0, confLosses: 2, wins: 2, losses: 5, asOf: '2026-12-31', source: 'NJ Record Book, AP' },
];
export const STANDINGS_AS_OF = '2026-12-31'; // 'YYYY-MM-DD' of the last standings pull

// ── News ───────────────────────────────────────────────────────────────
// Real coverage only. `date` = publish date (YYYY-MM-DD). `summary` is our
// own one-line description, never copied article text. `season` lets the
// page label last season's coverage as such.
export const ARTICLES = [
  // 2026-12-31 sweep: TAPinto recap of the Dec 29 game (staff byline, JSON-LD datePublished 2026-12-30 08:00 ET), opened.
  {
    title: 'Girls Basketball: Bridgewater-Raritan Wins, 53-42, over A.L. Johnson',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-basketball-bridgewater-raritan-wins-53-42-over-a-l-johnson',
    date: '2026-12-30',
    season: '2026-27',
    summary: 'Down 36-34 after three quarters, the Panthers won the fourth 19-6. Amanda Ciser scored 15 with four 3-pointers, and Erin Brocklehurst had 12 on 7-for-7 foul shooting.',
  },
  // 2026-12-30 sweep: CJSR girls notebook (Mike Pavlichko, Dec 29 11:58 pm). Multi-event roundup with a one-line Bridgewater-Raritan recap.
  {
    title: 'Tuesday Girls’ Holiday Tournament Roundup: Rutgers Prep tops Aquinas down the Shore; Franklin, Pingry win at Holiday Hoopfest in Paterson; Middlesex claims Manville Holiday Tourney title',
    source: 'CJ Sports Radio',
    url: 'https://cjsportsradio.com/2026/12/29/tuesday-girls-holiday-tournament-roundup-rutgers-prep-tops-aquinas-down-the-shore-franklin-pingry-win-at-holiday-hoopfest-in-paterson-middlesex-claims-manville-holiday-tourney-title/',
    date: '2026-12-29',
    season: '2026-27',
    summary: 'Area roundup: the Panthers beat A.L. Johnson 53-42 in the Pete Tierney tournament consolation game in Summit. Amanda Ciser scored 15 and Erin Brocklehurst 12.',
  },
  // 2026-12-29 sweep: CJSR girls notebook (Mike Pavlichko, Dec 28 8:20 pm). Multi-game roundup with a short Bridgewater-Raritan recap.
  {
    title: 'Holiday Hoopfest at Paterson Kennedy postponed due to storm, but local events play on as Montgomery, Watchung Hills, Perth Amboy Magnet win girls’ holiday tourney games',
    source: 'CJ Sports Radio',
    url: 'https://cjsportsradio.com/2026/12/28/holiday-hoopfest-at-paterson-kennedy-postponed-due-to-storm-but-local-events-play-on-as-montgomery-watchung-hills-perth-amboy-magnet-win-girls-holiday-tourney-games/',
    date: '2026-12-28',
    season: '2026-27',
    summary: 'Area roundup: the Panthers rallied to tie Morris Knolls after three quarters before falling 44-34 at the Pete Tierney tournament in Summit. Amanda Ciser scored 12.',
  },
  // 2026-12-23 sweep: MaxPreps auto-generated recap of the Dec 22 game (byline Team Reports, Dec 22 7:43pm). Its opponent-side twin
  // ('West Morris Mendham Gets Some Payback') is the same story and has the revenge angle backwards, so it is not listed.
  {
    title: 'Basketball Recap: Bridgewater-Raritan Picks Up Third Consecutive Win',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/BLYhSL6ZLkOF0s_b2t43lw/basketball-recap-bridgewater-raritan-picks-up-third-consecutive-win.htm',
    date: '2026-12-22',
    season: '2026-27',
    summary: 'Brief recap of the 38-26 win at West Morris Mendham on Dec 22, which moved the Panthers to 3-1.',
  },
  // 2026-12-22 sweep: MaxPreps auto-generated recap of the Dec 17 game (byline Team Reports, Dec 20 5:11pm).
  {
    title: 'Basketball Recap: Bridgewater-Raritan Comfortably Handles Hunterdon Central',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/f-FmgiC61k-8Gmon_TgTEA/basketball-recap-bridgewater-raritan-comfortably-handles-hunterdon-central.htm',
    date: '2026-12-20',
    season: '2026-27',
    summary: 'Brief recap of the 47-28 win on Dec 17, the bounce-back from the opening loss at Rutgers Prep.',
  },
  // 2026-12-21 sweep: TAPinto Dec 19 recap (JSON-LD datePublished 2026-12-20 10:53 ET; canonical is the BR edition).
  {
    title: 'Girls Basketball: Bridgewater-Raritan Defeats Middlesex, 51-36',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-basketball-bridgewater-raritan-defeats-middlesex-51-36',
    date: '2026-12-20',
    season: '2026-27',
    summary: 'Short recap: Kalaya Schraft scored 15 and the Panthers outscored Middlesex 31-21 after halftime to reach 2-1.',
  },
  // 2026-12-20 sweep: Dec 17 recaps. TAPinto's 'Surges Past Hunterdon Central, 47-28' is the same story as BRRSD 3675251, so it is
  // not listed twice. The TAPinto entry below is a separate staff story (its canonical link is the Flemington edition).
  {
    title: "Bridgewater-Raritan High School's girls' basketball team earned its first victory of the season with defeat of Hunterdon Central Regional High School",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/3675251',
    date: '2026-12-19',
    season: '2026-27',
    summary: 'Full recap of the 47-28 home opener, with Coach Brooks, Amanda Ciser (20 points) and freshman Kalaya Schraft.',
  },
  {
    title: 'Girls Basketball: Bridgewater-Raritan Defeats Hunterdon Central, 47-28',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-basketball-bridgewater-raritan-defeats-hunterdon-central-47-28-3',
    date: '2026-12-19',
    season: '2026-27',
    summary: 'Short recap: ten 3-pointers and a 26-13 halftime lead carried the Panthers to their first win.',
  },
  // Both Prowler items added 2026-12-17 sweep (missed by earlier sweeps); dates from The Prowler's sports list page.
  {
    title: 'Winter sports will begin to heat up at Bridgewater-Raritan High School',
    source: 'The Prowler (BRHS Student News)',
    url: 'https://brhsprowler.org/6123/sports/winter-sports-will-begin-to-heat-up-at-bridgewater-raritan-high-school/',
    date: '2026-12-03',
    season: '2026-27',
    summary: "Student-newspaper preview of BRHS winter teams, including girls' basketball in Coach Brooks' fifth season.",
  },
  {
    title: "Bridgewater-Raritan High School's girls' basketball team concluded its best season since 2019",
    source: 'The Prowler (BRHS Student News)',
    url: 'https://brhsprowler.org/5577/sports/bridgewater-raritan-high-schools-girls-basketball-team-concluded-its-best-season-since-2019/',
    date: '2026-03-23',
    season: '2025-26',
    summary: 'A look back at the 14-13 season, the first winning record since 2019, with comments from Coach Brooks and players.',
  },
  {
    title: "Boys' and girls' basketball teams both ended with a winning season at Bridgewater-Raritan High School",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/2740267',
    date: '2026-03-02',
    season: '2025-26',
    summary: 'Season wrap: the girls finished 14-13 after a first-round NJSIAA North 2, Group 4 loss to Watchung Hills.',
  },
  {
    title: "Class of 2026 graduate Bri Cacchio honored during Senior Day for the Bridgewater-Raritan High School girls' basketball team",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/2710896',
    date: '2026-02-16',
    season: '2025-26',
    summary: "Senior Day coverage, including a junior's 1,000th career point, ahead of the state tournament.",
  },
  {
    title: "Bridgewater-Raritan High School girls' basketball team opened the Somerset County Tournament with a victory over Manville High School",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/2671822',
    date: '2026-02-01',
    season: '2025-26',
    summary: 'The No. 10 seed opened the county tournament with a 57-14 first-round win.',
  },
  {
    title: "Bridgewater-Raritan High School girls' basketball team rolled past Allentown High School",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/2612991',
    date: '2025-12-26',
    season: '2025-26',
    summary: 'A 40-18 road win that moved the Panthers to 2-1.',
  },
  {
    title: "A confident girls' basketball team will hit the court this winter for Bridgewater-Raritan High School",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/2592287',
    date: '2025-12-10',
    season: '2025-26',
    summary: "Preseason preview: the coach called it the deepest roster of his tenure, with a 15-win goal.",
  },
];

// ── Last season in review (2025-26) ─────────────────────────────────────
// Team-level facts only, each from a BRRSD Athletics article above.
export const LAST_SEASON = {
  season: '2025-26',
  record: '14-13',
  items: [
    { stat: '14-13', label: 'Final record', note: 'A winning season under Coach Brooks', source: 'https://www.brrsd.org/o/brrhs/article/2740267' },
    { stat: 'No. 7', label: 'NJSIAA seed', note: 'North 2, Group 4 — lost 46-40 to No. 10 Watchung Hills in Round 1', source: 'https://www.brrsd.org/o/brrhs/article/2740267' },
    { stat: '57-14', label: 'County tournament opener', note: 'Round 1 win over Manville as the No. 10 seed', source: 'https://www.brrsd.org/o/brrhs/article/2671822' },
    { stat: '1,000', label: 'Career-points milestone', note: 'Reached by a junior during the Feb 2026 Senior Day game', source: 'https://www.brrsd.org/o/brrhs/article/2710896' },
  ],
};

// ── 2026-27 season highlights ───────────────────────────────────────────
// Sourced milestones only (1,000-point games, tournament titles, records).
// Wins, Senior Night and postseason games are derived automatically from
// the schedule; list here only what the schedule can't express.
// Shape: { date: '2027-01-20', title: '...', body: '...', source: 'https://...' }
export const HIGHLIGHTS_2026_27 = [];

// ── Data freshness ──────────────────────────────────────────────────────
// The sweep updates lastChecked every run (whether or not anything changed)
// and lastChanged when data actually changes. The page shows lastChecked
// next to each section so a visitor never mistakes stale data for current.
// state: 'not-published' | 'partial' | 'current' | 'source-unavailable'
export const DATA_STATUS = {
  // 2026-11-17 per Tom: 3 successive failed fetches -> 'source-unavailable', 3-day pause, retry.
  // 2026-11-21 retry SUCCEEDED (via built-in browser; plain WebFetch still client_error): MaxPreps
  // schedule (stamp Nov 20) + roster (stamp Nov 13) and NJRB 2026-27 team page all loaded. States
  // restored: schedule 'partial' (mostly single-source), roster 'partial' (MaxPreps only),
  // results/stats/standings 'not-published' (0-0, no games until Dec 12). Daily checks resume.
  schedule: { state: 'partial', lastChecked: '2026-12-31', lastChanged: '2026-12-29', sources: ['MaxPreps', 'NJ Record Book'] },
  roster: { state: 'partial', lastChecked: '2026-12-31', lastChanged: '2026-12-24', sources: ['MaxPreps', 'NJ Record Book', 'BRRSD Athletics'] },
  results: { state: 'current', lastChecked: '2026-12-31', lastChanged: '2026-12-29', sources: ['MaxPreps', 'NJ Record Book'] },
  stats: { state: 'current', lastChecked: '2026-12-31', lastChanged: '2026-12-29', sources: ['NJ Record Book', 'MaxPreps'] },
  standings: { state: 'current', lastChecked: '2026-12-31', lastChanged: '2026-12-31', sources: ['NJ Record Book'] },
  news: { state: 'current', lastChecked: '2026-12-31', lastChanged: '2026-12-31', sources: ['BRRSD Athletics', 'TAPinto', 'CJ Sports Radio', 'MaxPreps', 'NJ.com'] },
};
