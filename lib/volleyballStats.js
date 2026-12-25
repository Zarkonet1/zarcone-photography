// BRHS Panther Girls Volleyball — player stats, single source of truth.
//
// Feeds components/team-dashboard/StatsSection.jsx, the same generic
// component football's lib/footballStats.js feeds — see that file's header
// for the full rationale on why this component makes no sport-specific
// assumptions. Nothing here is football-specific; the shape is identical:
// TEAM_LEADERS_2026 ({ category, name, number, value, detail, photo }) and
// WEEKLY_BOX_SCORES_2026 ({ week, opponent, date, result, categories, sources }).
//
// TIER 1: every number here is pulled from NJRecordBook.com's published box
// scores (njrecordbook.com/girls-volleyball/game/{id}/) — never estimated.
// NJRecordBook (NJRB) is a real, established NJ HS sports stats site (every
// season since 2010; box scores, AdjEM power rankings, season leaders) —
// added to VOLLEYBALL-SOURCES.md 2026-09-08 after Tom flagged a screenshot
// of its Daily Leaders page showing real BR player stat lines (Krizan 27
// assists, Hilton 5 assists/11 digs on Sat Sep 5) that matched this exact
// source's Jefferson Township box score exactly, confirming it's accurate
// and worth building a Stats section around — this file is the result.
//
// Columns are K (kills), A (assists), D (digs), B (blocks — NJRB reports
// some block totals as half-points, e.g. 0.5/3.5, for shared/assisted
// blocks; left as-is rather than rounded), and Ace (service aces). NJRB's
// box scores don't report a serve-receive or hitting-percentage column, so
// none is included here — same no-fabrication rule as football's stats
// file: only what the source actually publishes.
//
// Built 2026-09-08, covering the first 5 matches; updated 2026-09-15 to add
// the Sep 8 (Mount St. Mary) and Sep 10 (Rutgers Prep) box scores — both
// were missing for a week; caught when Tom asked directly whether stats
// were current. Season-to-date leader totals were cross-checked by hand
// (summing each player's per-game lines against NJRB's own season-leaders
// total) before writing them below — all five matched exactly, including a
// leader change: Margarita Silvar overtook Klaudia Swider for the Aces lead
// (17 to 15) as of the Sep 10 game. Add one entry to WEEKLY_BOX_SCORES_2026
// per match as NJRB (or another sourced box score) publishes one, then
// re-check TEAM_LEADERS_2026 the same session — same hand-curated,
// not-auto-derived pattern as football's file. TEAM_LEADERS_2026 values
// below are NJRB's own season-to-date totals from the team stats page
// (njrecordbook.com/girls-volleyball/bridgewater-raritan/), not hand-summed
// across the per-match box scores, though both should agree.
//
// `photo` intentionally omitted on every leader below — unlike football,
// volleyball has no jersey-number-portraits-on-file convention yet
// (PORTRAIT_NUMBERS in page.jsx is still empty pending a Media Day shoot).
// StatsSection renders a jersey-number fallback tile when `photo` is absent.

export const TEAM_LEADERS_2026 = [
  {
    category: 'Kills',
    name: 'Margarita Silvar',
    number: 7,
    value: '243',
    detail: '18 in the Oct 17 county quarterfinal win over Hillsborough; 17 in the Sep 2 five-set loss to Westfield',
  },
  {
    category: 'Assists',
    name: 'Brooke Krizan',
    number: 14,
    value: '555',
    detail: '39 in the Sep 2 loss to Westfield; 37 in the Nov 3 state playoff loss at Fair Lawn',
  },
  {
    category: 'Digs',
    name: 'Camille Hilton',
    number: 5,
    value: '574',
    detail: '38 in the Oct 30 loss to Delaware Valley; 37 in the Sep 30 win over Governor Livingston',
  },
  {
    category: 'Aces',
    name: 'Camille Hilton',
    number: 5,
    value: '50',
    detail: '7 in the Oct 19 win at Voorhees; 6 in the Sep 5 win over Jefferson Township',
  },
  {
    category: 'Blocks',
    name: 'Viktoria Borodkin',
    number: 19,
    value: '90',
    detail: '9.5 in the Oct 17 county quarterfinal win over Hillsborough; 8 in the Oct 7 win over Colonia',
  },
];

// Re-pulled fresh from NJRB's team page 2026-09-25 sweep: NJRB had newly
// caught up on several matches that were previously missing from its own
// schedule (documented as lagging at 3-4/2-2 through Sep 10 as of the
// 09-24 sweep) — totals above now reflect games through Sep 22 (11 played).
// Re-pulled again 2026-10-02 sweep (13 played, through Sep 30). NOTE: NJRB's
// Sep 29 Rutgers Prep box score (game/20014) reports NO individual BR stats
// (set scores only: 25-16, 20-25, 23-25), so no WEEKLY_BOX_SCORES_2026 entry
// for that match — yet NJRB's season totals moved by more than the Sep 30
// line alone (e.g. Slivar K 81 -> 102 vs. +15 on Sep 30), so some Sep 29 /
// earlier stats were evidently folded into season totals without a posted
// box score. Leaders above are NJRB's own totals, not hand-summed.
// Sep 15 (at Hunterdon Central, L 0-2) box score page exists on NJRB but
// reports no individual BR stat line ("No individual stats reported") —
// no WEEKLY_BOX_SCORES_2026 entry added for that match per the
// no-fabrication rule; the result itself is already reflected in
// lib/volleyballSchedule.js.
//
// Re-pulled 2026-10-03 sweep (15 played, through Oct 2): Slivar 112 K / 27
// aces, Krizan 301 A, Hilton 246 D, Borodkin 34.5 B. Kills/digs/aces/blocks
// match the hand-sum of prior totals + the Oct 1 and Oct 2 box scores below
// exactly; Assists do NOT (242 + 11 + 18 = 271, but NJRB shows 301) — same
// pattern as the 10-02 note: NJRB folded in Krizan assists from a match with
// no posted box score (the unreported Sep 29 line is the likely source, not
// confirmed). NJRB's own season total is what's displayed, per standing rule.
//
// Re-pulled 2026-10-08 audit (17 played, through Oct 7): Silvar 115 K / 27
// aces, Krizan 318 A, Hilton 272 D, Borodkin 44.5 B. All five equal the
// 10-03 totals + the Oct 6 and Oct 7 box scores below exactly. Colonia set
// scores omitted: NJRB's set table is misaligned for that match and MaxPreps
// shows no set scores, so only the 2-0 result is stated.
//
// Re-pulled 2026-10-11 sweep (18 played, through Oct 9): Slivar 129 K / 33
// aces, Krizan 324 A, Hilton 309 D, Borodkin 51.5 B (NJRB team page). Totals
// run slightly above the hand-sum of listed box scores (e.g. kills 115 + 11
// = 126 vs 129) because NJRB folds in lines from matches with no posted box
// score; NJRB's own season totals are displayed per standing rule. Leader
// detail lines are unchanged and still accurate.
//
// Re-pulled 2026-10-18 sweep (NJRB team page, 21 played incl. Oct 17 SCT
// quarterfinal): Slivar 152 K / 36 aces, Krizan 371 A, Hilton 380 D,
// Borodkin 59.5 B. Totals include lines from matches without a posted box
// score here (Oct 17 vs Hillsborough, NJRB game/21641, shows only a single
// Hilton 22-dig line; no WEEKLY_BOX_SCORES_2026 entry added for it).
// Leader detail lines are unchanged and still accurate.
//
// Re-pulled 2026-11-25 sweep (NJRB team page Stats tab, final - NJRB shows
// 27 played, 13-14, incl. Oct 22 SCT final and Oct 30 vs Delaware Valley):
// Slivar 243 K / 41 aces, Krizan 555 A, Hilton 574 D / 50 aces, Borodkin
// 90 B. ACES LEADER CHANGED: Hilton 50 > Albano 44 > Slivar 41 (was Slivar
// 36 at the 10-18 pull). Caveat: NJRB's totals include an Oct 30 DV line
// (NJRB-only L 1-3, published 2026-11-27 per Tom; MaxPreps' 13-13 final does not count that match) - see
// lib/volleyballSchedule.js. Season-total figures shown per standing rule.
// Hilton ace detail games taken from the box scores below.
//
// 2026-12-24 evening sweep: NJRB back-filled the seven matches that had no BR lines (Sep 15, Sep 29, Oct 17, 19, 21, 22, Nov 3), so the
// notes above saying those have no box score are superseded. All 27 matches now have an entry. Leader detail lines updated to the true
// season highs. Sep 2 Albano aces 4 -> 5 (NJRB revision). NJRB shows no set scores for Sep 15.
//
// Per-match box scores — BR's own stat lines only (not the opponent's),
// same convention as football's file. `categories` uses a single generic
// "Box Score" table since NJRB reports one unified stat line per player
// (K/A/D/B/Ace) rather than football's split passing/rushing/receiving
// tables. Only players with at least one nonzero stat in a given match are
// listed, matching what NJRB itself displays.
export const WEEKLY_BOX_SCORES_2026 = [
  {
    week: 'Sep 1',
    opponent: 'at Hillsborough',
    date: 'Sep 1, 2026',
    result: 'W, 2-1 (25-13, 25-27, 25-18)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Reese Albano (#2)', 8, 0, 0, 0, 1] },
          { cells: ['Margarita Silvar (#7)', 8, 0, 6, 0, 6] },
          { cells: ['Klaudia Swider (#21)', 6, 0, 3, 2, 1] },
          { cells: ['Viktoria Borodkin (#19)', 5, 1, 1, 1, 0] },
          { cells: ['Riley Romanak (#8)', 3, 0, 0, 0, 0] },
          { cells: ['Eleana Dai (#11)', 1, 0, 0, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 1, 25, 10, 0, 1] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 1] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 3, 25, 0, 3] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/18571/' },
    ],
  },
  {
    week: 'Sep 2',
    opponent: 'vs Westfield',
    date: 'Sep 2, 2026',
    result: 'L, 2-3 (25-21, 25-21, 14-25, 20-25, 9-15)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 17, 0, 8, 1, 0] },
          { cells: ['Reese Albano (#2)', 14, 0, 18, 1, 5] },
          { cells: ['Viktoria Borodkin (#19)', 5, 1, 2, 5, 0] },
          { cells: ['Klaudia Swider (#21)', 3, 0, 5, 2, 1] },
          { cells: ['Eleana Dai (#11)', 2, 0, 1, 0, 0] },
          { cells: ['Camille Hilton (#5)', 1, 1, 31, 0, 3] },
          { cells: ['Arielle Wang (#28)', 1, 0, 0, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 0, 39, 17, 0, 1] },
          { cells: ['Jackie Oram (#25)', 0, 0, 6, 0, 0] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 1] },
          { cells: ['Riley Romanak (#8)', 0, 0, 2, 0, 3] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 7, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19107/' },
    ],
  },
  {
    week: 'Sep 3',
    opponent: 'vs North Hunterdon',
    date: 'Sep 3, 2026',
    result: 'W, 2-0 (25-19, 25-15)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 7, 0, 4, 0.5, 3] },
          { cells: ['Eleana Dai (#11)', 5, 0, 0, 0, 0] },
          { cells: ['Viktoria Borodkin (#19)', 3, 0, 2, 3.5, 0] },
          { cells: ['Klaudia Swider (#21)', 3, 0, 4, 1, 1] },
          { cells: ['Jackie Oram (#25)', 3, 0, 7, 0, 2] },
          { cells: ['Arielle Wang (#28)', 1, 0, 0, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 0, 14, 7, 0, 2] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 0] },
          { cells: ['Bellina Locrotondo (#3)', 0, 1, 0, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 1, 18, 0, 0] },
          { cells: ['Riley Romanak (#8)', 0, 0, 1, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19155/' },
    ],
  },
  {
    week: 'Sep 5',
    opponent: 'vs Jefferson Township',
    date: 'Sep 5, 2026',
    result: 'W, 3-0 (27-25, 25-14, 25-15)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 14, 0, 2, 1, 0] },
          { cells: ['Margarita Silvar (#7)', 12, 0, 3, 1, 2] },
          { cells: ['Jackie Oram (#25)', 5, 0, 5, 0, 4] },
          { cells: ['Brooke Krizan (#14)', 4, 27, 5, 1, 2] },
          { cells: ['Riley Romanak (#8)', 1, 0, 1, 0, 1] },
          { cells: ['Camille Hilton (#5)', 1, 5, 11, 0, 6] },
          { cells: ['Arielle Wang (#28)', 1, 0, 0, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 0, 6, 1, 8] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 0] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20743/' },
    ],
  },
  {
    week: 'Sep 5',
    opponent: 'vs Old Bridge',
    date: 'Sep 5, 2026',
    result: 'L, 0-3 (15-25, 10-25, 22-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Jackie Oram (#25)', 6, 0, 5, 0, 1] },
          { cells: ['Margarita Silvar (#7)', 6, 1, 6, 0, 0] },
          { cells: ['Viktoria Borodkin (#19)', 4, 1, 1, 3, 0] },
          { cells: ['Brooke Krizan (#14)', 3, 13, 8, 0, 1] },
          { cells: ['Klaudia Swider (#21)', 1, 0, 4, 1, 2] },
          { cells: ['Riley Romanak (#8)', 1, 0, 1, 0, 2] },
          { cells: ['Camille Hilton (#5)', 0, 5, 17, 0, 0] },
          { cells: ['Sara Abbaszadeh (#12)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19162/' },
    ],
  },
  {
    week: 'Sep 8',
    opponent: 'vs Mount St. Mary Academy',
    date: 'Sep 8, 2026',
    result: 'L, 0-2 (22-25, 17-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Jackie Oram (#25)', 6, 0, 6, 0, 1] },
          { cells: ['Viktoria Borodkin (#19)', 4, 0, 1, 2, 0] },
          { cells: ['Autumn Sachs (#16)', 3, 0, 0, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 3, 14, 7, 0, 1] },
          { cells: ['Margarita Silvar (#7)', 2, 1, 4, 0, 2] },
          { cells: ['Camille Hilton (#5)', 1, 3, 8, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 1, 0, 3, 0, 1] },
          { cells: ['Riley Romanak (#8)', 1, 0, 2, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19182/' },
    ],
  },
  {
    week: 'Sep 10',
    opponent: 'at Rutgers Prep',
    date: 'Sep 10, 2026',
    result: 'L, 1-2 (25-19, 18-25, 20-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 8, 0, 2, 0, 0] },
          { cells: ['Reese Albano (#2)', 5, 0, 4, 0, 2] },
          { cells: ['Margarita Silvar (#7)', 3, 2, 5, 1, 4] },
          { cells: ['Eleana Dai (#11)', 2, 0, 1, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 2, 0, 0, 0, 1] },
          { cells: ['Brooke Krizan (#14)', 1, 14, 8, 0, 3] },
          { cells: ['Jackie Oram (#25)', 1, 0, 9, 0, 3] },
          { cells: ['Camille Hilton (#5)', 0, 3, 13, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20788/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Sep 15',
    opponent: 'vs Hunterdon Central',
    date: 'Sep 15, 2026',
    result: 'L, 0-2',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 6, 0, 5, 0, 1] },
          { cells: ['Viktoria Borodkin (#19)', 3, 0, 0, 1, 0] },
          { cells: ['Jackie Oram (#25)', 1, 0, 6, 0, 0] },
          { cells: ['Reese Albano (#2)', 1, 0, 1, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 1, 11, 0, 2] },
          { cells: ['Brooke Krizan (#14)', 0, 9, 9, 0, 0] },
          { cells: ['Riley Romanak (#8)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19011/' },
    ],
  },
  {
    week: 'Sep 17',
    opponent: 'vs Roxbury',
    date: 'Sep 17, 2026',
    result: 'L, 1-2 (27-29, 25-17, 20-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 14, 1, 10, 1, 2] },
          { cells: ['Viktoria Borodkin (#19)', 8, 0, 3, 4, 0] },
          { cells: ['Reese Albano (#2)', 7, 0, 11, 0, 1] },
          { cells: ['Jackie Oram (#25)', 2, 0, 12, 0, 0] },
          { cells: ['Riley Romanak (#8)', 2, 0, 1, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 1, 29, 7, 0, 2] },
          { cells: ['Camille Hilton (#5)', 0, 3, 25, 0, 2] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 2, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 0, 0, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/19373/' },
    ],
  },
  {
    week: 'Sep 18',
    opponent: 'vs Hillsborough',
    date: 'Sep 18, 2026',
    result: 'W, 2-0 (25-12, 25-17)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 8, 0, 1, 1, 0] },
          { cells: ['Margarita Silvar (#7)', 7, 0, 8, 1, 3] },
          { cells: ['Riley Romanak (#8)', 3, 0, 4, 1, 2] },
          { cells: ['Quinn Levash', 1, 0, 0, 1, 0] },
          { cells: ['Brooke Krizan (#14)', 1, 14, 0, 0, 1] },
          { cells: ['Jackie Oram (#25)', 0, 1, 8, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 1, 11, 0, 1] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 1] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20986/' },
    ],
  },
  {
    week: 'Sep 22',
    opponent: 'at North Hunterdon',
    date: 'Sep 22, 2026',
    result: 'L, 0-2 (16-25, 19-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 5, 0, 3, 0, 0] },
          { cells: ['Jackie Oram (#25)', 2, 0, 3, 0, 1] },
          { cells: ['Riley Romanak (#8)', 2, 0, 4, 0, 1] },
          { cells: ['Reese Albano (#2)', 1, 0, 1, 0, 0] },
          { cells: ['Viktoria Borodkin (#19)', 1, 0, 1, 1, 0] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 2, 0, 3] },
          { cells: ['Brooke Krizan (#14)', 0, 10, 5, 0, 1] },
          { cells: ['Camille Hilton (#5)', 0, 1, 11, 0, 0] },
          { cells: ['Quinn Levash', 0, 0, 2, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21266/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Sep 29',
    opponent: 'vs Rutgers Prep',
    date: 'Sep 29, 2026',
    result: 'L, 1-2 (25-16, 20-25, 23-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 6, 0, 0, 2, 0] },
          { cells: ['Reese Albano (#2)', 5, 0, 8, 0, 1] },
          { cells: ['Brooke Krizan (#14)', 3, 17, 10, 0, 1] },
          { cells: ['Margarita Silvar (#7)', 3, 0, 5, 0, 2] },
          { cells: ['Quinn Levash (#20)', 2, 0, 2, 1, 0] },
          { cells: ['Camille Hilton (#5)', 0, 1, 20, 0, 2] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 1] },
          { cells: ['Riley Romanak (#8)', 0, 0, 3, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20014/' },
    ],
  },
  {
    week: 'Sep 30',
    opponent: 'vs Governor Livingston',
    date: 'Sep 30, 2026',
    result: 'W, 3-1 (25-18, 21-25, 27-25, 26-24)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 15, 0, 11, 2, 1] },
          { cells: ['Viktoria Borodkin (#19)', 12, 0, 1, 3, 0] },
          { cells: ['Eleana Dai (#11)', 9, 0, 0, 1, 0] },
          { cells: ['Brooke Krizan (#14)', 5, 34, 7, 0, 0] },
          { cells: ['Riley Romanak (#8)', 5, 0, 15, 0, 1] },
          { cells: ['Reese Albano (#2)', 3, 0, 12, 0, 2] },
          { cells: ['Camille Hilton (#5)', 0, 9, 37, 0, 1] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 2, 1, 0] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 1] },
          { cells: ['Klaudia Swider', 0, 1, 1, 0, 2] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20000/' },
    ],
  },
  {
    week: 'Oct 1',
    opponent: 'vs Sparta',
    date: 'Oct 1, 2026',
    result: 'W, 2-0 (25-15, 25-19)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 4, 0, 9, 0, 3] },
          { cells: ['Eleana Dai (#11)', 2, 0, 0, 2, 0] },
          { cells: ['Viktoria Borodkin (#19)', 2, 0, 2, 5, 0] },
          { cells: ['Riley Romanak (#8)', 2, 0, 9, 0, 1] },
          { cells: ['Brooke Krizan (#14)', 1, 11, 4, 1, 0] },
          { cells: ['Reese Albano (#2)', 1, 1, 8, 3, 1] },
          { cells: ['Camille Hilton (#5)', 1, 0, 12, 0, 0] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 2, 0, 2] },
          { cells: ['Klaudia Swider', 0, 1, 1, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/17518/' },
      { label: 'MaxPreps recap', url: 'https://www.maxpreps.com/news/CyxSN89PJ0-Aloq4eYXK1A/volleyball-recap-sparta-falls-to-bridgewater-raritan.htm' },
    ],
  },
  {
    week: 'Oct 2',
    opponent: 'vs Hopewell Valley Central',
    date: 'Oct 2, 2026',
    result: 'W, 2-0 (25-21, 25-21)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 8, 0, 0, 4, 0] },
          { cells: ['Margarita Silvar (#7)', 6, 0, 7, 1, 0] },
          { cells: ['Riley Romanak (#8)', 4, 0, 3, 0, 1] },
          { cells: ['Eleana Dai (#11)', 2, 0, 1, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 2, 18, 1, 0, 0] },
          { cells: ['Reese Albano (#2)', 1, 0, 6, 0, 5] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 0, 0, 2] },
          { cells: ['Klaudia Swider', 0, 0, 0, 0, 1] },
          { cells: ['Camille Hilton (#5)', 0, 4, 16, 0, 3] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/17595/' },
      { label: 'MaxPreps recap', url: 'https://www.maxpreps.com/news/Xu7Zgr1peEyj390_D4n4_g/volleyball-recap-bridgewater-raritan-rolls-to-its-third-straight-win.htm' },
    ],
  },
  {
    week: 'Oct 6',
    opponent: 'at Hunterdon Central',
    date: 'Oct 6, 2026',
    result: 'L, 0-2 (14-25, 12-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 3, 0, 0, 2, 0] },
          { cells: ['Reese Albano (#2)', 1, 0, 2, 1, 2] },
          { cells: ['Margarita Silvar (#7)', 1, 0, 1, 0, 0] },
          { cells: ['Arielle Wang (#28)', 1, 0, 1, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 0, 3, 5, 1, 0] },
          { cells: ['Camille Hilton (#5)', 0, 2, 12, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 0, 0, 2] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 2, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/17632/' },
    ],
  },
  {
    week: 'Oct 7',
    opponent: 'vs Colonia',
    date: 'Oct 7, 2026',
    result: 'W, 2-0',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 5, 0, 0, 8, 0] },
          { cells: ['Brooke Krizan (#14)', 3, 14, 10, 0, 0] },
          { cells: ['Reese Albano (#2)', 2, 0, 2, 0, 1] },
          { cells: ['Margarita Silvar (#7)', 2, 0, 3, 0, 0] },
          { cells: ['Quinn Levash (#20)', 1, 0, 0, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 5, 14, 0, 1] },
          { cells: ['Riley Romanak (#8)', 0, 0, 5, 0, 6] },
          { cells: ['Sara Abbaszadeh (#12)', 0, 0, 1, 0, 0] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 0, 0, 1] },
          { cells: ['Klaudia Swider (#21)', 0, 0, 0, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20667/' },
    ],
  },
  {
    week: 'Oct 9',
    opponent: 'at Montgomery',
    date: 'Oct 9, 2026',
    result: 'W, 2-1 (24-26, 26-24, 25-18)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 11, 3, 10, 0, 4] },
          { cells: ['Brooke Krizan (#14)', 10, 19, 2, 1, 0] },
          { cells: ['Viktoria Borodkin (#19)', 5, 0, 3, 5, 0] },
          { cells: ['Arielle Wang (#28)', 3, 0, 7, 0, 0] },
          { cells: ['Quinn Levash (#20)', 2, 0, 0, 1, 0] },
          { cells: ['Reese Albano (#2)', 2, 2, 10, 0, 1] },
          { cells: ['Riley Romanak (#8)', 2, 1, 2, 0, 2] },
          { cells: ['Bellina Locrotondo (#3)', 0, 1, 0, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 7, 17, 0, 4] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 1, 0, 2] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 0, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/17907/' },
    ],
  },
  {
    week: 'Oct 13',
    opponent: 'at Mount St. Mary Academy',
    date: 'Oct 13, 2026',
    result: 'L, 1-2 (13-25, 25-23, 15-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 11, 0, 10, 0, 0] },
          { cells: ['Viktoria Borodkin (#19)', 4, 0, 3, 3, 0] },
          { cells: ['Reese Albano (#2)', 2, 2, 8, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 2, 15, 5, 0, 0] },
          { cells: ['Quinn Levash (#20)', 1, 1, 0, 1, 0] },
          { cells: ['Arielle Wang (#28)', 1, 1, 10, 0, 0] },
          { cells: ['Bellina Locrotondo (#3)', 1, 0, 2, 0, 1] },
          { cells: ['Riley Romanak (#8)', 1, 0, 2, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 2, 17, 0, 0] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 2, 0, 1] },
          { cells: ['Jackie Oram (#25)', 0, 0, 1, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 0, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/17993/' },
    ],
  },
  {
    week: 'Oct 14',
    opponent: 'vs Piscataway',
    date: 'Oct 14, 2026',
    result: 'W, 3-1 (25-11, 25-19, 18-25, 25-14)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 15, 0, 4, 5, 0] },
          { cells: ['Margarita Silvar (#7)', 12, 1, 0, 0, 3] },
          { cells: ['Arielle Wang (#28)', 11, 0, 6, 0, 0] },
          { cells: ['Reese Albano (#2)', 5, 0, 11, 1, 5] },
          { cells: ['Brooke Krizan (#14)', 3, 32, 6, 1, 0] },
          { cells: ['Eleana Dai (#11)', 1, 1, 4, 0, 0] },
          { cells: ['Camille Hilton (#5)', 1, 6, 32, 0, 2] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 2, 0, 2] },
          { cells: ['Jackie Oram (#25)', 0, 0, 2, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 1, 0, 0] },
          { cells: ['Riley Romanak (#8)', 0, 0, 2, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/18008/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Oct 17',
    opponent: 'vs Hillsborough (Somerset County Tournament quarterfinal)',
    date: 'Oct 17, 2026',
    result: 'W, 3-1 (25-19, 16-25, 25-16, 25-20)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 18, 1, 8, 0, 1] },
          { cells: ['Arielle Wang (#28)', 8, 0, 7, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 2, 25, 10, 2, 0] },
          { cells: ['Viktoria Borodkin (#19)', 2, 0, 1, 9.5, 0] },
          { cells: ['Camille Hilton (#5)', 1, 2, 22, 0, 5] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 0, 0, 4] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 2, 0, 0] },
          { cells: ['Jackie Oram (#25)', 0, 0, 5, 0, 2] },
          { cells: ['Reese Albano (#2)', 0, 1, 6, 1.5, 6] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 0, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21641/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Oct 19',
    opponent: 'at Voorhees',
    date: 'Oct 19, 2026',
    result: 'W, 3-0 (25-8, 25-11, 25-14)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 11, 0, 2, 0, 0] },
          { cells: ['Viktoria Borodkin (#19)', 4, 1, 2, 1, 0] },
          { cells: ['Arielle Wang (#28)', 2, 0, 0, 0, 0] },
          { cells: ['Brooke Krizan (#14)', 2, 14, 7, 0, 0] },
          { cells: ['Quinn Levash (#20)', 2, 0, 2, 2, 2] },
          { cells: ['Reese Albano (#2)', 2, 0, 4, 0, 6] },
          { cells: ['Riley Romanak (#8)', 1, 0, 0, 1, 0] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 1, 0] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 2, 0, 5] },
          { cells: ['Camille Hilton (#5)', 0, 4, 23, 0, 7] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 1, 0, 0] },
          { cells: ['Jackie Oram (#25)', 0, 0, 3, 0, 3] },
          { cells: ['Klaudia Swider (#21)', 0, 4, 0, 0, 4] },
          { cells: ['Sara Abbaszadeh (#12)', 0, 0, 3, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/20887/' },
    ],
  },
  {
    week: 'Oct 20',
    opponent: 'at Rutgers Prep (Somerset County Tournament semifinal)',
    date: 'Oct 20, 2026',
    result: 'W, 3-2 (20-25, 25-21, 29-27, 22-25, 15-7)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 14, 0, 9, 0, 2] },
          { cells: ['Viktoria Borodkin (#19)', 12, 0, 1, 7, 0] },
          { cells: ['Arielle Wang (#28)', 9, 0, 7, 1, 0] },
          { cells: ['Autumn Sachs (#16)', 3, 0, 4, 2, 1] },
          { cells: ['Brooke Krizan (#14)', 2, 29, 9, 2, 0] },
          { cells: ['Quinn Levash (#20)', 1, 0, 0, 3, 0] },
          { cells: ['Camille Hilton (#5)', 1, 8, 32, 0, 2] },
          { cells: ['Reese Albano (#2)', 0, 0, 6, 0, 1] },
          { cells: ['Jackie Oram (#25)', 0, 0, 5, 0, 5] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 3] },
          { cells: ['Klaudia Swider (#21)', 0, 0, 0, 0, 3] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21710/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Oct 21',
    opponent: 'at Warren Hills Regional',
    date: 'Oct 21, 2026',
    result: 'L, 1-2 (25-23, 18-25, 17-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Viktoria Borodkin (#19)', 11, 0, 5, 2, 0] },
          { cells: ['Margarita Silvar (#7)', 10, 1, 9, 0, 1] },
          { cells: ['Arielle Wang (#28)', 5, 0, 3, 0, 0] },
          { cells: ['Quinn Levash (#20)', 3, 0, 0, 1, 0] },
          { cells: ['Brooke Krizan (#14)', 1, 25, 4, 0, 0] },
          { cells: ['Reese Albano (#2)', 1, 0, 4, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 2, 30, 0, 1] },
          { cells: ['Jackie Oram (#25)', 0, 1, 9, 0, 1] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 1, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21516/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Oct 22',
    opponent: 'at Mount St. Mary Academy (Somerset County Tournament final)',
    date: 'Oct 22, 2026',
    result: 'L, 0-3 (14-25, 25-27, 19-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 10, 0, 2, 0, 0] },
          { cells: ['Arielle Wang (#28)', 8, 1, 6, 0, 1] },
          { cells: ['Viktoria Borodkin (#19)', 6, 0, 2, 1, 0] },
          { cells: ['Reese Albano (#2)', 2, 1, 4, 0, 1] },
          { cells: ['Quinn Levash (#20)', 1, 0, 1, 1, 0] },
          { cells: ['Brooke Krizan (#14)', 1, 25, 11, 1, 0] },
          { cells: ['Bellina Locrotondo (#3)', 1, 0, 3, 0, 1] },
          { cells: ['Camille Hilton (#5)', 0, 1, 36, 0, 1] },
          { cells: ['Autumn Sachs (#16)', 0, 0, 1, 0, 0] },
          { cells: ['Jackie Oram (#25)', 0, 0, 12, 0, 2] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 0, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21768/' },
    ],
  },
  // Added 2026-11-27 per Tom: Oct 30 published on NJRB alone (MaxPreps never posted a score).
  // NJRB lists 'M. Slivar'; Tom confirmed the page spelling 'Silvar' is correct (2026-11-27).
  // 2026-12-24: 'C. Amalfitano' is Clare (#6). NJRB's team table lists one C. Amalfitano, #6, 11 GP, and that count covers every match she appears in.
  {
    week: 'Oct 30',
    opponent: 'vs Delaware Valley',
    date: 'Oct 30, 2026',
    result: 'L, 1-3 (21-25, 11-25, 25-21, 23-25)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 13, 1, 5, 1, 0] },
          { cells: ['Viktoria Borodkin (#19)', 11, 1, 1, 5, 0] },
          { cells: ['Brooke Krizan (#14)', 6, 29, 12, 2, 1] },
          { cells: ['Arielle Wang (#28)', 5, 0, 0, 0, 0] },
          { cells: ['Quinn Levash (#20)', 5, 0, 2, 2, 0] },
          { cells: ['Reese Albano (#2)', 3, 0, 7, 2, 0] },
          { cells: ['Autumn Sachs (#16)', 1, 0, 0, 0, 0] },
          { cells: ['Jackie Oram (#25)', 1, 0, 10, 0, 3] },
          { cells: ['Riley Romanak (#8)', 1, 0, 2, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 8, 38, 0, 4] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 1, 0, 1] },
          { cells: ['Clare Amalfitano (#6)', 0, 0, 1, 0, 0] },
          { cells: ['Eleana Dai (#11)', 0, 0, 0, 0, 0] },
          { cells: ['Klaudia Swider (#21)', 0, 4, 3, 0, 1] },
          { cells: ['Sara Abbaszadeh (#12)', 0, 0, 1, 0, 0] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21847/' },
    ],
  },
  // Added 2026-12-24 evening sweep: NJRB has since filled in BR player lines for this match.
  {
    week: 'Nov 3',
    opponent: 'at Fair Lawn (NJSIAA first round)',
    date: 'Nov 3, 2026',
    result: 'L, 2-3 (20-25, 22-25, 25-23, 26-24, 12-15)',
    categories: [
      {
        label: 'Box Score',
        columns: ['Player', 'K', 'A', 'D', 'B', 'Ace'],
        rows: [
          { cells: ['Margarita Silvar (#7)', 15, 2, 9, 0, 1] },
          { cells: ['Viktoria Borodkin (#19)', 14, 1, 2, 5, 0] },
          { cells: ['Brooke Krizan (#14)', 8, 37, 12, 1, 0] },
          { cells: ['Quinn Levash (#20)', 6, 0, 0, 3, 0] },
          { cells: ['Reese Albano (#2)', 5, 1, 13, 0, 3] },
          { cells: ['Arielle Wang (#28)', 3, 1, 4, 0, 0] },
          { cells: ['Camille Hilton (#5)', 0, 3, 35, 0, 0] },
          { cells: ['Jackie Oram (#25)', 0, 1, 8, 0, 3] },
          { cells: ['Bellina Locrotondo (#3)', 0, 0, 2, 0, 3] },
          { cells: ['Klaudia Swider (#21)', 0, 1, 1, 0, 1] },
        ],
      },
    ],
    sources: [
      { label: 'NJ Record Book', url: 'https://njrecordbook.com/girls-volleyball/game/21946/' },
    ],
  },
];
