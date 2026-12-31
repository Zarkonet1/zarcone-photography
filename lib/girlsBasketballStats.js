// BRHS Panther Girls Basketball — player stats, 2026-27.
//
// Feeds components/team-dashboard/StatsSection.jsx, the same generic
// component football and volleyball use. Shapes are identical:
//   TEAM_LEADERS_2026_27:  { category, name, number, value, detail, photo }
//   BOX_SCORES_2026_27:    { week, opponent, date, result, categories, sources }
//     where categories = [{ label, columns, rows: [{ cells: [...] }] }]
//
// Basketball columns to use when box scores publish (only what the source
// actually reports — drop a column rather than fill it with zeros):
//   ['Player', 'PTS', 'REB', 'AST', 'STL', 'BLK', '3PM']
// Leader categories: Points, Rebounds, Assists, Steals, Blocks (add 3-Pointers
// or Free Throws later with no code change — StatsSection renders whatever
// categories it is given).
//
// SOURCE: NJ Record Book publishes per-game girls basketball box scores
// (njrecordbook.com/girls-basketball/...). MaxPreps' 2025-26 page says
// "Player Stats have not been entered" for this team, so do not count on
// MaxPreps for individual stats. BRRSD Athletics recaps cite individual
// lines for some games and can corroborate.
//
// Team-level stats (record, PPG, points allowed, streak) are NOT stored here —
// they derive from lib/girlsBasketballSchedule.js via lib/teamStats.js.
//
// Empty as of 2026-10-27 (no games played). StatsSection shows its built-in
// "Stats will appear here once games are played" state.
// 2026-12-21 sweep: NJRB game/3505 (Dec 19) now has every BR column (it was points/3PM only on 12-20); column sums match its
// team totals (51/29/11/16/0/7). All five cards now cover all 3 games: sums of the Dec 15, Dec 17 and Dec 19 tables below.
// Points: Ciser 13 + 20 + 13 = 46 (NJRB 15.3 PPG). Rebounds: Schraft 1 + 5 + 12 = 18. Assists: E. Brocklehurst 3 + 0 + 3 = 6.
// Steals: Paxson 2 + 6 + 3 = 11. Blocks: Ciser 2 + 0 + 0 = 2 (only 3 BR blocks all season beside hers: Kohutis 1, Corbitt 1).
// 2026-12-23: points now cover 4 games (Ciser +10 at Mendham = 56). NJRB has not entered REB/AST/STL/BLK for Dec 22 (0 for every
// player on both teams), so the other four cards still cover the first 3 games. Recompute when game/3582 fills in.
// 2026-12-24 sweep: game/3582 filled in, so all five cards now cover 4 games and match NJRB's own season table (Ciser 56 PTS / 2 BLK,
// Schraft 24 REB / 8 AST / 11 STL, Paxson 11 STL, Corbitt 2 BLK). Steals and blocks are ties. Steals keeps Paxson (3 games to
// Schraft's 4), blocks keeps Ciser (first to 2); the tie is named in each detail line. Ciser is #35 this season per NJRB (was #12).
// 2026-12-29 sweep: points now cover 5 games (Ciser +12 vs Morris Knolls = 68, matches NJRB's season table). NJRB has REB/AST/STL/BLK as 0
// for every player on both teams on Dec 28 (not entered), so the other four cards still cover the first 4 games. Recompute when
// game/3641 fills in.
// 2026-12-29 evening sweep: points now cover 6 games (Ciser +15 vs A.L. Johnson = 83, matches NJRB's season table). NJRB has the other
// columns as 0 for Dec 28 and Dec 29 (not entered), so the other four cards still cover the first 4 games.
export const TEAM_LEADERS_2026_27 = [
  { category: 'Points', name: 'Amanda Ciser', number: 35, value: '83', detail: 'Through 6 games (13.8 per game)' },
  { category: 'Rebounds', name: 'Kalaya Schraft', number: 5, value: '24', detail: 'First 4 games, including 12 vs. Middlesex' },
  { category: 'Assists', name: 'Kalaya Schraft', number: 5, value: '8', detail: 'First 4 games, including 5 at West Morris Mendham' },
  { category: 'Steals', name: 'Reese Paxson', number: 1, value: '11', detail: 'Tied with Kalaya Schraft (11); 6 vs. Hunterdon Central' },
  { category: 'Blocks', name: 'Amanda Ciser', number: 35, value: '2', detail: 'Tied with Madeline Corbitt (2)' },
];

// 2026-12-17 sweep: Dec 15 player table added from NJRB game/2661 (column sums match NJRB's team totals);
// quarter scoring is MaxPreps. NJRB lists Kalaya Schraft, who is NOT on the MaxPreps roster (stamp Nov 13),
// so she had no ROSTER_2026_27 row until the 2026-12-24 sweep (#5, freshman, per NJRB and BRRSD).
export const BOX_SCORES_2026_27 = [
  {
    week: 'Dec 15',
    opponent: 'at Rutgers Prep',
    date: 'Dec 15, 2026',
    result: 'L, 38-69',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', 'REB', 'AST', 'STL', 'BLK', '3PM'],
        rows: [
          { cells: ['Amanda Ciser', 13, 5, 1, 0, 2, 2] },
          { cells: ['Penelope Nemeth', 7, 0, 0, 0, 0, 1] },
          { cells: ['Samantha Tremarco', 6, 5, 0, 1, 0, 0] },
          { cells: ['Juliet Kohutis', 5, 2, 2, 0, 1, 0] },
          { cells: ['Quinn Levash', 4, 1, 0, 0, 0, 0] },
          { cells: ['Kalaya Schraft', 2, 1, 1, 0, 0, 0] },
          { cells: ['Erin Brocklehurst', 1, 2, 3, 0, 0, 0] },
          { cells: ['Reese Paxson', 0, 1, 0, 2, 0, 0] },
          { cells: ['Madeline Corbitt', 0, 4, 0, 0, 0, 0] },
          { cells: ['Team', 38, 21, 7, 3, 3, 3] },
        ],
      },
      {
        label: 'Scoring by Quarter',
        columns: ['Team', 'Q1', 'Q2', 'Q3', 'Q4', 'Final'],
        rows: [
          { cells: ['Bridgewater-Raritan', 10, 7, 7, 14, 38] },
          { cells: ['Rutgers Prep', 18, 18, 13, 20, 69] },
        ],
      },
    ],
    sources: [
      { label: 'MaxPreps', url: 'https://www.maxpreps.com/nj/basketball/girls/game/bridgewater-raritan-vs-rutgers-prep-somerset/12-15-2026/?c=35777db4-e218-4805-99b4-393b47aea576' },
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/2661/' },
    ],
  },
  // 2026-12-20 sweep: full table now on NJRB game/3420 (it was points/3PM only on 12-18 and 12-19); column sums match its team
  // totals. BRRSD 3675251 agrees on every player line it gives. Quarter scoring: BRRSD (12-6, 26-13 half, 37-23 after three).
  {
    week: 'Dec 17',
    opponent: 'vs Hunterdon Central',
    date: 'Dec 17, 2026',
    result: 'W, 47-28',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', 'REB', 'AST', 'STL', 'BLK', '3PM'],
        rows: [
          { cells: ['Amanda Ciser', 20, 3, 2, 2, 0, 5] },
          { cells: ['Kalaya Schraft', 8, 5, 1, 2, 0, 2] },
          { cells: ['Erin Brocklehurst', 7, 0, 0, 1, 0, 1] },
          { cells: ['Reese Paxson', 5, 3, 2, 6, 0, 1] },
          { cells: ['Madeline Corbitt', 4, 2, 2, 3, 1, 0] },
          { cells: ['Samantha Tremarco', 3, 3, 1, 3, 0, 1] },
          { cells: ['Quinn Levash', 0, 1, 1, 0, 0, 0] },
          { cells: ['Juliet Kohutis', 0, 2, 0, 2, 0, 0] },
          { cells: ['Team', 47, 19, 9, 19, 1, 10] },
        ],
      },
      {
        label: 'Scoring by Quarter',
        columns: ['Team', 'Q1', 'Q2', 'Q3', 'Q4', 'Final'],
        rows: [
          { cells: ['Bridgewater-Raritan', 12, 14, 11, 10, 47] },
          { cells: ['Hunterdon Central', 6, 7, 10, 5, 28] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/3420/' },
      { label: 'BRRSD Athletics (scoring by quarter)', url: 'https://www.brrsd.org/o/brrhs/article/3675251' },
    ],
  },
  // 2026-12-20 sweep: points and 3PM only. 2026-12-21 sweep: full table now on NJRB game/3505; column sums match its team totals.
  // NJRB lists 'M. Brocklehurst' (0 pts, 1 steal) - first name Madison per NJRB game/3582 (12-23).
  // Madeline Corbitt is not in the Dec 19 box score. 2026-12-22 sweep: quarter
  // scoring added from MaxPreps (sums to 51-36; second half 31-21 matches TAPinto).
  {
    week: 'Dec 19',
    opponent: 'vs Middlesex',
    date: 'Dec 19, 2026',
    result: 'W, 51-36',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', 'REB', 'AST', 'STL', 'BLK', '3PM'],
        rows: [
          { cells: ['Kalaya Schraft', 15, 12, 1, 3, 0, 3] },
          { cells: ['Amanda Ciser', 13, 4, 2, 3, 0, 3] },
          { cells: ['Samantha Tremarco', 12, 3, 1, 4, 0, 1] },
          { cells: ['Penelope Nemeth', 4, 3, 0, 0, 0, 0] },
          { cells: ['Juliet Kohutis', 4, 1, 2, 1, 0, 0] },
          { cells: ['Reese Paxson', 3, 3, 2, 3, 0, 0] },
          { cells: ['Quinn Levash', 0, 1, 0, 0, 0, 0] },
          { cells: ['Madison Brocklehurst', 0, 0, 0, 1, 0, 0] },
          { cells: ['Erin Brocklehurst', 0, 2, 3, 1, 0, 0] },
          { cells: ['Team', 51, 29, 11, 16, 0, 7] },
        ],
      },
      {
        label: 'Scoring by Quarter',
        columns: ['Team', 'Q1', 'Q2', 'Q3', 'Q4', 'Final'],
        rows: [
          { cells: ['Bridgewater-Raritan', 11, 9, 14, 17, 51] },
          { cells: ['Middlesex', 6, 9, 10, 11, 36] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/3505/' },
      { label: 'MaxPreps (scoring by quarter)', url: 'https://www.maxpreps.com/nj/basketball/girls/game/bridgewater-raritan-vs-middlesex/12-19-2026/?c=bebe31d9-d4e4-4518-ad50-ef64c9b7b9db' },
      { label: 'TAPinto (recap)', url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-basketball-bridgewater-raritan-defeats-middlesex-51-36' },
    ],
  },
  // 2026-12-23: points and 3PM only. 2026-12-24 sweep: full BR table now on NJRB game/3582; column sums match its team totals
  // (38/22/7/11/1/5). Mendham's non-scoring columns are still blank there.
  // Player points sum to 38. Madison Brocklehurst led with 11.
  {
    week: 'Dec 22',
    opponent: 'at West Morris Mendham',
    date: 'Dec 22, 2026',
    result: 'W, 38-26',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', 'REB', 'AST', 'STL', 'BLK', '3PM'],
        rows: [
          { cells: ['Madison Brocklehurst', 11, 3, 1, 1, 0, 2] },
          { cells: ['Amanda Ciser', 10, 2, 1, 1, 0, 2] },
          { cells: ['Madeline Corbitt', 6, 3, 0, 2, 1, 0] },
          { cells: ['Kalaya Schraft', 4, 6, 5, 6, 0, 1] },
          { cells: ['Juliet Kohutis', 4, 6, 0, 1, 0, 0] },
          { cells: ['Samantha Tremarco', 3, 2, 0, 0, 0, 0] },
          { cells: ['Team', 38, 22, 7, 11, 1, 5] },
        ],
      },
      {
        label: 'Scoring by Quarter',
        columns: ['Team', 'Q1', 'Q2', 'Q3', 'Q4', 'Final'],
        rows: [
          { cells: ['Bridgewater-Raritan', 13, 3, 8, 14, 38] },
          { cells: ['West Morris Mendham', 4, 8, 9, 5, 26] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/3582/' },
      { label: 'MaxPreps (scoring by quarter)', url: 'https://www.maxpreps.com/nj/basketball/girls/game/bridgewater-raritan-vs-west-morris-mendham/12-22-2026/?c=3e7908f9-d9db-4beb-9681-004209e66cd5' },
    ],
  },
  // 2026-12-29 sweep: points and 3PM only; NJRB game/3641 has 0 in every other column for both teams (not entered). It lists only the five
  // scorers. Points sum to 34. CJSR agrees on Ciser (12, two 3s) and Tremarco (11, one 3). No full quarter scoring published yet: CJSR says
  // tied 31-31 after three, then 3-13 in the fourth. Re-open NJRB and MaxPreps next sweep.
  {
    week: 'Dec 28',
    opponent: 'at Morris Knolls',
    date: 'Dec 28, 2026',
    result: 'L, 34-44',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', '3PM'],
        rows: [
          { cells: ['Amanda Ciser', 12, 2] },
          { cells: ['Samantha Tremarco', 11, 1] },
          { cells: ['Reese Paxson', 5, 0] },
          { cells: ['Madeline Corbitt', 3, 0] },
          { cells: ['Juliet Kohutis', 3, 1] },
          { cells: ['Team', 34, 4] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/3641/' },
      { label: 'CJ Sports Radio (recap)', url: 'https://cjsportsradio.com/2026/12/28/holiday-hoopfest-at-paterson-kennedy-postponed-due-to-storm-but-local-events-play-on-as-montgomery-watchung-hills-perth-amboy-magnet-win-girls-holiday-tourney-games/' },
    ],
  },
  // 2026-12-29 evening sweep: points and 3PM only; NJRB game/5056 has 0 in every other column for both teams (not entered). Points sum to 53,
  // 3PM to 8. NJRB notes 12 as Erin Brocklehurst's career high. Re-open NJRB and MaxPreps next sweep for the rest and for quarter scoring.
  // 2026-12-30 sweep: CJSR agrees on Ciser (15) and Erin Brocklehurst (12). NJRB games 3641 and 5056 still have 0 in every other column.
  // 2026-12-31 sweep: same zeros on NJRB. TAPinto agrees on Ciser (15, four 3s), Brocklehurst (12, 7-for-7 foul shots) and Tremarco (7). No full
  // quarter scoring yet: it was 34-36 after three, then 19-6 in the fourth.
  {
    week: 'Dec 29',
    opponent: 'vs A.L. Johnson',
    date: 'Dec 29, 2026',
    result: 'W, 53-42',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', '3PM'],
        rows: [
          { cells: ['Amanda Ciser', 15, 4] },
          { cells: ['Erin Brocklehurst', 12, 1] },
          { cells: ['Samantha Tremarco', 7, 1] },
          { cells: ['Kalaya Schraft', 6, 2] },
          { cells: ['Madeline Corbitt', 6, 0] },
          { cells: ['Penelope Nemeth', 6, 0] },
          { cells: ['Quinn Levash', 1, 0] },
          { cells: ['Reese Paxson', 0, 0] },
          { cells: ['Team', 53, 8] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/5056/' },
      { label: 'CJ Sports Radio (recap)', url: 'https://cjsportsradio.com/2026/12/29/tuesday-girls-holiday-tournament-roundup-rutgers-prep-tops-aquinas-down-the-shore-franklin-pingry-win-at-holiday-hoopfest-in-paterson-middlesex-claims-manville-holiday-tourney-title/' },
      { label: 'TAPinto (recap)', url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-basketball-bridgewater-raritan-wins-53-42-over-a-l-johnson' },
    ],
  },
];
