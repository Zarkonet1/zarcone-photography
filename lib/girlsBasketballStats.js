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
// 2026-12-18 sweep: leaders through 2 games. NJRB game/3420 (Dec 17) reports points and 3-pointers only: every REB/AST/STL/BLK
// cell is 0 for both teams, i.e. not entered, so those four cards still rest on Dec 15 alone. Ciser 13 + 20 = 33 matches
// NJRB's Stats tab (16.5 PPG). Re-open game/3420 next sweep in case the other columns get filled in.
export const TEAM_LEADERS_2026_27 = [
  { category: 'Points', name: 'Amanda Ciser', number: 12, value: '33', detail: 'Through 2 games (16.5 per game): 20 vs. Hunterdon Central, 13 at Rutgers Prep' },
  { category: 'Rebounds', name: 'Amanda Ciser', number: 12, value: '5', detail: 'Dec 15 only, tied with Samantha Tremarco (5). Not reported for Dec 17' },
  { category: 'Assists', name: 'Erin Brocklehurst', number: 22, value: '3', detail: 'Dec 15 only. Not reported for Dec 17' },
  { category: 'Steals', name: 'Reese Paxson', number: 1, value: '2', detail: 'Dec 15 only. Not reported for Dec 17' },
  { category: 'Blocks', name: 'Amanda Ciser', number: 12, value: '2', detail: 'Dec 15 only. Not reported for Dec 17' },
];

// 2026-12-17 sweep: Dec 15 player table added from NJRB game/2661 (column sums match NJRB's team totals);
// quarter scoring is MaxPreps. NJRB lists Kalaya Schraft, who is NOT on the MaxPreps roster (stamp Nov 13),
// so she has no ROSTER_2026_27 row (no published number or grade).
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
  // 2026-12-18 sweep: points and 3PM only (other columns not entered on NJRB; see note above the leaders).
  {
    week: 'Dec 17',
    opponent: 'vs Hunterdon Central',
    date: 'Dec 17, 2026',
    result: 'W, 47-28',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'PTS', '3PM'],
        rows: [
          { cells: ['Amanda Ciser', 20, 5] },
          { cells: ['Kalaya Schraft', 8, 2] },
          { cells: ['Erin Brocklehurst', 7, 1] },
          { cells: ['Reese Paxson', 5, 1] },
          { cells: ['Madeline Corbitt', 4, 0] },
          { cells: ['Samantha Tremarco', 3, 1] },
          { cells: ['Team', 47, 10] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book (player box score)', url: 'https://njrecordbook.com/girls-basketball/game/3420/' },
    ],
  },
];
