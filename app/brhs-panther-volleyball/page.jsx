'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import Testimonials from '@/components/Testimonials';
import GalleryAlertSignup from '@/components/GalleryAlertSignup';
import GalleryAlertToast from '@/components/GalleryAlertToast';
import styles from './page.module.css';
import { getRecord, getNextGame, getLastPlayedGame } from '@/lib/teamSchedule';
import { sortArticlesByDate, isRecentArticle } from '@/lib/articles';
import { SCHEDULE_2026 } from '@/lib/volleyballSchedule';
import { GALLERIES_2026, getLatestGallery } from '@/lib/volleyballGalleries';
import DashboardHeader from '@/components/team-dashboard/DashboardHeader';
import NextGameHero from '@/components/team-dashboard/NextGameHero';
import StatCards from '@/components/team-dashboard/StatCards';
import MediaCenterGrid from '@/components/team-dashboard/MediaCenterGrid';
import LatestFromPanthers from '@/components/team-dashboard/LatestFromPanthers';
import CompactSchedule from '@/components/team-dashboard/CompactSchedule';
import StatsSection from '@/components/team-dashboard/StatsSection';
import { TEAM_LEADERS_2026, WEEKLY_BOX_SCORES_2026 } from '@/lib/volleyballStats';
import { jumpToPlayerAnchor } from '@/lib/players';

const GALLERY_URL = 'https://galleries.zarconephotography.com';

// Derived from lib/volleyballGalleries.js — don't hand-edit galleries here.
// Add new galleries to GALLERIES_2026 in that file; this page just reads it.
// GALLERIES_BY_DATE (newest first) drives the Season Gallery pills.
const LATEST_GALLERY = getLatestGallery(GALLERIES_2026);
const GALLERIES_BY_DATE = [...GALLERIES_2026].sort((a, b) => new Date(b.date) - new Date(a.date));
const shortGalleryDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

// Individual Media Day player portraits — same convention as football's
// PORTRAIT_NUMBERS (see app/brhs-panther-football/page.jsx + SITE-CHEATSHEET.md).
// #5 (Camille Hilton) added 2026-08-31 — a practice/warm-up photo Tom
// provided directly, not from a formal team Media Day shoot (none scheduled
// yet), used to seed the new Featured Player spotlight below. Also makes
// her roster row clickable per the same convention. Add more jersey numbers
// here the same session real Media Day files land in
// public/photos/volleyball-media-day-portraits/{number}.jpg.
const PORTRAIT_NUMBERS = new Set([5]);

// Refreshed 2026-09-15 — swapped the 2025 Sr Night v Del Val set (graduated
// roster, away gym, no BR signage) for the real 2026-09-08 vs. Mt. Saint
// Mary Academy match, the same shoot the hero photo comes from (see the
// dated comment on <NextGameHero> below). Current roster, shot at the BR
// home gym, ties into the county-final rematch storyline already on this
// page. 13 of these 14 are new; BRHS-Volleyball-2026-MSM-Kill.jpg is the
// same file used as the hero background, reused here — same convention the
// old set used (0213.jpg was both hero and first gallery tile). Picked from
// an 82-photo take; Tom reviewed a contact sheet in chat and approved this
// set 2026-09-15. Old 0064-0213 files left on disk, untouched, in case a
// past-seasons section is ever wanted — just no longer referenced here.
const PHOTOS = [
  { src: '/photos/BRHS-Volleyball-2026-MSM-Kill.jpg', width: 2200, height: 1760, size: 'wide' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-72.jpg', width: 2400, height: 1920, size: 'wide' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-39.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-06.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-43.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-62.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-82.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-71.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-34.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-28.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-25.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-36.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-46.jpg', width: 1100, height: 1375 },
  { src: '/photos/BRHS-Volleyball-2026-MSM-60.jpg', width: 1100, height: 1375 },
];

const CAROUSEL = [
  { src: '/photos/BRHS-Volleyball-2026-MSM-Kill.jpg', width: 2200, height: 1760, caption: 'Panther Volleyball — Every Point Earned' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-39.jpg', width: 1100, height: 1375, caption: 'This Is Panther Volleyball' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-82.jpg', width: 1100, height: 1375, caption: 'A Wall At The Net' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-71.jpg', width: 1100, height: 1375, caption: 'Serving Notice' },
  { src: '/photos/BRHS-Volleyball-2026-MSM-06.jpg', width: 1100, height: 1375, caption: 'Attack Mode' },
];

// Real coverage of the program — no invented headlines. `date` is the
// article's real publish date where confirmed; several below are documented
// estimates (TAPinto's site doesn't expose a reliable published_time meta tag
// the way the football/wrestling sources do) — flagged inline rather than
// guessed silently. Same sortArticlesByDate/isRecentArticle pattern as
// football and wrestling.
const ARTICLES = [
  // 2026-12-26 sweep: TAPinto match stories earlier sweeps had missed. Dates are TAPinto's own datePublished.
  {
    title: 'Girls Volleyball: Fair Lawn Holds off Bridgewater-Raritan, 3-2, in Epic State Tournament Opener',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-volleyball-fair-lawn-holds-off-bridgewater-raritan-3-2-in-epic-state-tournament-opener',
    date: '2026-11-05' /* added 2026-12-26 back-fill. James Olivola. Nov 3 state tournament loss; first written game story found for it. */,
  },
  {
    title: 'Girls Volleyball: Mount Saint Mary Wins First Ever Somerset County Tournament Title, 3-0, Over Bridgewater-Raritan',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-volleyball-mount-saint-mary-wins-first-ever-somerset-county-tournament-title-3-0-over-bridgewater-raritan',
    date: '2026-10-24' /* added 2026-12-26 back-fill. James Olivola. Oct 22 county final. */,
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Needs Five Sets to Eliminate Rutgers Prep in SCT Semis',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-volleyball-bridgewater-raritan-needs-five-sets-to-eliminate-rutgers-prep-in-sct-semis',
    date: '2026-10-21' /* added 2026-12-26 back-fill. Staff recap. Oct 20 county semifinal, 20-25, 25-21, 29-27, 22-25, 15-7. */,
  },
  // 2026-12-25 sweep: MaxPreps' team news page listed recaps earlier sweeps had missed; the ones below are back-filled. `date` is the byline
  // date, not the game date.
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Falls Short of Fair Lawn in the Playoffs',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/lvZD3nU8VEKUJkRkrKPj-A/volleyball-recap-bridgewater-raritan-falls-short-of-fair-lawn-in-the-playoffs.htm',
    date: '2026-11-04' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Nov 3 state tournament first round, L 2-3 at Fair Lawn; the last match of the season. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Makes It Two in a Row With a Win Over Hillsborough',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/iEPl2pXt2EiOLQE-t28b7A/volleyball-recap-bridgewater-raritan-makes-it-two-in-a-row-with-a-win-over-hillsborough.htm',
    date: '2026-10-23' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Oct 17 county tournament quarterfinal, W 3-1 over Hillsborough. */,
  },
  {
    title: 'Volleyball Recap: Roxbury Edges Past Bridgewater-Raritan',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/VSmLv-7MQkCRpEaFjMMNtA/volleyball-recap-roxbury-edges-past-bridgewater-raritan.htm',
    date: '2026-09-20' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Sep 17, L 1-2 vs Roxbury. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Pushes Rutgers Prep to the Limit',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/sNtWhMBRsk2PEJ6Dt4J2-g/volleyball-recap-bridgewater-raritan-pushes-rutgers-prep-to-the-limit.htm',
    date: '2026-09-12' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Sep 10, L 1-2 at Rutgers Prep. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Falls Short Against Ranked Old Bridge',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/BVzMOY3glkeu4tY2kua3cA/volleyball-recap-bridgewater-raritan-falls-short-against-ranked-old-bridge.htm',
    date: '2026-09-09' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Sep 5, L 0-3 vs Old Bridge. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Now 19-3 Over Last 22 Games',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/ZvXjeywdKEWRq71UtVY2aQ/volleyball-recap-bridgewater-raritan-now-19-3-over-last-22-games.htm',
    date: '2026-09-09' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Sep 5, W 3-0 vs Jefferson Township. NOT added: the Sep 8 Mount St. Mary recap (7fSuO3fNDkC9BrVRixjqtg), whose headline says BR got payback in a match BR lost 0-2. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Finds Home Court Redemption Against North Hunterdon',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/j2nKDdAhbEqW-3iHZcLwNA/volleyball-recap-bridgewater-raritan-finds-home-court-redemption-against-north-hunterdon.htm',
    date: '2026-09-04' /* added 2026-12-25 back-fill. MaxPreps auto-generated recap. Sep 3, W 2-0 vs North Hunterdon. */,
  },
  {
    title: 'B-R Athletic Hall Of Fame Inductees Named',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/b-r-athletic-hall-of-fame-inductees-named',
    date: '2026-12-22' /* added 2026-12-23 sweep (JSON-LD datePublished 2026-12-22 9:00 ET). Class of 2027 includes the 2003-2004 Girls Volleyball team; induction March 20, 2027. The article gives no sport for the individual inductees. */,
  },
  {
    title: 'Athletes in Focus: Quinn Levash',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/columns/athletes-in-focus/articles/quinn-levash',
    date: '2026-12-18' /* added 2026-12-21 sweep (JSON-LD datePublished 2026-12-18 7:00 ET). Profile of the sophomore with Coach Everett's comments; names the SCT semifinal vs Rutgers Prep as her best match. */,
  },
  {
    title: 'Athletes in Focus: Brooke Krizan',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/columns/athletes-in-focus/articles/brooke-krizan',
    date: '2026-12-16' /* added 2026-12-21 sweep (JSON-LD datePublished 2026-12-16 7:00 ET). Profile of the junior setter with Coach Everett's comments. Missed by the 12-16..12-20 sweeps. */,
  },
  {
    title: "Three Bridgewater-Raritan High School Girls' Volleyball Players Received Skyland Conference All-Delaware Division Honors",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/3627921',
    date: '2026-11-25' /* added 2026-11-28 sweep. BRRSD Athletics (published Nov 25): Camille Hilton First Team All-Delaware Division, Viktoria Borodkin Second Team, Margarita Silvar Honorable Mention. Confirms the 'Silvar' spelling Tom approved 2026-11-27. Title from the BRRSD article headline. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Rolls Past Voorhees',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/P1YDVlCqqUi3IJ-ScrklJQ/volleyball-recap-bridgewater-raritan-rolls-past-voorhees.htm',
    date: '2026-10-20' /* added 2026-10-20 sweep. MaxPreps auto-generated recap (published Oct 20 1:01am) of the Oct 19 3-0 win at Voorhees (25-8, 25-11, 25-14). */,
  },
  {
    title: 'Volleyball Recap: Make It Three in a Row for Bridgewater-Raritan',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/gPt3Wc7PdkKeXlRMJQ8yEg/volleyball-recap-make-it-three-in-a-row-for-bridgewater-raritan.htm',
    date: '2026-10-15' /* added 2026-10-18 sweep. MaxPreps auto-generated recap (published Oct 15 9:55am) of the Oct 14 3-1 win over Piscataway (25-11, 25-19, 18-25, 25-14); matches NJRB game/18008. Article's own record line (10-9) differs from the schedule page's tally; not used. */,
  },
  {
    title: "Volleyball Recap: Bridgewater-Raritan's Loss Ends Four-Game Winning Streak at Home + How To Watch",
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/rYGD4oWD5UWuNs-5OiIvyw/volleyball-recap-bridgewater-raritans-loss-ends-four-game-winning-streak-at-home--how-to-watch.htm',
    date: '2026-10-15' /* added 2026-10-18 sweep. MaxPreps auto-generated recap (published Oct 15 12:43pm) of the Oct 13 2-1 Mount St. Mary win over BR; BR 9-10 per article. Article frames it as a home match; NJRB lists it Away - open venue flag in lib/volleyballSchedule.js. */,
  },
  {
    title: "Class of 2027 Players Honored at Senior Day as Bridgewater-Raritan Posts a Girls' Volleyball Victory",
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/3193691',
    date: '2026-10-15' /* added 2026-10-16 coverage-gap audit. BRRSD Athletics (published Oct 15) says four Class of 2027 seniors were honored at Senior Day Wed Oct 14 during a team victory (opponent per MaxPreps schedule: home vs Piscataway, 4:00 PM). Title paraphrased from the BRRSD feed listing. Score/set scores NOT confirmed - MaxPreps/NJRB had not posted the match as of the 2026-10-16 sweep, so SCHEDULE_2026 result left null. */,
  },
  {
    title: 'From Volleyball Hero To Royalty Was Experienced By Margarita Silvar At Bridgewater-Raritan High School',
    source: 'BRRSD Athletics',
    url: 'https://www.brrsd.org/o/brrhs/article/3170822',
    date: '2026-10-05' /* added 2026-10-06 coverage-gap audit. BRRSD recap of the Oct 2 2-0 win over Hopewell Valley Central (25-21, 25-21; match shortened to best-of-three for Homecoming Court); senior captain Margarita Silvar 6 kills, 1 block, 7 digs; BR 7-8. Matches SCHEDULE/stat pages. BRRSD spells the surname Silvar. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Escapes With A Win',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/EMcjrGIUM0y2FF4aQL48bQ/volleyball-recap-bridgewater-raritan-escapes-with-a-win.htm',
    date: '2026-10-09' /* added 2026-10-11 sweep. MaxPreps auto-generated recap (infoSentience). Oct 9, 2-1 win at Montgomery, BR 9-9. */,
  },
  {
    title: "Volleyball Recap: Bridgewater-Raritan's Three-Game Winning Streak Comes To An End",
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/yk1QpFXAJUCOUGQyM3F2sg/volleyball-recap-bridgewater-raritans-three-game-winning-streak-comes-to-an-end.htm',
    date: '2026-10-08' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-11 sweep. MaxPreps auto-generated recap (infoSentience), published Oct 8 (MaxPreps listing). Oct 6, 0-2 loss at Hunterdon Central. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Finds Home Court Redemption Against Colonia',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/SvCfetFwPkumzHYFicRoVA/volleyball-recap-bridgewater-raritan-finds-home-court-redemption-against-colonia.htm',
    date: '2026-10-08' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-11 sweep. MaxPreps auto-generated recap (infoSentience), published Oct 8 (MaxPreps listing). Oct 7, 2-0 win over Colonia. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Rolls To Its Third Straight Win',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/Xu7Zgr1peEyj390_D4n4_g/volleyball-recap-bridgewater-raritan-rolls-to-its-third-straight-win.htm',
    date: '2026-10-03' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Oct 2, 2-0 over Hopewell Valley Central, BR 7-8. */,
  },
  {
    title: 'Volleyball Recap: Sparta Falls To Bridgewater-Raritan',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/CyxSN89PJ0-Aloq4eYXK1A/volleyball-recap-sparta-falls-to-bridgewater-raritan.htm',
    date: '2026-10-03' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Oct 1, 2-0 over Sparta. (A second MaxPreps recap of the same match: Bridgewater-Raritan Now 3-2 Since Losing 4 Straight, https://www.maxpreps.com/news/bDw9S7c0GUWwk00eLBEG9g/.) */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Gets Past Governor Livingston',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/QIMd9bkW-kmKJLIxdnNJsg/volleyball-recap-bridgewater-raritan-gets-past-governor-livingston.htm',
    date: '2026-10-02' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Sep 30, 3-1 over Governor Livingston, BR 5-8. */,
  },
  {
    title: 'Volleyball Recap: Rutgers Prep Edges Past Bridgewater-Raritan',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/HEqNrE1lq0qJIvwqZiTNJA/volleyball-recap-rutgers-prep-edges-past-bridgewater-raritan.htm',
    date: '2026-10-02' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Sep 29, 1-2 loss to Rutgers Prep. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Falls To North Hunterdon',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/YsoQvMMy7EWmF5D-ZVO-Vw/volleyball-recap-bridgewater-raritan-falls-to-north-hunterdon.htm',
    date: '2026-09-24' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Sep 22, 0-2 loss to North Hunterdon. */,
  },
  {
    title: 'Volleyball Recap: Bridgewater-Raritan Picks Up Their First Blemish In League Play',
    source: 'MaxPreps',
    url: 'https://www.maxpreps.com/news/sjj2lHEdLkC9H_SFoiokng/volleyball-recap-bridgewater-raritan-picks-up-their-first-blemish-in-league-play.htm',
    date: '2026-09-18' /* date corrected 2026-12-25 from the match date to the byline date. added 2026-10-06 coverage-gap audit (Tom: hubs must show every article). MaxPreps auto-generated recap (infoSentience, based on MaxPreps data). Sep 15, 0-2 loss to Hunterdon Central. */,
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Showcases Strong Potential, 2-0, Against North Hunterdon',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/girls-volleyball-bridgewater-raritan-showcases-strong-potential-2-0-against-north-hunterdon',
    date: '2026-09-04' /* RELINKED 2026-12-26: BRRSD took its copy down (article 3115928 is a 404 on www and cr); same match, James Olivola, live on TAPinto. */ /* added 2026-09-08 sweep — BRRSD's own recap of the already-reflected Sept 3, 2026 North Hunterdon win (2-0, 25-19/25-16 — matches SCHEDULE_2026 exactly). Independently corroborates Camille Hilton's "490 digs last season as a sophomore" figure, which the 2026-09-06 sweep's spot-check found real but couldn't fully verify (JS-rendered TAPinto body text wasn't retrievable that session) — now confirmed via this separate BRRSD source. Also names assistant coaches Maria Cruz and Kristin Bonczek (not currently on the page's coaching staff listing) and gives Josh Everett's full coaching lineage (2005 BRHS boys' state title as a player, 2015 as a boys' assistant under Corey Romanak) — additive detail, not added elsewhere on the page this run since it reads as content expansion rather than a correction. */
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Wins Somerset County Tournament, 3-0, Over Mount Saint Mary',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/girls-volleyball-bridgewater-raritan-wins-somerset-county-tournament-3-0-over-mount-saint-mary',
    date: '2025-10-23' /* corrected 2026-08-23 via routine source sweep — MaxPreps' own match log confirms the Somerset County Tournament final (3-0 over Mount St. Mary) was played Oct 23, 2025, the only 3-0 result among three Mount St. Mary matches that fall (also lost 0-2 Sep 16, won 2-1 Oct 9). Previously an estimate of 2025-10-15 based on TAPinto's "about two weeks" phrasing, which was in the right neighborhood but not exact. */
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Defeats Montgomery, 3-0 (25-17, 25-17, 25-18) — NJSIAA Central Jersey, Group 4 First Round',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/girls-volleyball-bridgewater-raritan-defeats-montgomery-3-0',
    date: '2025-11-03' /* corrected 2026-08-23 via routine source sweep — MaxPreps' own match log confirms this NJSIAA Central Jersey Group 4 first-round win over Montgomery (3-0) was played Nov 3, 2025. Previously an estimate of 2025-10-30. Note: BR's Group 4 run continued one more round after this win — a 2-3 loss at Hillsborough on Nov 5, 2025 (per MaxPreps; not previously reflected on this page) — now added to RESULTS_2025 below. */
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Surges Past Hillsborough, 2-0 (25-23, 25-18)',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/girls-volleyball-bridgewater-raritan-surges-past-hillsborough-2-0-25-23-25-18',
    date: '2025-09-10' /* CONFIRMED — added 2026-08-22. Matches BRRSD's own recap of the same Sept 9, 2025 home-opener sweep (brrsd.org/o/brrhs/article/2409792, published Sept 10, 2025), which independently corroborates the date and box score: Ella Sorenson 21 assists, Jahniah Bishop 7 kills/3 blocks, Grace Fitzpatrick 9 kills, Katelyn Phan 6 kills/2 aces, Ava Marvuglio 9 digs. Season context: 5 new varsity starters after a 10-4 finish in 2024, including a 2024 state-sectional playoff win over this same Hillsborough team. NOTE, 2026-08-28: "10-4" is this TAPinto article's own phrasing and is left as-is (a direct quote/paraphrase of the source), but per MaxPreps' own 2024-25 team page the actual full-season record was 11-12 — "10-4" looks like a late-season stretch, not the whole season. STAT_BAR below was corrected off MaxPreps' number; this citation comment is not a live stat, just documenting what the article said. */
  },
  {
    title: 'Girls Volleyball: Bridgewater-Raritan Beats Watchung Hills, 2-0 (25-19, 25-14)',
    source: 'TAPinto',
    url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/girls-volleyball-bridgewater-raritan-beats-watchung-hills-2-0',
    date: '2025-09-19' /* CONFIRMED 2026-12-04 sweep (was ESTIMATE 2025-09-24, added 2026-08-22). TAPinto's own JSON-LD datePublished = 2025-09-19T07:00-04:00 (byline 'September 19, 2025 at 7:00 AM'). Match itself was Thu Sep 18, 2025, home vs Watchung Hills, W 2-0, per MaxPreps 25-26 schedule; BR was 6-3 after it, matching the article's stated record. */
  },
];

const FAQ = [
  {
    q: 'Where do I order photos?',
    a: <>Match galleries are delivered through <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer">Pic-Time</a>, our client gallery platform — the same system used for BRHS Panther Football and Wrestling.</>,
  },
  {
    q: 'How quickly are galleries posted?',
    a: 'Match galleries are edited and delivered within days of each match, while the moment is still fresh.',
  },
  {
    q: 'Can I download images?',
    a: 'Yes. Every family gets high-resolution digital downloads through their private gallery, in addition to print ordering.',
  },
  {
    q: 'Can I order prints?',
    a: 'Yes — prints and photo products are available to order directly from the gallery, no separate request needed.',
  },
  {
    q: 'Can I hire Zarcone Photography privately?',
    a: <>Yes. Outside of the season partnership, Zarcone Photography is available for individual senior sessions, family photos, and private bookings — <Link href="/about#contact">reach out here</Link>.</>,
  },
  {
    q: 'Do you photograph all home matches?',
    a: 'Home matches are covered as part of the season partnership, along with Senior Night and postseason play if the Panthers advance.',
  },
  {
    q: 'Can I request a specific athlete?',
    a: "Every effort is made to capture the full roster across a match. If you're looking for a specific athlete or moment, reach out after a gallery is posted and we'll help you find it.",
  },
  {
    q: 'How do senior banners work?',
    a: 'Every graduating senior receives a custom commemorative poster design as part of the partnership — coordinated directly with the program ahead of Senior Night.',
  },
];

const WHY_US = [
  { num: '01', title: '30+ Years Experience', body: '30+ years of photography experience, applied to NJ high school and collegiate sports.' },
  { num: '02', title: 'Pro Nikon Z-System', body: 'Nikon Z9 and Z8 bodies built to deliver in any light, at match speed.' },
  { num: '03', title: 'Fast Turnaround', body: 'Edited galleries delivered within days of the final point.' },
  { num: '04', title: 'Professional Editing', body: 'Every image color-corrected and finished before it reaches your gallery.' },
  { num: '05', title: 'Trusted Bridgewater Partner', body: 'Already the photography partner of BRHS Panther Football and Panther Wrestling.' },
  { num: '06', title: 'Prints & Downloads', body: 'High-resolution downloads and print products, ordered directly from your private gallery.' },
];

// Real program history and 2025 season facts — sourced from TAPinto and
// BRRSD Athletics (see ARTICLES above for citations). No invented stats.
// Coach Josh Everett's hire year (2023) is now confirmed — see the sourcing
// comment above COACHES — and reflected in his title there; no separate
// "Nth season" figure is computed here, same manual-tenure pattern as
// wrestling's Murphy ("Since 2021-22") rather than football's derived
// COACH_TENURE.
//
// Corrected 2026-08-25 per Tom: the 3rd row previously read num: '2-0' /
// label: '2025 States, Round 1' / sub: 'Def. Montgomery, 3-0 — NJSIAA
// Central Jersey, Group 4' — the '2-0' was already inconsistent with its own
// sub-copy (the actual score was 3-0), and more importantly the team's 2025
// state-tournament run didn't stop at Round 1: BR won Round 1 over
// Montgomery (3-0, Nov 3, 2025) then lost Round 2 at Hillsborough (2-3, Nov
// 5, 2025) — see RESULTS_2025 below, added 2026-08-23. Reframed to state the
// actual arc honestly while still reading as forward progress ("advanced to
// Round 2" beats either an inflated clean sweep or dwelling on the loss).
const STAT_BAR = [
  { num: "'25", label: 'Somerset County Champions', sub: 'Defeated Mount St. Mary Academy, 3-0 — per TAPinto' },
  // Corrected 2026-08-28 sweep — verification spot-check found this row read
  // '10-4', which doesn't match MaxPreps' own 2024-25 team page (the
  // authoritative record source): Overall 11-12, League 2-5 (5th), confirmed
  // by tallying all 23 matches in that season's own match log (11 W / 12 L).
  // '10-4' appears to have conflated a late-season hot stretch with the full
  // season record — the state-sectional-playoff-win-over-Hillsborough claim
  // in the sub-copy is still accurate (2-1 second-round win, per the same
  // match log) and is unchanged.
  // SOURCE DISAGREEMENT flagged 2026-12-14 sweep (spot-check): NJRB's 2024-25 BR girls volleyball page
  // (njrecordbook.com/girls-volleyball/2024-2025/bridgewater-raritan) shows RECORD 15-13 (28 played, 3-7
  // division) vs MaxPreps' 11-12 (23 matches) used here. NJRB also lists the Hillsborough playoff win as the
  // NJSIAA 'Quarterfinal Round' (W). Not changed - Tom's call (Todoist). Sub-copy claim still holds on both.
  { num: '11-12', label: '2024 Season Record', sub: 'Included a state sectional playoff win over Hillsborough' },
  // Corrected 2026-12-07 sweep (verification spot-check): sub previously said
  // 'at Montgomery' / 'at Hillsborough', but both 2025 playoff matches were BR
  // HOME matches — MaxPreps 25-26 schedule lists '11/3 vs Montgomery**' and
  // '11/5 vs Hillsborough**', and NJRB 2025-26 lists both as 'Home' (Central,
  // Group IV First Round / Quarterfinal Round). Also matches RESULTS_2025 below
  // ('vs Montgomery', 'vs Hillsborough'). Venue wording only; result unchanged.
  { num: 'Rd. 2', label: '2025 NJSIAA States', sub: 'Won Round 1 vs Montgomery, fell in Round 2 vs Hillsborough — Central Jersey, Group 4' },
  { num: 'Skyland', label: 'Conference', sub: 'Big Central for football, Skyland for every other BRHS program' },
];

// Skyland Conference opponents — derived from the `league: true` flags in
// SCHEDULE_2026 (Hillsborough, North Hunterdon, Hunterdon Central), same
// approach as football's OTHER_STANDINGS_2026. No official division-name
// source was found for volleyball specifically during this sweep (the
// Big Central "American Silver" naming convention is football-only) — this
// table is labeled generically as "Skyland Conference" rather than guessing
// a subdivision name.
//
// Updated 2026-09-16 sweep — replaced the preseason 0-0 placeholders with
// real records, per each team's own MaxPreps standings page (all three
// "Standings last updated on Sep 16, 2026 @ 7:25am"). Also confirmed via
// Hillsborough's own standings page that the actual "Skyland - Delaware
// East" league table has (at least) 5 members — Bridgewater-Raritan,
// Hunterdon Central, North Hunterdon, Hillsborough, and Watchung Hills
// Regional — not just the 3 shown here; BR's own standings page only
// rendered a 3-team window around its own rank (didn't show Hillsborough/
// Watchung Hills), which is what led the original 2026-08-25 build to
// undercount the division. Watchung Hills isn't on BR's 2026 schedule this
// season, so it's left out of this table same as before — only opponents
// BR actually plays are listed.
// Updated 2026-09-25 sweep: refreshed via the Skyland - Delaware East
// league standings page (fetched fresh, "Standings last updated on Sep 25,
// 2026 @ 9:59am GMT") plus Hunterdon Central's own MaxPreps standings page.
// North Hunterdon's jump reflects its Sep 22 home win over BR (see
// lib/volleyballSchedule.js); Hillsborough picked up one more non-league
// loss; Hunterdon Central won 3 more non-league games (league record
// unchanged at 4-0, having already been undefeated in league).
const OTHER_STANDINGS_2026 = [
  // Refreshed 2026-10-08 audit: Skyland - Delaware East standings on BR's MaxPreps page ("last updated Oct 8, 2026 @ 7:04pm GMT") + Hunterdon Central's own MaxPreps schedule page (10-5, league 5-1, 1st).
  { team: 'Hillsborough', wins: 6, losses: 9, confWins: 1, confLosses: 5 },
  { team: 'North Hunterdon', wins: 9, losses: 7, confWins: 3, confLosses: 3 },
  { team: 'Hunterdon Central', wins: 10, losses: 5, confWins: 5, confLosses: 1 },
];

const BRHS_PLAYED = SCHEDULE_2026.filter((g) => g.result);
const BRHS_CONF_PLAYED = SCHEDULE_2026.filter((g) => g.league && g.result);
const BRHS_STANDINGS_ROW = {
  team: 'Bridgewater-Raritan',
  current: true,
  wins: BRHS_PLAYED.filter((g) => g.result.win).length,
  losses: BRHS_PLAYED.length - BRHS_PLAYED.filter((g) => g.result.win).length,
  confWins: BRHS_CONF_PLAYED.filter((g) => g.result.win).length,
  confLosses: BRHS_CONF_PLAYED.length - BRHS_CONF_PLAYED.filter((g) => g.result.win).length,
};

const DIVISION_STANDINGS_2026 = [BRHS_STANDINGS_ROW, ...OTHER_STANDINGS_2026]
  .slice()
  .sort((a, b) => {
    const confDiff = (b.confWins - b.confLosses) - (a.confWins - a.confLosses);
    if (confDiff !== 0) return confDiff;
    const overallDiff = (b.wins - b.losses) - (a.wins - a.losses);
    if (overallDiff !== 0) return overallDiff;
    return a.team.localeCompare(b.team);
  });

const REMAINING_MATCHES = SCHEDULE_2026.filter((g) => !g.result && !g.scrimmage).length;

const DIVISION_GAMES_PLAYED = DIVISION_STANDINGS_2026.some((t) => t.confWins + t.confLosses > 0);

// Dashboard rebuild (2026-08-25) — replicates football's dashboard pattern
// exactly (see app/brhs-panther-football/page.jsx for the reference
// implementation; components live in components/team-dashboard/, shared
// across team pages after that folder was generalized the same day).
// Raw next/last-game objects for NextGameHero (needs structured fields, not
// a joined string) plus the plain summary values StatCards displays.
const DASHBOARD_NEXT_GAME = getNextGame(SCHEDULE_2026);
const DASHBOARD_LAST_PLAYED = getLastPlayedGame(SCHEDULE_2026);
const DASHBOARD_RECORD = getRecord(SCHEDULE_2026);
const DASHBOARD_LATEST_RESULT_LABEL = DASHBOARD_LAST_PLAYED
  ? `${DASHBOARD_LAST_PLAYED.opponent}: ${DASHBOARD_LAST_PLAYED.result.win ? 'W' : 'L'} ${DASHBOARD_LAST_PLAYED.result.score}`
  : null;
// Season card reuses STAT_BAR[0] (2025 county-championship status) rather
// than hand-typing a second copy of the same fact — same don't-duplicate
// rule as football.
const DASHBOARD_SEASON_SUB = `${STAT_BAR[0].num} ${STAT_BAR[0].label}`;

// Latest From The Panthers editorial cards — top 3 ARTICLES by date, paired
// with real ZP photos from CAROUSEL purely for visual presentation (these
// press links have no photos of their own).
const DASHBOARD_EDITORIAL_ITEMS = sortArticlesByDate(ARTICLES)
  .slice(0, 3)
  .map((a, i) => ({ ...a, img: CAROUSEL[i % CAROUSEL.length].src }));

// Powers the "New" badge on the Media Center's News tile — same
// isRecentArticle threshold the full News section below already uses.
const DASHBOARD_NEWS_HAS_NEW = DASHBOARD_EDITORIAL_ITEMS.length > 0 && isRecentArticle(DASHBOARD_EDITORIAL_ITEMS[0].date);

// Media Center tiles — same pattern as football, adapted to volleyball's
// actual content. No "Media Day" tile — unlike football, which had a real
// scheduled shoot to hide behind a flag, volleyball has no Media Day date
// at all yet (PORTRAIT_NUMBERS above is still empty). Add a Media Day tile
// once a shoot is actually scheduled, same as football's convention.
// Nav tile photos refreshed 2026-09-15 alongside PHOTOS/CAROUSEL above —
// reuses four of those same processed files (no new crops needed) so the
// grid doesn't reference the retired 2025 Sr Night set anymore.
const MEDIA_TILES_VOLLEYBALL = [
  { label: 'Game Galleries', sub: 'View Photos', href: '#gallery-alert', img: '/photos/BRHS-Volleyball-2026-MSM-06.jpg' },
  { label: 'Meet the Team', sub: 'Roster & Coaches', href: '#roster', img: '/photos/BRHS-Volleyball-2026-MSM-43.jpg' },
  { label: 'Schedule', sub: 'Full Season', href: '#schedule', img: '/photos/BRHS-Volleyball-2026-MSM-34.jpg' },
  { label: 'Stats', sub: 'Leaders & Box Scores', href: '#player-stats', img: '/photos/BRHS-Volleyball-2026-MSM-82.jpg' },
  { label: 'News', sub: 'Latest Coverage', href: '#news', img: '/photos/BRHS-Volleyball-2026-MSM-71.jpg' },
];

// "Players to Watch" — 2026 season outlook. Background/stats provided by
// Tom (2026-08-25), not sourced to a published article, so no external
// citation is attached to these cards (unlike football's FEATURED_PLAYER,
// which cites a real preseason preview) — presented as season stats rather
// than press coverage. BR graduated 10 seniors from the 2025 county-
// championship team, including its two primary kill producers (30 combined
// in the county semifinal alone) — so 2026 is about who takes over those
// touches, not just who returns. Stats below are each player's 2025
// varsity season.
// 2026-12-27 sweep (spot-check): the 2026 numbers here, in FEATURED_PLAYER and in the caption below the cards were frozen at 17 matches.
// Now final (27 matches) per NJRB's team page: Hilton 574 D / 91 A / 50 aces, Silvar 243 K / 41 aces, Krizan 555 A / 198 D,
// Borodkin 183 K / 90 B. They match TEAM_LEADERS_2026.
const PLAYMAKERS_2026 = [
  {
    name: 'Camille Hilton',
    detail: 'Jr. · Libero/DS',
    bio: 'The most proven returning player on the roster. As a sophomore, Hilton was First Team All-Skyland Delaware — 490 digs, 58 aces, 63 assists, and a 5.83 digs/set average. She’s been exactly that anchor in 2026: a team-high 574 digs across 27 matches, plus 91 assists and a team-high 50 aces. She closed her junior season the same way, named First Team All-Delaware Division by the Skyland Conference in 2026 (BRRSD, Nov 25).',
  },
  {
    name: 'Margarita Silvar',
    detail: 'Sr.',
    bio: 'Already a contributor as a junior — four kills, a block, and eight digs in an early win over Hillsborough, six kills against Phillipsburg, at least 81 digs on the season — and described by Coach Josh Everett as the team’s "most underrated player." As a senior captain in 2026 she’s become the primary attacker: a team-high 243 kills across 27 matches, plus 41 aces.',
  },
  {
    name: 'Brooke Krizan',
    detail: 'Jr. · Setter',
    bio: 'Krizan already showed she can run the varsity offense: 46 assists, 15 digs, and 3 aces in a 3-1 win over Bloomfield last October — among New Jersey’s notable single-match assist totals — on the way to 97 varsity assists as a sophomore behind senior starter Ella Sorenson. With BR’s starting setter graduated, she took over the offense full-time in 2026: 555 assists and 198 digs across 27 matches.',
  },
];

// Featured Player spotlight — mirrors football's FEATURED_PLAYER pattern
// (see app/brhs-panther-football/page.jsx). Seeded 2026-08-31 per Tom with
// Camille Hilton; reuses her sourced bio from PLAYMAKERS_2026 above rather
// than duplicating new copy. NOTE: Tom named her as #6 — the official BRHS
// Athletics roster (nj.com High School Sports roster sheet, fetched
// 2026-08-31) has Hilton at #5 and #6 as Clare Amalfitano. Used the sourced
// number here rather than the conflicting one; flag to Tom to confirm.
// Badge photo is a practice/warm-up shot Tom provided directly (not a
// formal Media Day headshot), saved at
// public/photos/volleyball-media-day-portraits/5.jpg — see PORTRAIT_NUMBERS
// above. Full-body source frame, so objectPosition is biased toward the
// top of the crop to keep her face in the square badge.
const FEATURED_PLAYER = {
  number: 5,
  name: 'Camille Hilton',
  detail: 'Junior · Libero',
  bio: 'The most proven returning player on the roster. As a sophomore, Hilton was First Team All-Skyland Delaware — 490 digs, 58 aces, 63 assists, and a 5.83 digs/set average. In 2026 she’s anchored BR’s serve-receive again: a team-high 574 digs across 27 matches (37 in the Sep 30 win over Governor Livingston), plus 91 assists and a team-high 50 aces. She closed her junior season the same way, named First Team All-Delaware Division by the Skyland Conference in 2026 (BRRSD, Nov 25).',
};

// Coaching staff — per Bridgewater-Raritan Athletics' own staff contact
// directory (brrsd.org/o/brrhs/page/contacts), the most authoritative source
// available. Note: Josh Everett coaches Girls Volleyball as head coach AND
// Boys Volleyball as JV coach — not a typo, confirmed on the same page.
// Bio expanded 2026-08-25 per Tom — background sourced to a BRRSD press
// release republished by Patch Labs/Raritan Neighbors (raritanneighbors.town.news,
// article:published_time 2023-08-20T21:22:39Z, covering Everett's hire as head
// coach that August). "Since 2023" in the title is confirmed by that same
// article. IMPORTANT — that article also states predecessor Corey Romanak
// (25 years as girls head coach, Hall of Fame) won 3 Group 4 state
// championships and 1 Tournament of Champions title coaching the GIRLS team,
// which appears to conflict with this bio's own claim that 2025's Round 1 win
// over Montgomery was the program's "first NJSIAA Central Jersey Group 4
// tournament win in recent memory" — flagged for Tom, not resolved here;
// left as-is pending his call on how to reconcile the two.
// RESOLVED 2026-10-08 ("fix everything on that page"): bio and section copy
// now say "a first-round ... win over Montgomery" — no "first in program"
// claim anywhere on the page.
const COACHES = [
  {
    name: 'Josh Everett',
    title: 'Head Coach, Girls Volleyball · Since 2023',
    bio: "A Bridgewater-Raritan alum who played on the Panthers' 2005 state championship boys' volleyball team, Everett spent 10 years as an assistant coach for both the girls' and boys' programs before being named girls' head coach in 2023, succeeding Hall of Fame coach Corey Romanak. He's coming off a 2025 season that included a Somerset County Tournament championship and a first-round NJSIAA Central Jersey Group 4 tournament win over Montgomery. He also serves as JV coach for BRHS Boys Volleyball. \"We want to see our players grow off the court as much as on the court,\" Everett has said. \"They are student-athletes, not athlete-students.\"",
  },
];

const STAFF = [
  { name: 'Maria Cruz', title: 'JV Coach, Girls Volleyball', note: 'Per BRHS Athletics’ official staff directory.' },
  { name: 'Kristin Bonczek', title: 'Freshman Coach, Girls Volleyball', note: 'Per BRHS Athletics’ official staff directory.' },
];

// 2025 season — only the sourced, confirmed results (see ARTICLES above for
// citations). Full match-by-match log not compiled; shown honestly rather
// than guessed, same convention as football's RESULTS_2025.
const RESULTS_2025 = [
  { date: 'Sep 9, 2025', opponent: 'vs Hillsborough', round: 'Regular Season — Home Opener', result: 'W 2-0 (25-23, 25-18)', win: true },
  // 2026-12-06 sweep: date was 'Sep ~24, 2025' (estimate left behind when the matching ARTICLES date was
  // confirmed 2026-12-04). MaxPreps 25-26 schedule: Thu Sep 18, 2025, home, W 2-0; TAPinto recap published Sep 19.
  { date: 'Sep 18, 2025', opponent: 'vs Watchung Hills', round: 'Regular Season', result: 'W 2-0 (25-19, 25-14)', win: true },
  { date: 'Oct 23, 2025', opponent: 'vs Mount St. Mary Academy', round: 'Somerset County Tournament — Final', result: 'W 3-0', win: true },
  { date: 'Nov 3, 2025', opponent: 'vs Montgomery', round: 'NJSIAA Central Jersey, Group 4 — First Round', result: 'W 3-0 (25-17, 25-17, 25-18)', win: true },
  { date: 'Nov 5, 2025', opponent: 'vs Hillsborough', round: 'NJSIAA Central Jersey, Group 4 — Second Round', result: 'L 2-3', win: false },
];

// 2026-27 preseason varsity roster, per BRHS Athletics' official roster
// sheet published on nj.com High School Sports (Tom-provided PDF, fetched
// 2026-08-31) — supersedes the earlier MaxPreps-sourced list, which had
// wrong names/numbers and a jersey-number conflict at #7. Position
// abbreviations, as given on the sheet: OH = Outside Hitter, O = Opposite,
// S = Setter, L = Libero, DS = Defensive Specialist, MB = Middle Blocker.
// A player with two positions listed keeps both in the table; the first is
// used for grouping below.
const ROSTER_RAW_2026 = [
  { number: 2, first: 'Reese', last: 'Albano', grade: 'Senior', position: 'OH, O' },
  { number: 3, first: 'Bellina', last: 'Locrotondo', grade: 'Senior', position: 'O, DS' },
  { number: 5, first: 'Camille', last: 'Hilton', grade: 'Junior', position: 'L' },
  { number: 6, first: 'Clare', last: 'Amalfitano', grade: 'Sophomore', position: 'L, DS' },
  { number: 7, first: 'Margarita', last: 'Silvar', grade: 'Senior', position: 'OH' },
  { number: 8, first: 'Riley', last: 'Romanak', grade: 'Sophomore', position: 'OH, O' },
  { number: 11, first: 'Eleana', last: 'Dai', grade: 'Junior', position: 'MB' },
  { number: 12, first: 'Sara', last: 'Abbaszadeh', grade: 'Junior', position: 'DS' },
  { number: 14, first: 'Brooke', last: 'Krizan', grade: 'Junior', position: 'S' },
  { number: 16, first: 'Autumn', last: 'Sachs', grade: 'Junior', position: 'O' },
  { number: 19, first: 'Viktoria', last: 'Borodkin', grade: 'Senior', position: 'MB, O' },
  { number: 20, first: 'Quinn', last: 'Levash', grade: 'Sophomore', position: 'MB' },
  { number: 21, first: 'Klaudia', last: 'Swider', grade: 'Sophomore', position: 'O, S' },
  { number: 25, first: 'Jackie', last: 'Oram', grade: 'Sophomore', position: 'L, OH' },
  { number: 28, first: 'Arielle', last: 'Wang', grade: 'Freshman', position: 'OH, O' },
];

// Groups by primary (first-listed) position — mirrors football's OFF_POS_GROUP
// pattern, adapted for volleyball position abbreviations.
const POS_GROUP = {
  OH: 'Outside Hitters',
  S: 'Setters',
  L: 'Liberos',
  DS: 'Defensive Specialists',
  MB: 'Middle Blockers',
  O: 'Opposites',
};
const ROSTER_GROUP_ORDER = ['Outside Hitters', 'Setters', 'Liberos', 'Defensive Specialists', 'Middle Blockers', 'Opposites'];
const CLASS_ORDER = ['Senior', 'Junior', 'Sophomore', 'Freshman'];

function compareRosterRows(a, b, key, dir) {
  const mul = dir === 'desc' ? -1 : 1;
  let av, bv;
  if (key === 'number') {
    av = a[key] ?? 0;
    bv = b[key] ?? 0;
  } else if (key === 'last') {
    av = `${a.last} ${a.first}`.toLowerCase();
    bv = `${b.last} ${b.first}`.toLowerCase();
  } else {
    av = (a[key] || '').toString().toLowerCase();
    bv = (b[key] || '').toString().toLowerCase();
  }
  if (av < bv) return -1 * mul;
  if (av > bv) return 1 * mul;
  return 0;
}

const ROSTER_2026 = ROSTER_RAW_2026
  .map((p) => ({
    ...p,
    group: POS_GROUP[p.position.split(',')[0].trim()] || 'Outside Hitters',
    slug: `${p.first}-${p.last}`.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
  }))
  .sort((a, b) => a.number - b.number);

const SERVICES = [
  { title: 'Match Day Coverage', body: 'Full home-match photography — kills, digs, blocks, celebrations, and the bench.' },
  { title: 'Media Day Portraits', body: 'Individual and team portraits, graphics-ready and recruiting-ready — once scheduled.' },
  { title: 'Senior Night & Banners', body: 'Dedicated coverage and a custom poster design for every senior.' },
  { title: 'Social & Schedule Graphics', body: "Branded graphics built for the program's social channels." },
  { title: 'Recruiting Content', body: 'Imagery built to represent athletes well to college programs.' },
  { title: 'Private Sessions', body: 'Individual senior portraits, family sessions, and headshots by request.' },
];

export default function BRHSPantherVolleyballPage() {
  const [lbIndex, setLbIndex] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', athleteName: '', sport: 'Volleyball', interestedIn: 'Prints', message: '' });
  const [status, setStatus] = useState('idle');
  const [rosterPositionFilter, setRosterPositionFilter] = useState('All');
  const [rosterClassFilter, setRosterClassFilter] = useState('All');
  const [rosterSortKey, setRosterSortKey] = useState('number');
  const [rosterSortDir, setRosterSortDir] = useState('asc');
  const [portraitLightbox, setPortraitLightbox] = useState(null);
  const handleRosterSort = (key) => {
    if (rosterSortKey === key) {
      setRosterSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setRosterSortKey(key);
      setRosterSortDir('asc');
    }
  };
  const rosterSortArrow = (key) => (rosterSortKey === key ? (rosterSortDir === 'asc' ? ' ▲' : ' ▼') : '');

  // Stats-leader-card → Roster-row linking (2026-09-08), same pattern as
  // football's handlePlayerLinkClick — see that page for the full
  // rationale. Volleyball's Roster section has no "Show All"/pagination
  // toggle (only 14 players, always fully rendered), so the only thing
  // that can hide a real player's row from the DOM is the position/class
  // filter — reset both to 'All' before jumping if needed.
  function handlePlayerLinkClick(rosterEntry, anchorId, event) {
    if (event) event.preventDefault();
    if (!rosterEntry) return;
    const alreadyInDom = typeof document !== 'undefined' && document.getElementById(anchorId);
    if (!alreadyInDom) {
      setRosterPositionFilter('All');
      setRosterClassFilter('All');
    }
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        jumpToPlayerAnchor(anchorId);
      });
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fname: form.name,
          email: form.email,
          phone: form.phone,
          athleteName: form.athleteName,
          sport: form.sport,
          type: form.interestedIn,
          message: form.message,
          source: 'BRHS Panther Volleyball landing page',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', athleteName: '', sport: 'Volleyball', interestedIn: 'Prints', message: '' });
    } catch {
      setStatus('error');
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Bridgewater-Raritan Panther Girls Volleyball — Media Partnership',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Zarcone Photography',
      url: 'https://www.zarconephotography.com',
      telephone: '(908) 777-0631',
      address: { '@type': 'PostalAddress', addressLocality: 'Bridgewater', addressRegion: 'NJ', addressCountry: 'US' },
    },
    areaServed: { '@type': 'City', name: 'Bridgewater, NJ' },
    description: "Photography partner of Bridgewater-Raritan Panther Girls Volleyball — match day coverage, Media Day portraits, Senior Night, and photo ordering.",
  };

  return (
    <div className={styles.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <GalleryAlertToast
        team="Volleyball"
        source="BRHS Panther Volleyball — Gallery Alert Toast"
        dismissKey="gr-alert-dismissed-volleyball"
        colors={{
          accent: 'var(--br-red)',
          accentDark: 'var(--br-red-dark)',
          text: 'var(--br-silver)',
          textSoft: 'var(--br-silver-dim)',
          bg: '#141414',
          border: 'rgba(200,16,46,0.45)',
          btnText: '#fff',
        }}
      />

      {/* ── Dashboard rebuild (2026-08-25) ───────────────────────────
          Replicates the football dashboard exactly, per Tom's request:
          restrained header + dynamic Next Match hero + 4 stat cards +
          Media Center grid + editorial section + compact schedule preview.
          Replaces the old marketing hero, quick-nav, and 5-tile Season
          Tracker — see app/brhs-panther-football/page.jsx for the reference
          implementation these mirror. Nothing below this block was removed
          — Schedule & Results, Standings, 2025 Results, News, Roster,
          Coaches, Players to Watch, Gallery, Official Resource, and the
          Powered-By-ZP block all still render in full further down, same
          structure as football. Program Stat Bar (full program-history
          stats) moved down to sit with that retained content — see below. ── */}
      <DashboardHeader
        teamName="Bridgewater-Raritan Panthers Girls Volleyball"
        links={[
          { href: '#gallery-alert', label: 'Galleries' },
          { href: '#roster', label: 'Team' },
          { href: '#schedule', label: 'Schedule' },
        ]}
      />

      {/* Hero photo — updated 2026-09-15. Full-extension kill over a double
          block, sourced from the real 2026-09-08 vs. Mt. Saint Mary Academy
          match (lib/volleyballGalleries.js's 'mount-st-mary' entry) — current
          roster, shot at the BR home gym, direct tie-in to the county-final
          rematch storyline already in the championBanner copy below. Replaces
          BRHS-Volleyball-0213.jpg (2025 Senior Night vs. Del Val, graduated
          roster — demoted back into the PHOTOS gallery grid, not removed).
          bgObjectPosition keeps the ball and her raised arm in frame at this
          component's ultra-wide crop — verified against the actual crop math,
          not just eyeballed; source photo is ~5:4, a dead-center crop at hero
          aspect would've cut the ball off above the visible window. Trade-off:
          the 'Bridgewater-Raritan High School' banner visible lower in the full
          frame falls outside this crop on desktop widths — ball/reach/block won
          out over legible signage, deliberately. Picked from an 82-photo take via
          a 9-shot finalist review; Tom approved this exact frame in chat
          2026-09-15. */}
      <NextGameHero
        nextGame={DASHBOARD_NEXT_GAME}
        lastPlayedGame={DASHBOARD_LAST_PLAYED}
        latestGallery={LATEST_GALLERY}
        bgPhotoSrc="/photos/BRHS-Volleyball-2026-MSM-Kill.jpg"
        bgObjectPosition="center 12%"
      />

      <StatCards
        record={DASHBOARD_RECORD}
        nextGameDate={DASHBOARD_NEXT_GAME ? DASHBOARD_NEXT_GAME.date : 'Season Complete'}
        nextGameOpponent={DASHBOARD_NEXT_GAME ? DASHBOARD_NEXT_GAME.opponent : null}
        latestResult={DASHBOARD_LATEST_RESULT_LABEL}
        seasonYear="2026"
        seasonSub={DASHBOARD_SEASON_SUB}
      />

      <MediaCenterGrid tiles={MEDIA_TILES_VOLLEYBALL} newsHasNew={DASHBOARD_NEWS_HAS_NEW} />

      <LatestFromPanthers items={DASHBOARD_EDITORIAL_ITEMS} />

      <CompactSchedule games={SCHEDULE_2026} />

      {/* ── Program Stat Bar ──────────────────────────────────────
          Relocated from above the fold (2026-08-25), same as football —
          full program-history stats that don't fit the 4-card dashboard
          summary but shouldn't be lost either. ── */}
      <section className={styles.statBar}>
        <div className={styles.statBarGrid}>
          {STAT_BAR.map((s, i) => (
            <div key={i} className={styles.statBarItem}>
              <div className={styles.statBarNum}>{s.num}</div>
              <div className={styles.statBarLabel}>{s.label}</div>
              <div className={styles.statBarSub}>{s.sub}</div>
            </div>
          ))}
        </div>
        <p className={styles.statBarNote}>Program history and 2025 results per TAPinto and BRRSD Athletics.</p>
      </section>

      {/* ── Schedule & Results ───────────────────────────────────── */}
      <section id="schedule" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2026 Season</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Schedule <em>&amp; Results</em></h2>
          </div>
          <p className={styles.sectionSub}>{BRHS_STANDINGS_ROW.wins}-{BRHS_STANDINGS_ROW.losses} overall and {BRHS_STANDINGS_ROW.confWins}-{BRHS_STANDINGS_ROW.confLosses} in the Skyland Delaware East{REMAINING_MATCHES > 0 ? `, with ${REMAINING_MATCHES} regular-season match${REMAINING_MATCHES === 1 ? '' : 'es'} left` : ''}. Defending Somerset County Tournament champions.</p>
        </div>

        <div className={styles.championBanner}>
          <div className={styles.championBannerNum}>3-0</div>
          <div>
            <div className={styles.championBannerTitle}>2025 Somerset County Tournament Champions</div>
            <div className={styles.championBannerBody}>
              Defeated Mount St. Mary Academy, 3-0, in the county final — per TAPinto. The Panthers also won their NJSIAA Central Jersey, Group 4 first-round match over Montgomery, 3-0.
            </div>
          </div>
        </div>

        <table className={styles.scheduleTable}>
          <thead>
            <tr><th>Date</th><th>Time</th><th>Opponent</th><th>Result</th></tr>
          </thead>
          <tbody>
            {SCHEDULE_2026.map((g, i) => (
              <tr key={i} className={g.league ? styles.leagueRow : ''}>
                <td data-label="Date">{g.date}</td>
                <td data-label="Time">{g.time}</td>
                <td data-label="Opponent">{g.opponent}{g.league && <span className={styles.leagueTag}>League</span>}</td>
                <td className={styles.resultCell} data-label="Result">{g.result ? `${g.result.win ? 'W' : 'L'} ${g.result.score}` : '—'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.sampleCaption}>
          Schedule per <a href="https://www.maxpreps.com/nj/bridgewater/bridgewater-raritan-panthers/volleyball/schedule/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--br-red)' }}>MaxPreps</a> and NJ Record Book, updated Oct 8, 2026. Dates and times can change, so confirm before heading to a match. Results post here after each match.
        </p>
      </section>

      {/* ── 2025 Season Results ──────────────────────────────────── */}
      <section id="results" style={{ background: 'rgba(255,255,255,0.02)', scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2025 Season</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>The Road <em>To The County Title</em></h2>
          </div>
          <p className={styles.sectionSub}>A Somerset County championship and a Central Jersey Group 4 first-round win. Shown here: the 2025 matches covered in published reports.</p>
        </div>
        <table className={styles.scheduleTable}>
          <thead>
            <tr><th>Date</th><th>Opponent</th><th>Round</th><th>Result</th></tr>
          </thead>
          <tbody>
            {RESULTS_2025.map((g, i) => (
              <tr key={i}>
                <td data-label="Date">{g.date}</td>
                <td data-label="Opponent">{g.opponent}</td>
                <td data-label="Round">{g.round}</td>
                <td className={g.win ? styles.resultWin : styles.resultLoss} data-label="Result">{g.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* ── Conference Standings ─────────────────────────────────── */}
      <section id="standings" style={{ background: 'rgba(255,255,255,0.02)', scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Skyland · Delaware East</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Conference <em>Standings</em></h2>
          </div>
          <p className={styles.sectionSub}>
            Bridgewater-Raritan plays in the Skyland Conference's Delaware East division. League opponents on the 2026 schedule: Hillsborough, North Hunterdon, and Hunterdon Central.
          </p>
        </div>
        <table className={styles.scheduleTable}>
          <thead>
            <tr><th>Team</th><th>Conference</th><th>Overall</th></tr>
          </thead>
          <tbody>
            {DIVISION_STANDINGS_2026.map((t, i) => (
              <tr key={i} className={t.current ? styles.standingsActive : ''}>
                <td data-label="Team" className={t.current ? styles.standingsTeamActive : styles.standingsTeam}>{t.team}</td>
                <td data-label="Conference" className={styles.standingsRecord}>{t.confWins}-{t.confLosses}</td>
                <td data-label="Overall" className={styles.standingsRecord}>{t.wins}-{t.losses}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.sampleCaption}>
          {DIVISION_GAMES_PLAYED
            ? 'Standings as of Oct 8, 2026; they update as league matches are reported.'
            : 'All four teams open the season 0-0 — the 2026 opener is Tue, Sep 1 at Hillsborough. Standings fill in as conference matches are played.'}
          {' '}Bridgewater-Raritan's record is drawn automatically from the schedule above; other teams' records are tracked from{' '}
          <a href="https://www.maxpreps.com/nj/bridgewater/bridgewater-raritan-panthers/volleyball/schedule/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--br-red)' }}>MaxPreps</a>.
        </p>
      </section>

      {/* ── Stats ─────────────────────────────────────────────────
          Added 2026-09-08 — same generic StatsSection component football
          uses (built 2026-08-29, Tom-requested, designed from day one to
          support other team pages). Data lives in lib/volleyballStats.js;
          see that file's header for sourcing (NJRecordBook.com). ── */}
      <StatsSection
        id="player-stats"
        eyebrow="2026 Season"
        title="Player"
        titleAccent="Stats"
        subtitle={`Team leaders and box scores from NJ Record Book, through ${BRHS_PLAYED.length} matches. Updated after each match.`}
        leaders={TEAM_LEADERS_2026}
        boxScores={WEEKLY_BOX_SCORES_2026}
        roster={ROSTER_2026}
        onPlayerLinkClick={handlePlayerLinkClick}
      />

      {/* ── In The News ──────────────────────────────────────────── */}
      <section id="news" style={{ background: 'rgba(255,255,255,0.02)', scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Coverage</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>In The <em>News</em></h2>
          </div>
          <p className={styles.sectionSub}>Real coverage of the team, the county title run, and the players — from local press and the school itself.</p>
        </div>
        <div className={styles.newsGrid}>
          {sortArticlesByDate(ARTICLES).map((a, i) => (
            <a key={i} href={a.url} target="_blank" rel="noopener noreferrer" className={styles.newsCard}>
              <span className={styles.newsBadgeRow}>
                <span className={styles.newsSource}>{a.source}</span>
                {isRecentArticle(a.date) && <span className={styles.newsNew}>New</span>}
              </span>
              <span className={styles.newsTitle}>{a.title}</span>
              <span className={styles.newsLink}>Read Article →</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── Roster ───────────────────────────────────────────────── */}
      <section id="roster" style={{ background: 'rgba(255,255,255,0.02)', scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Varsity Roster</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>2026 <em>Roster</em></h2>
          </div>
          <p className={styles.sectionSub}>
            {ROSTER_2026.length} players, per BRHS Athletics' official roster. Tap a highlighted number to see that player's portrait.
          </p>
        </div>
        <div className={styles.rosterFilterRow}>
          <select
            className={styles.rosterFilterSelect}
            value={rosterClassFilter}
            onChange={(e) => setRosterClassFilter(e.target.value)}
            aria-label="Filter roster by class"
          >
            <option value="All">All Classes</option>
            {CLASS_ORDER.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            className={styles.rosterFilterSelect}
            value={rosterPositionFilter}
            onChange={(e) => setRosterPositionFilter(e.target.value)}
            aria-label="Filter roster by position"
          >
            <option value="All">All Positions</option>
            {ROSTER_GROUP_ORDER.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <select
          className={styles.rosterMobileSort}
          value={`${rosterSortKey}:${rosterSortDir}`}
          onChange={(e) => {
            const [k, d] = e.target.value.split(':');
            setRosterSortKey(k);
            setRosterSortDir(d);
          }}
          aria-label="Sort roster"
        >
          <option value="number:asc">Sort: Number (Low–High)</option>
          <option value="last:asc">Sort: Name (A–Z)</option>
          <option value="last:desc">Sort: Name (Z–A)</option>
          <option value="grade:asc">Sort: Grade (A–Z)</option>
        </select>
        {(() => {
          const filtered = ROSTER_2026.filter((p) =>
            (rosterPositionFilter === 'All' || p.group === rosterPositionFilter) &&
            (rosterClassFilter === 'All' || p.grade === rosterClassFilter)
          );
          const sorted = [...filtered].sort((a, b) => compareRosterRows(a, b, rosterSortKey, rosterSortDir));
          return (
            <table className={`${styles.scheduleTable} ${styles.rosterTable}`}>
              <thead>
                <tr>
                  <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('number')}>#{rosterSortArrow('number')}</button></th>
                  <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('last')}>Player{rosterSortArrow('last')}</button></th>
                  <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('grade')}>Grade{rosterSortArrow('grade')}</button></th>
                  <th>Position</th>
                </tr>
              </thead>
              <tbody>
                {sorted.map((p) => (
                  <tr key={p.slug} id={`roster-${p.slug}`}>
                    <td data-label="#">
                      {PORTRAIT_NUMBERS.has(p.number) ? (
                        <button type="button" className={styles.rosterPortraitBtn} onClick={() => setPortraitLightbox(p)}>
                          {p.number}
                        </button>
                      ) : p.number}
                    </td>
                    <td data-label="Player">{p.first} {p.last}</td>
                    <td data-label="Grade">{p.grade}</td>
                    <td data-label="Position">{p.position}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          );
        })()}
        <p className={styles.sampleCaption}>
          Position abbreviations: OH = Outside Hitter, O = Opposite, S = Setter, L = Libero, DS = Defensive Specialist, MB = Middle Blocker.
        </p>

        {portraitLightbox && (
          <Lightbox
            images={[{
              src: `/photos/volleyball-media-day-portraits/${portraitLightbox.number}.jpg`,
              alt: `${portraitLightbox.first} ${portraitLightbox.last} (#${portraitLightbox.number}) — Media Day portrait, Bridgewater-Raritan Panther Volleyball, Zarcone Photography`,
            }]}
            currentIndex={0}
            onClose={() => setPortraitLightbox(null)}
            onPrev={() => {}}
            onNext={() => {}}
          />
        )}
      </section>

      {/* ── Coaches ──────────────────────────────────────────────── */}
      <section>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Leadership</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Coaching <em>Staff</em></h2>
          </div>
        </div>
        <div className={styles.coachGrid}>
          {COACHES.map((c, i) => (
            <div key={i} className={styles.coachCard}>
              <div className={styles.coachAvatar}>{c.name.split(' ').map(n => n[0]).join('')}</div>
              <div>
                <div className={styles.coachName}>{c.name}</div>
                <div className={styles.coachTitle}>{c.title}</div>
                <p className={styles.coachBio}>{c.bio}</p>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.staffLabel}>Assistant Coaching Staff</p>
        <div className={styles.staffGrid}>
          {STAFF.map((s, i) => (
            <div key={i} className={styles.staffCard}>
              <div className={styles.staffName}>{s.name}</div>
              <div className={styles.staffTitle}>{s.title}</div>
              <p className={styles.staffNote}>{s.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Player ──────────────────────────────────────── */}
      <section>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Player Spotlight</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Featured <em>Player</em></h2>
          </div>
        </div>
        <div className={styles.spotlightWrap}>
          <div className={styles.spotlightBadge}>
            {PORTRAIT_NUMBERS.has(FEATURED_PLAYER.number) ? (
              <Image src={`/photos/volleyball-media-day-portraits/${FEATURED_PLAYER.number}.jpg`} alt={`${FEATURED_PLAYER.name} — Bridgewater-Raritan Panther Volleyball, Zarcone Photography`} fill sizes="220px" style={{ objectFit: 'cover', objectPosition: 'center 12%' }} />
            ) : (
              `#${FEATURED_PLAYER.number}`
            )}
          </div>
          <div>
            <div className={styles.spotlightName}>{FEATURED_PLAYER.name}</div>
            <div className={styles.spotlightClass}>{FEATURED_PLAYER.detail}</div>
            <p className={styles.spotlightBio}>{FEATURED_PLAYER.bio}</p>
            <p className={styles.spotlightNote}>2025 stats provided by the program; 2026 stats per NJ Record Book, through Oct 7.</p>
          </div>
        </div>
      </section>

      {/* ── Players to Watch ─────────────────────────────────────── */}
      <section style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2026 Season</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Players To <em>Watch</em></h2>
          </div>
          <p className={styles.sectionSub}>
            BR graduated 10 seniors off last year's county-championship roster, including its two primary kill producers. These are the returning players who've taken over that production.
          </p>
        </div>
        <div className={styles.coachGrid}>
          {PLAYMAKERS_2026.map((p, i) => (
            <div key={i} className={styles.coachCard}>
              <div className={styles.coachAvatar}>{p.name.split(' ').map(n => n[0]).join('')}</div>
              <div>
                <div className={styles.coachName}>{p.name}</div>
                <div className={styles.coachTitle}>{p.detail}</div>
                <p className={styles.coachBio}>{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.sampleCaption}>
          BR's two leading kill producers from 2025 — Grace Marvuglio and Sydney Bishop, who combined for 30 kills in the county semifinal alone — both graduated. Reese Albano (72 digs in 2025) and the rest of the returning group inherit that gap; across 27 matches, Margarita Silvar (243 kills) and Viktoria Borodkin (183 kills, team-high 90 blocks) have filled most of that gap, per NJ Record Book.
        </p>
      </section>

      {/* ── Gallery Preview ─────────────────────────────────────── */}
      <span id="gallery" style={{ position: 'relative', top: -120, display: 'block' }} aria-hidden="true" />
      <section className={styles.gallery} id="gallery-alert" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>From The Court</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Season <em>Gallery</em></h2>
          </div>
          <p className={styles.sectionSub}>Match action from Panther Volleyball, shot by Zarcone Photography.</p>
        </div>

        <div className={styles.seasonPills}>
          {GALLERIES_BY_DATE.map((g) => (
            <a key={g.id} href={g.href} target="_blank" rel="noopener noreferrer" className={`${styles.seasonPill} ${styles.seasonPillActive}`}>{shortGalleryDate(g.date)} · {g.label}</a>
          ))}
        </div>

        <div className={styles.noticeBar}>
          <span className={styles.noticeDot} />
          {LATEST_GALLERY ? `Newest gallery: ${LATEST_GALLERY.label} (${shortGalleryDate(LATEST_GALLERY.date)}). ` : ''}New galleries post here after each home match. Sign up below to get an email when they go live.
        </div>

        <GalleryAlertSignup
          team="Volleyball"
          source="BRHS Panther Volleyball — Gallery Alert"
          colors={{
            accent: 'var(--br-red)',
            accentDark: 'var(--br-red-dark)',
            text: 'var(--br-silver)',
            textSoft: 'var(--br-silver-dim)',
            bg: 'rgba(255,255,255,0.03)',
            border: 'rgba(200,16,46,0.35)',
            btnText: '#fff',
          }}
        />

        <div className={styles.masonry}>
          {PHOTOS.map((photo, i) => (
            <div key={i} className={styles.tile} onClick={() => setLbIndex(i)}>
              <Image
                src={photo.src}
                alt="Bridgewater-Raritan Panther Girls Volleyball — Zarcone Photography, New Jersey"
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw"
                style={{ width: '100%', height: 'auto' }}
              />
            </div>
          ))}
        </div>

        {lbIndex !== null && (
          <Lightbox
            images={PHOTOS.map(p => ({ src: p.src, alt: 'Bridgewater-Raritan Panther Girls Volleyball — Zarcone Photography, New Jersey' }))}
            currentIndex={lbIndex}
            onClose={() => setLbIndex(null)}
            onPrev={() => setLbIndex((lbIndex - 1 + PHOTOS.length) % PHOTOS.length)}
            onNext={() => setLbIndex((lbIndex + 1) % PHOTOS.length)}
          />
        )}
      </section>

      {/* ── Official Program Resource ───────────────────────────── */}
      <div className={styles.officialResource}>
        <div className={styles.officialResourceInner}>
          <span className={styles.eyebrowRed}>Official Program Resource</span>
          <h3 className={styles.officialResourceTitle}>Bridgewater-Raritan Athletics</h3>
          <p className={styles.officialResourceBody}>
            Visit Bridgewater-Raritan Athletics for official program announcements, schedules, forms, and team updates.
          </p>
          <a
            href="https://www.brrsd.org/o/brrhs/page/team-sports"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.partnershipLink}
          >
            Visit Bridgewater-Raritan Athletics →
          </a>
        </div>
      </div>

      {/* ── About Your Media Partner ─────────────────────────────────
          Consolidated 2026-08-25, same pattern as the football dashboard
          rebuild — 8 previously-separate marketing sections (Senior
          Experience, Match Day Coverage, Why Us, Services, Carousel, Trust
          Note/Testimonials) folded into one compact block below the real
          program data. No dated, sourced Instagram quote exists yet for
          volleyball the way football has one — rather than invent one, this
          keeps the general <Testimonials /> component (real, cross-program
          reviews) instead of a single attributed quote. ── */}
      <section className={styles.trustNote} style={{ '--accent': 'var(--br-red)' }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Powered By</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Your Media <em>Partner</em></h2>
          </div>
        </div>
        <p style={{ color: 'var(--br-silver)', fontSize: 16, lineHeight: 1.8, maxWidth: 720 }}>
          Zarcone Photography is the official media partner of BRHS Panther Girls Volleyball — full match-day coverage, a custom Senior
          Night poster for every graduating senior, and recruiting content, from a <Link href="/sports-photographer-nj">sports photographer NJ</Link> with 30+ years of photography experience — plus the
          same role with <Link href="/brhs-panther-football">Panther Football</Link> and <Link href="/brhs-panther-wrestling">Panther Wrestling</Link>,
          and an independent media hub for <Link href="/brhs-panther-girls-basketball">Panther Girls Basketball</Link>.
          Athletic directors and booster clubs can see how a <Link href="/schools-athletic-programs-nj">school sports media partnership</Link> works.
          Outside the season partnership, private <Link href="/senior-portrait-photographer-nj">senior portrait sessions</Link>, family photos, and <Link href="/event-photographer-nj">event bookings</Link> — team banquets, Senior Night celebrations, and more — are available too — <a href="#inquire">reach out here</a>.
        </p>
        <div className={styles.grid3col} style={{ marginTop: 32 }}>
          <div className={styles.iconCard}><h3>Every Home Match</h3><p>Full baseline coverage — kills, digs, blocks, and the bench reactions — professionally edited and posted within days.</p></div>
          <div className={styles.iconCard}><h3>Senior Night</h3><p>A custom commemorative poster and portrait session for every graduating senior.</p></div>
          <div className={styles.iconCard}><h3>Prints &amp; Downloads</h3><p>High-resolution downloads and print products, ordered directly from your gallery.</p></div>
        </div>

        <div style={{ marginTop: 40 }}>
          <span className={styles.eyebrowRed}>What Clients Say</span>
          <Testimonials />
        </div>

        <div className={styles.socialLinks} style={{ marginTop: 24 }}>
          <a href="https://instagram.com/zarconephotography" target="_blank" rel="noopener noreferrer">Instagram →</a>
          <a href="https://facebook.com/zarconephotography" target="_blank" rel="noopener noreferrer">Facebook →</a>
          <Link href="/">zarconephotography.com →</Link>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────── */}
      <section>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Questions</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Frequently <em>Asked</em></h2>
          </div>
        </div>
        <div className={styles.faqGrid}>
          {FAQ.map((item, i) => (
            <div key={i} className={styles.faqItem}>
              <p className={styles.faqQ}>{item.q}</p>
              <p className={styles.faqA}>{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────────────── */}
      <section id="inquire" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Get In Touch</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Let's Talk <em>Panther Volleyball</em></h2>
          </div>
        </div>
        <div className={styles.contactWrap}>
          <div>
            <p style={{ color: 'var(--br-silver)', fontSize: 16, lineHeight: 1.8 }}>
              Questions about ordering photos, reserving Senior Night coverage, or hiring Zarcone Photography privately —
              send a message and we'll respond within 24 hours.
            </p>
          </div>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.field}>
              <label htmlFor="name">Name</label>
              <input id="name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="email">Email</label>
              <input id="email" type="email" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="phone">Phone</label>
              <input id="phone" type="tel" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="athleteName">Athlete Name</label>
              <input id="athleteName" value={form.athleteName} onChange={e => setForm({ ...form, athleteName: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="sport">Sport</label>
              <input id="sport" value={form.sport} onChange={e => setForm({ ...form, sport: e.target.value })} />
            </div>
            <div className={styles.field}>
              <label htmlFor="interestedIn">Interested In</label>
              <select id="interestedIn" value={form.interestedIn} onChange={e => setForm({ ...form, interestedIn: e.target.value })}>
                <option>Prints</option>
                <option>Digital Downloads</option>
                <option>Senior Portraits</option>
                <option>Media Day</option>
                <option>Team Photography</option>
                <option>Event Coverage</option>
                <option>Other</option>
              </select>
            </div>
            <div className={`${styles.field} ${styles.formFull}`}>
              <label htmlFor="message">Message</label>
              <textarea id="message" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            {status === 'success' && <p className={styles.formSuccess}>Thanks — your message is in. We'll respond within 24 hours.</p>}
            {status === 'error' && <p className={styles.formError}>Something went wrong. Please try again or email info@zarconephotography.com directly.</p>}
            <button type="submit" className={`${styles.btnRed} ${styles.submitBtn}`} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      {/* ── QR (physical signage at games links back here) ───────── */}
      <div className={styles.qrBlock} style={{ margin: '0 auto 60px', textAlign: 'center' }}>
        <Image src="/assets/qr-brhs-panther-volleyball.png" alt="QR code to this page" width={240} height={240} style={{ width: 120, height: 120 }} />
        <span>Scan to Return Here</span>
      </div>

      <a href={LATEST_GALLERY ? LATEST_GALLERY.href : GALLERY_URL} target="_blank" rel="noopener noreferrer" className={styles.floatCta}>
        <span className={styles.floatCtaLong}>View Latest Photos</span>
        <span className={styles.floatCtaShort}>Photos</span>
      </a>
    </div>
  );
}
