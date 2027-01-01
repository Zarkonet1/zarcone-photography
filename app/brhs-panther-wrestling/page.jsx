'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Lightbox from '@/components/Lightbox';
import GalleryAlertSignup from '@/components/GalleryAlertSignup';
import GalleryAlertToast from '@/components/GalleryAlertToast';
import styles from './page.module.css';
import { getRecord, getNextGame, getLastPlayedGame, getLatestResult, resolveScheduleDate } from '@/lib/teamSchedule';
import { EVENTS } from '@/lib/events';
import DashboardHeader from '@/components/team-dashboard/DashboardHeader';
import NextGameHero from '@/components/team-dashboard/NextGameHero';
import StatCards from '@/components/team-dashboard/StatCards';
import MediaCenterGrid from '@/components/team-dashboard/MediaCenterGrid';
import SponsorWall from '@/components/team-dashboard/SponsorWall';
import LatestFromPanthers from '@/components/team-dashboard/LatestFromPanthers';
import CompactSchedule from '@/components/team-dashboard/CompactSchedule';
import { sortArticlesByDate, isRecentArticle } from '@/lib/articles';
import { DUAL_SCHEDULE_2026_27, FULL_SCHEDULE_2026_27 } from '@/lib/wrestlingSchedule';
import { slugifyPlayerName } from '@/lib/players';
import { WRESTLING_SPONSORS, WRESTLING_FAMILY_SUPPORTERS } from '@/lib/sponsors';
import {
  WRESTLERS_2026_27, STATISTICIANS_2026_27, PORTRAIT_SLUGS, LEVELS, TEAMS, GRADE_ORDER, ROSTER_SOURCE,
} from '@/lib/wrestlingRoster';

const GALLERY_URL = 'https://galleries.zarconephotography.com';
const SEASON_GALLERY_URL = 'https://zarconephotography.smugmug.com/2025-2026-BRHS-Wrestling';

// DUAL_SCHEDULE_2026_27 now lives in lib/wrestlingSchedule.js (imported
// above) so components/AnnouncementBar.jsx can share it — see that file's
// header comment for why. Don't redeclare it here.

// Only genuine wrestling action photos — no cross-sport placeholders.
const PHOTOS = [
  // Dec 27-28, 2026 Sam Cali Invitational
  { src: '/photos/SPORTS-wrestling-samcali-throw.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-clinch.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-arm-raised.jpg', width: 1920, height: 2400 },
  { src: '/photos/SPORTS-wrestling-samcali-team.jpg', width: 2400, height: 1350, size: 'wide' },
  { src: '/photos/SPORTS-wrestling-samcali-girls-control.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-tie-up.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-girls-ride.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-girls-medals.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-samcali-leg-defense.jpg', width: 2400, height: 1920 },
  // Dec 23, 2026 Alumni Night vs. Ridge (W 47-27)
  { src: '/photos/SPORTS-wrestling-ridge-lift.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-spotlight.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-arms-raised.jpg', width: 1920, height: 2400 },
  { src: '/photos/SPORTS-wrestling-ridge-alumni.jpg', width: 2400, height: 1350, size: 'wide' },
  { src: '/photos/SPORTS-wrestling-ridge-cradle.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-leg-ride.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-jv-throw.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-girls.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-ridge-runout.jpg', width: 1920, height: 2400 },
  // Dec 18, 2026 vs. Bernards
  { src: '/photos/SPORTS-wrestling-bernards-0024.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-bernards-0067.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-bernards-0033.jpg', width: 1920, height: 2400 },
  { src: '/photos/SPORTS-wrestling-bernards-0046.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-bernards-girls.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-bernards-0061.jpg', width: 1920, height: 2400 },
  // Dec 16, 2026 vs. Immaculata
  { src: '/photos/SPORTS-wrestling-immaculata-0022.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-immaculata-0016.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-immaculata-0006.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-immaculata-0065.jpg', width: 2400, height: 1920 },
  // Dec 12-13, 2026 Mike Dessino Invitational (boys team champions; inaugural girls event)
  { src: '/photos/SPORTS-wrestling-dessino-team.jpg', width: 2400, height: 1350, size: 'wide' },
  { src: '/photos/SPORTS-wrestling-dessino-lift.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-coach-hug.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-girls-champion.jpg', width: 1920, height: 2400 },
  { src: '/photos/SPORTS-wrestling-dessino-crowd.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-ride.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-arm-raised.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-girls-team.jpg', width: 2400, height: 1920 },
  { src: '/photos/SPORTS-wrestling-dessino-champions.jpg', width: 2400, height: 1350, size: 'wide' },
  { src: '/photos/wrestling-throw-hero.jpg', width: 1920, height: 1080, size: 'wide' },
  { src: '/photos/i-dkcFTnj.jpg', width: 2400, height: 1920 },
  { src: '/photos/i-wBrCNrq.jpg', width: 2400, height: 1920 },
  { src: '/photos/i-Lv2PXKm.jpg', width: 2400, height: 1600, size: 'wide' },
  { src: '/photos/i-mhgq9Xp.jpg', width: 2400, height: 1350 },
  { src: '/photos/i-zshvpsK.jpg', width: 2400, height: 1350 },
  { src: '/photos/i-kRHbmsg.jpg', width: 1920, height: 2400 },
  { src: '/photos/SPORTS-Zarcone-Photography-0007.jpg', width: 1599, height: 1280, size: 'wide' },
  { src: '/photos/SPORTS-Zarcone-Photography-0066.jpg', width: 1599, height: 1280, size: 'wide' },
  { src: '/photos/SPORTS-Zarcone-Photography-0431.jpg', width: 1600, height: 1280, size: 'wide' },
  { src: '/photos/SPORTS-Zarcone-Photography-061.jpg', width: 1280, height: 1600 },
  { src: '/photos/SPORTS-Zarcone-Photography-270.jpg', width: 1600, height: 1280, size: 'wide' },
];

const CAROUSEL = [
  { src: '/photos/wrestling-throw-hero.jpg', width: 1920, height: 1080, caption: 'Built Different' },
  { src: '/photos/i-kRHbmsg.jpg', width: 1920, height: 2400, caption: 'Every Match Tells A Story' },
  { src: '/photos/SPORTS-Zarcone-Photography-0431.jpg', width: 1600, height: 1280, caption: 'Back-to-Back Sectional Champions' },
  { src: '/photos/i-Lv2PXKm.jpg', width: 2400, height: 1600, caption: 'This Is Panther Wrestling' },
  { src: '/photos/SPORTS-Zarcone-Photography-270.jpg', width: 1600, height: 1280, caption: '2026-27: Building Toward A Third Title' },
];

// Real 2025-26 season milestones — MaxPreps had not yet published a 2026-27
// dual-meet schedule as of this writing, so results (not a game-by-game
// schedule) are shown here until next season's dates are released.
const RESULTS_2025_26 = [
  { date: 'Dec 13, 2025', event: 'Mike Dessino Invitational — Middlesex', result: 'Season Opener' },
  { date: 'Feb 18, 2026', event: 'NJSIAA North 2, Group 5 Sectional Final vs. Union', result: 'W, 33–29', league: true },
  { date: 'Feb 20, 2026', event: 'NJSIAA Group 5 State Semifinal at Old Bridge', result: 'L, 37–30' },
  { date: 'Feb 28, 2026', event: 'NJSIAA District 14 Tournament — South Plainfield', result: '3 Champions: McCann, Levash, Vella' },
  { date: 'Mar 6–7, 2026', event: 'NJSIAA Region 4 Tournament — Union HS', result: 'Levash Wins Region 4 (HWT)' },
  { date: 'Mar 12–14, 2026', event: 'NJSIAA Individual State Tournament — Boardwalk Hall, AC', result: '2 State Medalists', league: true },
];

// Real coverage of the program — no invented headlines. `date` is the
// article's real publish date, confirmed against the source where possible;
// a couple (marked below) are close estimates tied to the confirmed event
// date. This field drives both the sort order and the "NEW" badge — see
// lib/articles.js — so the array below does NOT need to be kept in manual
// chronological order.
const ARTICLES = [
  { title: 'Panther Wrestlers Show Grit And Determination At Sam Cali Invitational', source: 'TAPinto', url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/articles/panther-wrestlers-show-grit-and-determination-at-sam-cali-invitational', date: '2026-12-31' /* added 2026-12-31, link from Tom. Byline Tom Zarcone; page shows published Dec 31 2026 5:15 PM. Recap of Dec 27-28; placements match the schedule rows. */ },
  // 2026-12-31 sweep: Dec 30 home tri. No written recap found yet (BRRSD, TAPinto, MyCentralJersey, Patch and The Prowler checked), so these are the
  // two results pages. Titles are ours; date is the match date. Bout lists add up to the team scores, which Garden State HS Wrestling also has.
  { title: 'Bridgewater-Raritan 46, Pennsville 31: Full Bout-By-Bout Results', source: 'Mat Whizzer', url: 'https://matwhizzer.com/meets/2d043202-f983-4c83-918c-4015f96dd5e1', date: '2026-12-30' },
  { title: 'Hackettstown 63, Bridgewater-Raritan 18: Full Bout-By-Bout Results', source: 'Mat Whizzer', url: 'https://matwhizzer.com/meets/90c88d1a-e48c-4fb1-bf93-bde823bd272a', date: '2026-12-30' },
  { title: 'Five Decades Of Wrestling Tradition Come Together At Bridgewater-Raritan Alumni Night', source: 'TAPinto', url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/five-decades-of-wrestling-tradition-come-together-at-bridgewater-raritan-alumni-night', date: '2026-12-28' /* added 2026-12-28 afternoon sweep. Byline Tom Zarcone; JSON-LD datePublished 2026-12-28 08:54 ET. First written recap of the Dec 23 Ridge dual; its bout details match the schedule row. */ },
  { title: 'Sam Cali Invitational: Kelly Third, Chartowich Fourth, McCann Fifth', source: 'NorthJersey.com', url: 'https://sports.yahoo.com/wrestling/articles/sam-cali-invitational-2026-live-133101365.html', date: '2026-12-27' /* added 2026-12-28 sweep. Sean Farrell, The Bergen Record, via Yahoo Sports. Running bout-by-bout results page, not a recap; the title is ours. Re-read 2026-12-29: placement bouts now posted, so the title was updated. */ },
  { title: 'Bridgewater-Raritan 47, Ridge 27: Full Bout-By-Bout Results', source: 'NJ.com High School Sports', url: 'https://highschoolsports.nj.com/game/1254293', date: '2026-12-23' /* added 2026-12-24, link and screenshots from Tom (the site blocks automated fetches). Results page, not a recap; date is the match date shown on it; the title is ours. All 14 bouts match the Dec 23 schedule row. */ },
  { title: 'Bridgewater-Raritan High School Wrestling Team Swept Three Matches At Moorestown High School', source: 'BRHS Athletics', url: 'https://www.brrsd.org/o/brrhs/article/3681891', date: '2026-12-23' /* added 2026-12-23, link from Tom. Recap of the Dec 19 quad. Gives Pinelands as 51-22; the schedule row has 50-22 (see lib/wrestlingSchedule.js). */ },
  { title: 'Girls Wrestling: Full Bout Results From The Dec. 20 Jamboree At Somerville', source: 'Mat Whizzer', url: 'https://matwhizzer.com/jamborees/c62c3e78-3673-4d5f-94ac-d14b101a8c72', date: '2026-12-20' /* added 2026-12-27 sweep. Results page, not a recap; date is the event date shown on it; the title is ours (the page calls it 'Lady Pioneer Jamboree'). Only source found for the girls bouts. */ },
  { title: 'Central Jersey Wrestling Results: Bridgewater-Raritan 47, Ridge 27 And 69, Bernards 11, Bout-By-Bout', source: 'MyCentralJersey', url: 'https://sports.yahoo.com/wrestling/articles/wrestling-results-middlesex-somerset-hunterdon-015706499.html', date: '2026-12-16' /* added 2026-12-20 sweep. Running results page (Andy Mendlowitz), first published Dec 16 8:57 PM ET and updated nightly without a new date; the Dec 18 Bernards box score appeared after the 12-19 sweep, the Dec 23 Ridge box score by the 12-24 sweep. The title here is ours, not the page's headline. */ },
  { title: 'State Championships Are The Focus This Wrestling Season At Bridgewater-Raritan High School', source: 'BRHS Athletics', url: 'https://www.brrsd.org/o/brrhs/article/3663265', date: '2026-12-14' /* added 2026-12-16 sweep. Season preview with projected lineup (read on the vh.brrsd.org mirror). It gives the Dessino as 'Saturday, December 13'; the boys event was Sat Dec 12. */ },
  { title: 'Panther Wrestling Opens Season With Championship Performances At Mike Dessino Invitational', source: 'TAPinto', url: 'https://www.tapinto.net/towns/bridgewater-and-raritan-borough/sections/sports/articles/panther-wrestling-opens-season-with-championship-performances-at-mike-dessino-invitational', date: '2026-12-14' /* added 2026-12-16 sweep. Byline Tom Zarcone; JSON-LD datePublished 2026-12-14. Only source found for the Dec 13 girls event. */ },
  { title: 'Winter Sports Will Begin To Heat Up At Bridgewater-Raritan High School', source: 'The Prowler (BRHS Student News)', url: 'https://brhsprowler.org/6123/sports/winter-sports-will-begin-to-heat-up-at-bridgewater-raritan-high-school/', date: '2026-12-03' /* added 2026-12-17 sweep; multi-sport winter preview with a wrestling section (Levash, McCann, returners). Missed by earlier sweeps. It calls the region 'Region 14' once; BR is in Region 4. */ },
  { title: 'Central Jersey Wrestling: Bridgewater-Raritan Wins Dessino Invitational, McCann Named Upper Weight Outstanding Wrestler', source: 'MyCentralJersey', url: 'https://sports.yahoo.com/high-school-sports/articles/central-jersey-wrestling-tournament-roundup-001305370.html', date: '2026-12-12' /* added 2026-12-14 on Tom's question; syndicated MyCentralJersey/Home News Tribune piece (Andy Mendlowitz), UTC stamp Dec 13 00:13 = Dec 12 ET. Corroborated by NJ.com 'Bridgewater-Raritan wrestling wins team race at Mike Dessino Invitational' (via NewsBreak). */ },
  { title: 'Mike Dessino Invitational: Full Medal-Match Results', source: 'MyCentralJersey', url: 'https://sports.yahoo.com/wrestling/articles/wrestling-results-middlesex-somerset-hunterdon-223513482.html', date: '2026-12-12' },
  { title: 'Two Bridgewater-Raritan Wrestlers Earn State Medals At 2026 Tournament', source: 'Patch', url: 'https://patch.com/new-jersey/bridgewater/two-bridgewater-raritan-wrestlers-earn-state-medals-2026-tournament', date: '2026-03-16' /* corrected 2026-08-18: article:published_time metadata + byline both read Mon, Mar 16 2026 4:37pm ET; page previously had 03-17 */ },
  { title: 'Bridgewater-Raritan Wrestlers Advance To Quarterfinals Of State Wrestling Tournament', source: 'Patch', url: 'https://patch.com/new-jersey/bridgewater/bridgewater-raritan-wrestlers-advance-quarterfinals-state-wrestling', date: '2026-03-13' },
  { title: 'Three Bridgewater-Raritan High School Wrestlers Advance To State Tournament', source: 'TAPinto', url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/three-bridgewater-raritan-high-school-wrestlers-advance-to-state-tournament', date: '2026-03-07' /* corrected 2026-12-18 sweep from 03-08: TAPinto JSON-LD datePublished 2026-03-07 21:29 ET */ },
  { title: 'Bridgewater-Raritan Wrestlers Secure 3 District Titles, 7 Qualify For Regionals', source: 'Patch', url: 'https://patch.com/new-jersey/bridgewater/bridgewater-raritan-wrestlers-secure-3-district-titles-7-qualify-regionals', date: '2026-03-06' /* corrected 2026-12-19 sweep from 03-07: Patch article:published_time 2026-03-06T19:45Z, byline Fri Mar 6 2:45 pm ET */ },
  { title: 'Bridgewater-Raritan Panther Wrestlers Capture NJSIAA Group 5 North 2 Sectional Championship', source: 'TAPinto', url: 'https://www.tapinto.net/towns/bridgewater-slash-raritan/sections/sports/articles/bridgewater-raritan-panther-wrestlers-capture-njsiaa-group-5-north-2-sectional-championship', date: '2025-02-13' /* corrected 2026-08-20 via routine source sweep — this article's own text ("defeating Bayonne in a decisive 57-13 victory... Wednesday, February 12... first since 2016") confirms it covers the FIRST sectional title (2024-25 season), not the second (Union 33-29, Feb 18 2026) as the prior 2026-02-19 date/placement implied. Date confirmed 2026-12-20: TAPinto JSON-LD datePublished 2025-02-13. Kept for program history alongside the BRRSD "runner-up" article below (2025-02-16, same 2024-25 season). The actual second-title article is the next entry. */ },
  { title: 'Bridgewater-Raritan High School Is A State Sectional Wrestling Champion For The Second Straight Year', source: 'BRHS Athletics', url: 'https://www.brrsd.org/o/brrhs/article/2721263', date: '2026-02-20' /* corrected 2026-08-20 via routine source sweep — article byline confirmed via direct fetch: "February 20, 2026." Covers the actual Union 33-29 sectional final, Wed Feb 18 2026, at Vaughn Stapleton Gymnasium; previously an estimate of 02-19. */ },
  { title: "Bridgewater-Raritan's Wrestling Team Confident After Historical Season", source: 'The Prowler (BRHS Student News)', url: 'https://brhsprowler.org/5067/sports/bridgewater-raritans-wrestling-team-confident-for-the-season/', date: '2025-11-12' },
  { title: 'Bridgewater-Raritan Ended As Group 5 State Wrestling Runner-Up To Conclude A Memorable Dual Season', source: 'BRHS Athletics', url: 'https://www.brrsd.org/o/brhs/article/2033205', date: '2025-02-16' /* prior (2024-25) season, kept for program history */ },
  { title: 'Hunger Was Pinned Down By Bridgewater-Raritan High School Wrestlers', source: 'Patch', url: 'https://patch.com/new-jersey/bridgewater/hunger-was-pinned-down-bridgewater-raritan-high-school-wrestlers', date: '2025-12-04' /* added 2026-08-08 via routine source sweep — flagged 2026-08-07, added per Tom's go-ahead 2026-08-08. article:published_time confirmed 2025-12-04T15:00:41Z. Covers "Team Bonding with a Purpose," a two-day volunteer effort (Nov 19-20, 2025) where 32 varsity/JV wrestlers worked 6.5-hour shifts at the Food Bank Network of Somerset County, plus a team-sponsored food drive that collected 683 lbs of food and $102.53 in donations — community-service content, not a competitive result. */ },
];

// Program numbers — only figures confirmed via primary sources (BRRSD athletics
// site, TAPinto, Patch, MaxPreps). Individual state/district/region titles are
// intentionally omitted: the program has not won one yet, so a "0" isn't a
// stat worth leading with. Add those rows the moment one is earned.
const STAT_BAR = [
  { num: '2×', label: 'Sectional Champions', sub: '2024-25 & 2025-26 seasons' },
  { num: '21-8', label: 'School-Record Season', sub: '2024-25 dual meet record' },
  { num: '20-9', label: '2025-26 Dual Record', sub: 'Second straight sectional title season' },
  { num: '3', label: '2026 State Qualifiers', sub: 'Levash · McCann · Adell' },
  { num: '2', label: '2026 State Medalists', sub: 'Levash (6th) · McCann (8th)' },
  // Added 2026-08-24 per Tom — the page previously had no conference
  // designation anywhere (unlike football's "American Silver Standings" and
  // volleyball's "Skyland Conference Standings" sections), even though
  // WRESTLING-SOURCES.md has documented BRHS wrestling as a Skyland Conference
  // program since 2026-07-18. A full standings table isn't possible yet —
  // DUAL_SCHEDULE_2026_27 is still genuinely empty (MaxPreps hasn't published
  // a 2026-27 dual schedule) — so this is a label-only stat, same wording
  // pattern as volleyball's STAT_BAR conference row, until real matches exist
  // to derive a table from.
  { num: 'Skyland', label: 'Conference', sub: 'Big Central for football, Skyland for every other BRHS program' },
];

// ── Dashboard data (2026-11-12 restructure to mirror football's hub) ──
// Record / Next / Last Result derive from DUAL_SCHEDULE_2026_27 the moment
// dates are added there. Until the first dual meet is on the schedule, the
// "Next Up" slot falls back to the next upcoming wrestling-tagged event in
// lib/events.js (Media Day, Dec 8-9) — status flips automatically, no edit.
// Next Match draws from the FULL schedule (tournaments, quads and postseason
// included) — added 2026-11-13 when the tentative schedule went in. Record
// still derives from duals only.
const DASHBOARD_NEXT_GAME = getNextGame(FULL_SCHEDULE_2026_27);
// Compact preview: drop past-dated rows with no result (tournaments/events
// never get a W-L result, so they'd otherwise sit in "upcoming" forever).
const COMPACT_SCHEDULE_GAMES = (() => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return FULL_SCHEDULE_2026_27.filter((g) => g.result || (!g.completed && resolveScheduleDate(g.date) >= today));
})();
const DASHBOARD_LAST_PLAYED = getLastPlayedGame(DUAL_SCHEDULE_2026_27);
const NEXT_WRESTLING_EVENT = EVENTS.find((e) => e.team === 'wrestling' && e.status === 'upcoming') || null;
const DASHBOARD_RECORD = getRecord(DUAL_SCHEDULE_2026_27, '0–0');
// Last team result of 2025-26 until the first 2026-27 dual is wrestled.
const DASHBOARD_LATEST_RESULT = getLatestResult(DUAL_SCHEDULE_2026_27, 'L 30–37 · State Semi');
const DASHBOARD_NO_GAME_LABEL = NEXT_WRESTLING_EVENT
  ? `Next Up · ${NEXT_WRESTLING_EVENT.title.replace('BRHS Panther Wrestling ', '')} · ${NEXT_WRESTLING_EVENT.date}`
  : '2026-27 Schedule Coming Soon';

const DASHBOARD_EDITORIAL_ITEMS = sortArticlesByDate(ARTICLES)
  .slice(0, 3)
  .map((a, i) => ({ ...a, img: CAROUSEL[i % CAROUSEL.length].src }));
const DASHBOARD_NEWS_HAS_NEW = DASHBOARD_EDITORIAL_ITEMS.length > 0 && isRecentArticle(DASHBOARD_EDITORIAL_ITEMS[0].date);

const MEDIA_CENTER_TILES = [
  { label: 'Season Gallery', sub: 'View Photos', href: '#gallery', img: '/photos/i-dkcFTnj.jpg' },
  { label: 'Meet the Team', sub: 'Roster & Coaches', href: '#roster', img: '/photos/i-wBrCNrq.jpg' },
  // Season Kickoff / Senior Night marketing panels removed 2026-11-12 (Tom); Media Day
  // tile points at the gallery section, where the Dec 8-9 Media Day gallery will land.
  { label: 'Media Day', sub: 'Dec 8–9', href: '#gallery', img: '/photos/i-Lv2PXKm.jpg' },
  { label: 'Schedule', sub: 'Results & Outlook', href: '#schedule', img: '/photos/i-mhgq9Xp.jpg' },
  { label: 'Stats', sub: 'Program Records', href: '#stats', img: '/photos/i-zshvpsK.jpg' },
  { label: 'News', sub: 'Latest Coverage', href: '#news', img: '/photos/SPORTS-Zarcone-Photography-0007.jpg' },
];

// 2026-27 coaching staff — bios supplied by Tom Zarcone (2026-11-12), in staff order.
const COACHES = [
  {
    name: 'Kyle Murphy',
    title: 'Head Coach',
    bio: 'Kyle Murphy stood on the New Jersey state podium as a Panther and has since coached his alma mater to back-to-back North Jersey, Section 2, Group 5 championships. The 2016 Bridgewater-Raritan graduate earned District 14 Coach of the Year honors in 2026.',
    philosophy: 'Murphy’s program is built on one word — grit: facing adversity, not giving up, and wrestling for the guy next to you, not just yourself.',
  },
  {
    name: 'Kevin McCann',
    title: 'Varsity Assistant Coach',
    bio: 'Kevin McCann made his mark at South Plainfield as both a wrestler and a coach, winning the 1991 New Jersey state title at 135 pounds before leading the Tigers to seven NJSIAA group championships. His coaching career earned him a place in the New Jersey Scholastic Coaches Association Hall of Fame in 2016.',
  },
  {
    name: 'Ray Jazikoff',
    title: 'Varsity Assistant Coach',
    bio: 'Ray Jazikoff went from the mats at South Plainfield to the NCAA Division III podium, placing seventh at 157 pounds in 2018 to earn All-America honors for NYU. He capped his college career with a program-record 149 wins.',
  },
  {
    name: 'Robert Saum',
    title: 'JV Coach',
    bio: 'Robert Saum piled up 120 wins at Watchung Hills Regional High School, capturing three Somerset County titles and qualifying for the New Jersey state championships. He went on to wrestle at Millersville University and now brings that competitive experience to the Panthers’ JV squad.',
  },
  {
    name: 'Shane Raymond',
    title: 'Assistant Coach',
    bio: 'The newest addition to the Panthers’ coaching staff, Shane Raymond spent several seasons as the lead varsity assistant for South Plainfield’s boys’ and girls’ wrestling programs. He comes to Bridgewater-Raritan after earning District 14 Assistant Coach of the Year honors in 2026.',
  },
];

// ── 2026-27 roster (data in lib/wrestlingRoster.js, per Coach Murphy) ──
const GRADE_RANK = Object.fromEntries(GRADE_ORDER.map((g, i) => [g, i]));
const LEVEL_RANK = Object.fromEntries(LEVELS.map((l, i) => [l, i]));
const withSlug = (p) => ({ ...p, slug: slugifyPlayerName(`${p.first} ${p.last}`) });
const ROSTER = WRESTLERS_2026_27.map(withSlug);
const STATISTICIANS = STATISTICIANS_2026_27.map(withSlug);
const ROSTER_PREVIEW_COUNT = 15;

function compareWrestlers(a, b, key, dir) {
  const mul = dir === 'desc' ? -1 : 1;
  const name = (x) => `${x.last} ${x.first}`.toLowerCase();
  let d = 0;
  if (key === 'grade') d = (GRADE_RANK[a.grade] ?? 9) - (GRADE_RANK[b.grade] ?? 9);
  else if (key === 'level') d = (LEVEL_RANK[a.level] ?? 9) - (LEVEL_RANK[b.level] ?? 9);
  else if (key === 'team') d = a.team.localeCompare(b.team);
  if (d === 0) d = name(a) < name(b) ? -1 : name(a) > name(b) ? 1 : 0;
  return d * mul;
}

// Real, sourced returning wrestler — rotates weekly once dual meets begin.
// Week of Dec 14, 2026: Matthew McCann (Tom's pick). 2025-26 numbers are from
// BRHS Athletics' Dec 14, 2026 season preview (brrsd.org article 3663265):
// 45-6 at 165, 1st District 14, 3rd Region 4, 2nd SCIAA, 8th NJSIAA state.
// Dessino result: same article + MyCentralJersey Dec 12 roundup. The Dec 16
// dual win is Tom's report (the team score is on the schedule, not here).
// Sam Cali 5th place: NorthJersey.com results page and Mat Whizzer (2026-12-29 sweep).
// Previous feature: Trent Levash (Senior · Heavyweight, 6th at states).
const FEATURED_WRESTLER = {
  name: 'Matthew McCann',
  detail: 'Senior · 190 lbs',
  photo: { src: '/photos/wrestling-featured-mccann.jpg', width: 2000, height: 1600, alt: 'Bridgewater-Raritan senior Matthew McCann controlling an opponent at Immaculata, December 16, 2026 — Zarcone Photography' },
  statsLabel: '2025–26 season (at 165 lbs)',
  stats: [
    { num: '45–6', label: 'Record' },
    { num: '8th', label: 'NJSIAA State' },
    { num: '3rd', label: 'Region 4' },
    { num: '1st', label: 'District 14' },
    { num: '2nd', label: 'SCIAA' },
  ],
  bio: 'One of the Panthers\' two returning state medalists and a senior leader at 190 pounds this season. Last winter, as the 13th seed at 165, McCann went 45-6, won the District 14 title, placed third at Region 4 and earned a medal in Atlantic City — clinching it in the blood round by rallying from seven points down with ten straight points and a sudden-victory takedown at 6:57, then finishing 8th. He opened 2026-27 by winning the 190-pound title at the Mike Dessino Invitational with three pins, earning Upper Weight Outstanding Wrestler honors, and followed it with a win at Immaculata in the regular-season opener on Dec. 16 and a pin in 2:59 against Bernards on Dec. 18. He then placed fifth at 190 pounds at the Sam Cali Invitational on Dec. 27–28. "That is my goal: a state championship," McCann told BRHS Athletics.',
};

// Mirrors football's gallery pills (2026-11-12): last season's SmugMug archive
// as a live pill, then a pending pill until 2026-27 Pic-Time galleries post.
// When the Media Day gallery (Dec 8-9) is up, add it here as
// { label: '2026-27 Media Day', status: 'live', href: '<Pic-Time URL>' }.
const LATEST_GALLERY_URL = 'https://galleries.zarconephotography.com/client/20261228-brhs-wrestling-sam-calli-tournament';
const SEASONS = [
  // Newest first. Add each new 2026-27 Pic-Time gallery above this line and
  // point LATEST_GALLERY_URL (float "View Latest Photos" CTA) at it.
  { label: 'Dec 27–28 Sam Cali Invitational', status: 'live', href: LATEST_GALLERY_URL },
  { label: 'Dec 23 vs. Ridge · Alumni Night', status: 'live', href: 'https://galleries.zarconephotography.com/client/20261223-brhs-wrestling-alumni-night-vs-ridge' },
  { label: 'Dec 18 vs. Bernards', status: 'live', href: 'https://galleries.zarconephotography.com/client/20261218-brhs-wrestling-v-bernards' },
  { label: 'Dec 16 vs. Immaculata', status: 'live', href: 'https://galleries.zarconephotography.com/client/20261216-brhs-wrestling-vs-immaculata' },
  { label: 'Dec 12–13 Dessino Invitational', status: 'live', href: 'https://galleries.zarconephotography.com/client/20261212-brhs-wrestling-dessino-invitational' },
  { label: '2025–26 Matches', status: 'live', href: SEASON_GALLERY_URL },
];

const FAQ = [
  {
    q: 'Where do I order photos?',
    a: <>The 2025–26 season gallery is live now on <a href={SEASON_GALLERY_URL} target="_blank" rel="noopener noreferrer">SmugMug</a>, where you can view, download, and order prints directly. 2026-27 season galleries will be delivered through <a href={GALLERY_URL} target="_blank" rel="noopener noreferrer">Pic-Time</a>, our current client gallery platform.</>,
  },
  {
    q: 'How quickly are galleries posted?',
    a: 'Match and tournament galleries are professionally edited and delivered within days, not weeks — so photos are ready while the moment is still fresh.',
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
    a: <>Yes. Outside of the season partnership, Zarcone Photography is available for individual <Link href="/senior-portrait-photographer-nj">senior portrait sessions</Link>, family photos, and private <Link href="/event-photographer-nj">event bookings</Link> — <Link href="/about#contact">reach out here</Link>.</>,
  },
  {
    q: 'Do you cover all dual meets and tournaments?',
    a: 'Home dual meets are covered in full as part of the season partnership, along with Senior Night and postseason competition — Districts, Regions, and States — whenever Panther wrestlers qualify.',
  },
  {
    q: 'Can I request a specific wrestler?',
    a: 'Every effort is made to capture the full roster across a meet or tournament. If you\'re looking for a specific wrestler or moment, reach out after a gallery is posted and we\'ll help you find it.',
  },
  {
    q: 'How do senior banners work?',
    a: 'Every graduating senior receives a custom commemorative poster design as part of the partnership — coordinated directly with the program ahead of Senior Night.',
  },
];

const WHY_US = [
  { num: '01', title: '30+ Years Experience', body: '30+ years of photography experience, applied to NJ high school and collegiate sports.' },
  { num: '02', title: 'Pro Nikon Z-System', body: 'Nikon Z9 and Z8 bodies built to freeze the action at mat speed, in any gym lighting.' },
  { num: '03', title: 'Fast Turnaround', body: 'Edited galleries delivered within days of the final whistle.' },
  { num: '04', title: 'Professional Editing', body: 'Every image color-corrected and finished before it reaches your gallery.' },
  { num: '05', title: 'Official Media Partner', body: 'The official photography and social media graphics partner of BRHS Panther Wrestling for 2026-27.' },
  { num: '06', title: 'Prints & Downloads', body: 'High-resolution downloads and print products, ordered directly from your private gallery.' },
];

const SERVICES = [
  { title: 'Dual Meet & Tournament Coverage', body: 'Full coverage of home dual meets and postseason tournament competition.' },
  { title: 'Season Kickoff Portraits', body: 'Individual and team portraits at the start of the season, graphics-ready and recruiting-ready.' },
  { title: 'Senior Night & Banners', body: 'Dedicated coverage and a custom poster design for every senior.' },
  { title: '"Built Different" Campaign Graphics', body: 'Branded social media graphics built for the program\'s Instagram and Facebook channels.' },
  { title: 'Recruiting Content', body: 'Imagery built to represent wrestlers well to college programs.' },
  { title: 'Private Sessions', body: 'Individual senior portraits, family sessions, and headshots by request.' },
];

// Real Google reviews from wrestling families (verified on the Google Business
// Profile 2026-10-06). Trimmed for length only — no words changed. Full text
// also runs in components/Testimonials.jsx.
const FAMILY_QUOTES = [
  {
    text: "I had the pleasure of using Tom\u2019s services many times over the course of 4 years during my son\u2019s wrestling career. Tom has a knack for capturing just the right moment in whatever type of lighting, no matter the subject speed.",
    name: 'Anthony D.',
    role: 'Wrestling Parent · 4 Seasons',
  },
  {
    text: "Amazing action photography and highlight videos. He\u2019s been doing both my son\u2019s wrestling seasons for the last 5 years. Highly recommended!",
    name: 'Gabe P.',
    role: 'Wrestling Parent · 5 Seasons',
  },
  {
    text: "Some of my absolute favorite pictures of my daughter are the wrestling match photos he took. If you need someone who genuinely cares about their craft and delivers unforgettable images, Zarcone Photography is your guy!",
    name: 'Katie K.',
    role: 'Wrestling Parent',
  },
];

export default function BRHSPantherWrestlingPage() {
  const [lbIndex, setLbIndex] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', phone: '', athleteName: '', sport: 'Wrestling', interestedIn: 'Prints', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [rosterTeam, setRosterTeam] = useState('All');
  const [rosterLevel, setRosterLevel] = useState('All');
  const [rosterGrade, setRosterGrade] = useState('All');
  const [rosterExpanded, setRosterExpanded] = useState(false);
  const [rosterSortKey, setRosterSortKey] = useState('level');
  const [rosterSortDir, setRosterSortDir] = useState('asc');
  const [portraitLightbox, setPortraitLightbox] = useState(null);
  const handleRosterSort = (key) => {
    if (rosterSortKey === key) setRosterSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setRosterSortKey(key); setRosterSortDir('asc'); }
  };
  const rosterSortArrow = (key) => (rosterSortKey === key ? (rosterSortDir === 'asc' ? ' ▲' : ' ▼') : '');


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
          source: 'BRHS Panther Wrestling landing page',
        }),
      });
      if (!res.ok) throw new Error('Request failed');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', athleteName: '', sport: 'Wrestling', interestedIn: 'Prints', message: '' });
    } catch {
      setStatus('error');
    }
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Bridgewater-Raritan Panther Wrestling — 2026-27 Season Media Partnership',
    provider: {
      '@type': 'LocalBusiness',
      name: 'Zarcone Photography',
      url: 'https://www.zarconephotography.com',
      telephone: '(908) 777-0631',
      address: { '@type': 'PostalAddress', addressLocality: 'Bridgewater', addressRegion: 'NJ', addressCountry: 'US' },
    },
    areaServed: { '@type': 'City', name: 'Bridgewater, NJ' },
    description: 'Official photography and social media graphics partner of Bridgewater-Raritan Panther Wrestling for the 2026-27 season — dual meet and tournament coverage, season kickoff portraits, Senior Night, and photo ordering.',
  };

  return (
    <div className={styles.wrap}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <GalleryAlertToast
        team="Wrestling"
        source="BRHS Panther Wrestling — Gallery Alert Toast"
        dismissKey="gr-alert-dismissed-wrestling"
        avoidId="sponsors"
        colors={{
          accent: 'var(--bp-navy)',
          accentDark: 'var(--bp-navy-deep)',
          text: 'var(--bp-navy-deep)',
          textSoft: 'var(--bp-navy-soft)',
          bg: 'var(--bp-white)',
          border: 'var(--bp-navy)',
          btnText: 'var(--bp-white)',
        }}
      />

      {/* ── Dashboard (2026-11-12) ─────────────────────────────────
          Mirrors the football hub's structure: restrained header, dynamic
          Next-Up hero, 4 stat cards, Media Center grid, latest coverage,
          compact schedule. Replaces the marketing hero (and its Order
          Photos / Book Zarcone Photography buttons), the quick-nav pills,
          and the 5-tile Season Tracker. Same navy/cream "Built Different"
          palette via the .dash vars in page.module.css. ── */}
      <div className={styles.dash}>
        <DashboardHeader
          teamName="Bridgewater-Raritan Panther Wrestling"
          season="2026–27 Season"
          links={[
            { href: '#gallery', label: 'Galleries' },
            { href: '#roster', label: 'Team' },
            { href: '#schedule', label: 'Schedule' },
            { href: '#sponsors', label: 'Sponsors' },
          ]}
          creditSuffix="Official Photography & Social Media Partner"
        />

        <NextGameHero
          nextGame={DASHBOARD_NEXT_GAME}
          lastPlayedGame={DASHBOARD_LAST_PLAYED}
          latestGallery={null}
          bgPhotoSrc="/photos/wrestling-hero-bernards.jpg"
          teamName="Bridgewater-Raritan Panther Wrestling"
          teamMatchupName="Bridgewater-Raritan Panthers"
          pageTitle="Bridgewater-Raritan Panther Wrestling 2026–27"
          resolveGameDate={resolveScheduleDate}
          noGameLabel={DASHBOARD_NO_GAME_LABEL}
        />

        <StatCards
          record={DASHBOARD_RECORD}
          nextLabel={DASHBOARD_NEXT_GAME ? 'Next Match' : 'Next Up'}
          nextGameDate={DASHBOARD_NEXT_GAME ? DASHBOARD_NEXT_GAME.date : (NEXT_WRESTLING_EVENT ? (NEXT_WRESTLING_EVENT.bannerShort || NEXT_WRESTLING_EVENT.date) : 'TBA')}
          nextGameOpponent={DASHBOARD_NEXT_GAME ? DASHBOARD_NEXT_GAME.opponent : (NEXT_WRESTLING_EVENT ? 'Media Day' : null)}
          latestResult={DASHBOARD_LATEST_RESULT}
          seasonYear="2026–27"
          seasonSub="'25 & '26 Sectional Champions"
        />

        <MediaCenterGrid newsHasNew={DASHBOARD_NEWS_HAS_NEW} tiles={MEDIA_CENTER_TILES} />

        <SponsorWall
          sponsors={WRESTLING_SPONSORS}
          families={WRESTLING_FAMILY_SUPPORTERS}
          intro="Local businesses backing Panther Wrestling this season."
          familyHeading="Panther Wrestling Family Supporters"
        />

        <LatestFromPanthers items={DASHBOARD_EDITORIAL_ITEMS} />

        <CompactSchedule
          games={COMPACT_SCHEDULE_GAMES}
          emptyMessage="2026-27 dual-meet schedule not yet published. Media Day is Dec 8–9; the season traditionally opens at the Mike Dessino Invitational in mid-December."
        />
      </div>

      {/* ── Program stat bar ─────────────────────────────────────── */}
      <section id="stats" className={styles.statBar} style={{ scrollMarginTop: 120 }}>
        <div className={styles.statBarGrid}>
          {STAT_BAR.map((s, i) => (
            <div key={i} className={styles.statBarItem}>
              <div className={styles.statBarNum}>{s.num}</div>
              <div className={styles.statBarLabel}>{s.label}</div>
              <div className={styles.statBarSub}>{s.sub}</div>
            </div>
          ))}
        </div>
        <p className={styles.statBarNote}>
          The program is still chasing its first individual state, district, or region title — those rows go up here the moment one is won.
        </p>
      </section>

      {/* ── Results & Season Outlook ─────────────────────────────── */}
      {/* ── 2026-27 Schedule (TENTATIVE) — added 2026-11-13 ─────────
          Data: FULL_SCHEDULE_2026_27 in lib/wrestlingSchedule.js. Every row
          is tentative until an independent source confirms it; the label
          below disappears on its own once no row is tentative. */}
      <span id="schedule" style={{ position: 'relative', top: -120, display: 'block' }} aria-hidden="true" />
      <section id="schedule-2026-27" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2026-27 Season{FULL_SCHEDULE_2026_27.some((g) => g.tentative) ? ' · Tentative' : ''}</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Season <em>Schedule</em></h2>
          </div>
          <p className={styles.sectionSub}>
            {FULL_SCHEDULE_2026_27.some((g) => g.tentative)
              ? 'Tentative schedule from the coaching staff’s preliminary calendar. Dates, sites and opponents may change until confirmed by the school or MaxPreps. Times to be announced.'
              : 'Duals, tournaments and the postseason road for 2026-27.'}
          </p>
        </div>
        <table className={styles.scheduleTable}>
          <thead>
            <tr><th>Date</th><th>Opponent / Event</th><th>Team</th><th>Site</th><th>Type</th></tr>
          </thead>
          <tbody>
            {FULL_SCHEDULE_2026_27.map((g, i) => (
              <tr key={i}>
                <td data-label="Date">{g.date}</td>
                <td data-label="Opponent / Event">
                  {g.opponent}
                  {g.note ? <span style={{ display: 'block', fontSize: '0.85em', opacity: 0.75 }}>{g.note}</span> : null}
                  {g.location && !g.home ? <span style={{ display: 'block', fontSize: '0.85em', opacity: 0.75 }}>{g.location}</span> : null}
                </td>
                <td data-label="Team">{g.squad || '—'}</td>
                <td data-label="Site">{g.siteLabel}</td>
                <td className={styles.resultCell} data-label="Type">
                  {g.result ? `${g.result.win == null ? 'T' : g.result.win ? 'W' : 'L'} ${g.result.score}` : g.type}
                  {g.tentative ? <span style={{ display: 'block', fontSize: '0.8em', opacity: 0.7 }}>Tentative</span> : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section id="results" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2025-26 Season</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Results <em>&amp; Outlook</em></h2>
          </div>
          <p className={styles.sectionSub}>Coming off the program&rsquo;s first-ever back-to-back sectional championship. Here&rsquo;s the road that got them there — and what&rsquo;s next.</p>
        </div>

        <div className={styles.championBanner}>
          <div className={styles.championBannerNum}>33–29</div>
          <div>
            <div className={styles.championBannerTitle}>Back-to-Back North 2, Group 5 Sectional Champions</div>
            <div className={styles.championBannerBody}>
              Defended the sectional title with a 33-29 win over Union on Feb. 18, 2026, at home — the first repeat sectional championship in program history, and the fourth sectional title in Bridgewater-Raritan history overall.
            </div>
          </div>
        </div>

        <table className={styles.scheduleTable}>
          <thead>
            <tr><th>Date</th><th>Event</th><th>Result</th></tr>
          </thead>
          <tbody>
            {RESULTS_2025_26.map((g, i) => (
              <tr key={i} className={g.league ? styles.leagueRow : ''}>
                <td data-label="Date">{g.date}</td>
                <td data-label="Event">{g.event}</td>
                <td className={styles.resultCell} data-label="Result">{g.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className={styles.sampleCaption}>
          Seniors Trent Levash (6th, heavyweight) and Matt McCann (8th, 165 lbs) both medaled as juniors at the 2026 NJSIAA Individual State Tournament and lead the Panthers in 2026-27, aiming for a third straight sectional title.
          The tentative 2026-27 schedule is posted above; it will be confirmed against <a href="https://www.maxpreps.com/nj/bridgewater/bridgewater-raritan-panthers/wrestling/" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--bp-navy)' }}>MaxPreps</a> and the school as official dates are published.
        </p>
      </section>

      {/* ── In The News ──────────────────────────────────────────── */}
      <section id="news" style={{ background: 'var(--bp-paper-deep)', scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Coverage</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>In The <em>News</em></h2>
          </div>
          <p className={styles.sectionSub}>Real coverage of the team, the sectional title defense, and the wrestlers — from local press and the school itself.</p>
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
      <section id="roster" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>2026–27 Season</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Panther <em>Roster</em></h2>
          </div>
          <p className={styles.sectionSub}>
            {ROSTER.length} wrestlers — {ROSTER.filter((p) => p.team === 'Boys').length} boys and {ROSTER.filter((p) => p.team === 'Girls').length} girls — plus {STATISTICIANS.length} team statisticians, per {ROSTER_SOURCE}.{' '}
            {PORTRAIT_SLUGS.size > 0
              ? 'Underlined names have a Media Day portrait — tap to view. More are added as they’re edited.'
              : 'Media Day portraits (Dec 8–9) are linked here as they’re edited.'}
          </p>
        </div>
        <div className={styles.rosterFilterRow}>
          <select className={styles.rosterFilterSelect} value={rosterTeam} onChange={(e) => setRosterTeam(e.target.value)} aria-label="Filter roster by team">
            <option value="All">Boys &amp; Girls</option>
            {TEAMS.map((t) => <option key={t} value={t}>{t}</option>)}
            <option value="Statisticians">Statisticians</option>
          </select>
          {rosterTeam !== 'Statisticians' && (
            <select className={styles.rosterFilterSelect} value={rosterLevel} onChange={(e) => setRosterLevel(e.target.value)} aria-label="Filter roster by level">
              <option value="All">All Levels</option>
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          )}
          <select className={styles.rosterFilterSelect} value={rosterGrade} onChange={(e) => setRosterGrade(e.target.value)} aria-label="Filter roster by grade">
            <option value="All">All Grades</option>
            {GRADE_ORDER.map((g) => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        {/* Mobile fallback — table headers (sort buttons) are hidden below 640px. */}
        <select
          className={styles.rosterMobileSort}
          value={`${rosterSortKey}:${rosterSortDir}`}
          onChange={(e) => { const [k, d] = e.target.value.split(':'); setRosterSortKey(k); setRosterSortDir(d); }}
          aria-label="Sort roster"
        >
          {rosterTeam !== 'Statisticians' && <option value="level:asc">Sort: Level (Varsity first)</option>}
          <option value="last:asc">Sort: Name (A–Z)</option>
          <option value="last:desc">Sort: Name (Z–A)</option>
          <option value="grade:asc">Sort: Grade (Senior–Freshman)</option>
        </select>
        {(() => {
          const isStats = rosterTeam === 'Statisticians';
          const source = isStats ? STATISTICIANS : ROSTER;
          const filtered = source.filter((p) =>
            (isStats || rosterTeam === 'All' || p.team === rosterTeam) &&
            (isStats || rosterLevel === 'All' || p.level === rosterLevel) &&
            (rosterGrade === 'All' || p.grade === rosterGrade)
          );
          const sortKey = isStats && ['level', 'team'].includes(rosterSortKey) ? 'last' : rosterSortKey;
          const sorted = [...filtered].sort((a, b) => compareWrestlers(a, b, sortKey, rosterSortDir));
          const canTruncate = !isStats && rosterTeam === 'All' && rosterLevel === 'All' && rosterGrade === 'All' && sorted.length > ROSTER_PREVIEW_COUNT;
          const visible = canTruncate && !rosterExpanded ? sorted.slice(0, ROSTER_PREVIEW_COUNT) : sorted;
          const nameCell = (p) => (PORTRAIT_SLUGS.has(p.slug) ? (
            <button type="button" className={styles.rosterPortraitBtn} onClick={() => setPortraitLightbox(p)}>{p.first} {p.last}</button>
          ) : <>{p.first} {p.last}</>);
          return (
            <>
              <table className={`${styles.scheduleTable} ${styles.rosterTable}`}>
                <thead>
                  <tr>
                    <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('last')}>{isStats ? 'Name' : 'Wrestler'}{rosterSortArrow('last')}</button></th>
                    <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('grade')}>Grade{rosterSortArrow('grade')}</button></th>
                    {!isStats && <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('team')}>Team{rosterSortArrow('team')}</button></th>}
                    {!isStats && <th><button type="button" className={styles.sortBtn} onClick={() => handleRosterSort('level')}>Level{rosterSortArrow('level')}</button></th>}
                  </tr>
                </thead>
                <tbody>
                  {visible.map((p) => (
                    <tr key={p.slug} id={`roster-${p.slug}`}>
                      <td data-label={isStats ? 'Name' : 'Wrestler'}>{nameCell(p)}</td>
                      <td data-label="Grade">{p.grade}</td>
                      {!isStats && <td data-label="Team">{p.team}</td>}
                      {!isStats && <td data-label="Level">{p.level}</td>}
                    </tr>
                  ))}
                  {visible.length === 0 && (
                    <tr><td colSpan={4}>No one matches those filters.</td></tr>
                  )}
                </tbody>
              </table>
              {canTruncate && (
                <button type="button" className={styles.rosterExpandBtn} onClick={() => setRosterExpanded((v) => !v)}>
                  {rosterExpanded ? 'Show Fewer ↑' : `Show All ${sorted.length} Wrestlers ↓`}
                </button>
              )}
            </>
          );
        })()}
        <p className={styles.sampleCaption}>
          {rosterTeam === 'Statisticians'
            ? 'Team statisticians keep the books at duals and tournaments.'
            : 'Level is the coaching staff’s designation; lineups and weight classes are set through the season. Roster subject to change.'}
        </p>
        {portraitLightbox && (
          <Lightbox
            images={[{
              src: `/photos/wrestling-media-day/${portraitLightbox.slug}.jpg`,
              alt: `${portraitLightbox.first} ${portraitLightbox.last} — Media Day portrait, Bridgewater-Raritan Panther Wrestling, Zarcone Photography`,
            }]}
            currentIndex={0}
            onClose={() => setPortraitLightbox(null)}
            onPrev={() => {}}
            onNext={() => {}}
          />
        )}
      </section>

      {/* ── Featured Wrestler ─────────────────────────────────────── */}
      <section id="featured-wrestler" style={{ background: 'var(--bp-paper-deep)' }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Season Spotlight</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Featured <em>Wrestler</em></h2>
          </div>
          <p className={styles.sectionSub}>One athlete, one story — rotating weekly now that dual meets have begun.</p>
        </div>
        <div className={`${styles.spotlightWrap} ${FEATURED_WRESTLER.photo ? styles.spotlightWrapPhoto : ''}`}>
          {FEATURED_WRESTLER.photo ? (
            <Image
              className={styles.spotlightPhoto}
              src={FEATURED_WRESTLER.photo.src}
              alt={FEATURED_WRESTLER.photo.alt}
              width={FEATURED_WRESTLER.photo.width}
              height={FEATURED_WRESTLER.photo.height}
              sizes="(max-width: 700px) 90vw, 400px"
            />
          ) : (
            <div className={styles.spotlightBadge}>{FEATURED_WRESTLER.name.split(' ').map(n => n[0]).join('')}</div>
          )}
          <div>
            <div className={styles.spotlightName}>{FEATURED_WRESTLER.name}</div>
            <div className={styles.spotlightClass}>{FEATURED_WRESTLER.detail}</div>
            {FEATURED_WRESTLER.stats && (
              <div className={styles.spotlightStatsWrap}>
                <div className={styles.spotlightStatsLabel}>{FEATURED_WRESTLER.statsLabel}</div>
                <div className={styles.spotlightStats}>
                  {FEATURED_WRESTLER.stats.map(s => (
                    <div key={s.label} className={styles.spotlightStat}>
                      <span className={styles.spotlightStatNum}>{s.num}</span>
                      <span className={styles.spotlightStatLabel}>{s.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <p className={styles.spotlightBio}>{FEATURED_WRESTLER.bio}</p>
            <p className={styles.spotlightNote}>Spotlight rotates to a new wrestler each week once the season is underway.</p>
          </div>
        </div>
      </section>

      {/* ── Coaches ──────────────────────────────────────────────── */}
      <section id="coaches" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>Leadership</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Meet The <em>Coaches</em></h2>
          </div>
        </div>
        <div className={styles.coachGrid}>
          {COACHES.map((c, i) => (
            <div key={i} className={styles.coachCard}>
              <div className={styles.coachAvatar}>{c.name.split(' ').map(n => n[0]).join('')}</div>
              <div>
                <div className={styles.coachName}>{c.name}</div>
                <div className={styles.coachTitle}>{c.title}</div>
                <p className={styles.coachBio} style={{ marginBottom: c.philosophy ? undefined : 0 }}>{c.bio}</p>
                {c.philosophy && <p className={styles.coachBio} style={{ marginBottom: 0 }}>{c.philosophy}</p>}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Gallery Preview ─────────────────────────────────────── */}
      <section className={styles.gallery} id="gallery" style={{ scrollMarginTop: 120 }}>
        <div className={styles.sectionHead}>
          <div>
            <span className={styles.eyebrowRed}>On The Mat</span>
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Season <em>Gallery</em></h2>
          </div>
          <p className={styles.sectionSub}>Match action from Panther Wrestling, shot by Zarcone Photography.</p>
        </div>

        <div className={styles.seasonPills}>
          {SEASONS.map((s, i) => (
            s.status === 'live' ? (
              <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className={`${styles.seasonPill} ${styles.seasonPillActive}`}>{s.label} — Live</a>
            ) : (
              <span key={i} className={`${styles.seasonPill} ${styles.seasonPillPending}`}>{s.label} — Pending</span>
            )
          ))}
          <span className={`${styles.seasonPill} ${styles.seasonPillPending}`}>2026–27 Meets — Added As Posted</span>
        </div>

        <div className={styles.noticeBar}>
          <span className={styles.noticeDot} />
          Looking for a specific meet? The full <a href={SEASON_GALLERY_URL} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>2025–26 season gallery</a> is live now. 2026-27 season galleries post here after each meet.
        </div>

        <GalleryAlertSignup
          team="Wrestling"
          source="BRHS Panther Wrestling — Gallery Alert"
          colors={{
            accent: 'var(--bp-navy)',
            accentDark: 'var(--bp-navy-deep)',
            text: 'var(--bp-navy-deep)',
            textSoft: 'var(--bp-navy-soft)',
            bg: 'var(--bp-white)',
            border: 'var(--bp-navy)',
            btnText: 'var(--bp-white)',
          }}
        />

        <div className={styles.galleryFooter} style={{ marginTop: 0, marginBottom: 36, justifyContent: 'flex-start', gap: 14 }}>
          <a href={SEASON_GALLERY_URL} target="_blank" rel="noopener noreferrer" className={styles.btnRed}>Browse 2025–26 Season Gallery</a>
        </div>

        <div className={styles.masonry}>
          {PHOTOS.map((photo, i) => (
            <div key={i} className={styles.tile} onClick={() => setLbIndex(i)}>
              <Image
                src={photo.src}
                alt="Bridgewater-Raritan Panther Wrestling — Zarcone Photography, New Jersey"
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
            images={PHOTOS.map(p => ({ src: p.src, alt: 'Bridgewater-Raritan Panther Wrestling — Zarcone Photography, New Jersey' }))}
            currentIndex={lbIndex}
            onClose={() => setLbIndex(null)}
            onPrev={() => setLbIndex((lbIndex - 1 + PHOTOS.length) % PHOTOS.length)}
            onNext={() => setLbIndex((lbIndex + 1) % PHOTOS.length)}
          />
        )}
      </section>

      {/* ── Built Different campaign banner ─────────────────────── */}
      <section className={styles.campaignBanner}>
        <Image src="/photos/BRHSWrestling2026-2027FBCOVER_C.png" alt="BRHS Panther Wrestling — Built Different, 2026-27 campaign graphic" width={1942} height={809} sizes="100vw" />
        <div className={styles.campaignBar}>
          <span className={styles.eyebrowLight}>2026-27 Campaign Graphic</span>
          <span className={styles.eyebrowLight} style={{ opacity: 0.6 }}>Designed by Zarcone Photography</span>
        </div>
      </section>

      {/* ── Partnership ─────────────────────────────────────────── */}
      <section className={styles.partnership}>
        <div className={styles.logoBlock}>
          <Image src="/photos/BRHSWrestling2026-2027FBProfile_C_transparent.png" alt="BRHS Panther Wrestling — Built Different, 2026-27" width={1568} height={1568} sizes="220px" style={{ width: '100%', height: 'auto' }} />
          <span className={styles.sponsorTag}>Official Partner · 2026-27 Season</span>
        </div>
        <div className={styles.partnershipBody}>
          <span className={styles.eyebrowRed}>Proud Partnership</span>
          <p style={{ marginTop: 18 }}>
            Zarcone Photography is the <strong>official photography and social media graphics partner</strong> of BRHS Panther Wrestling for the 2026-27 season —
            full dual meet and tournament coverage, season kickoff portraits, and the campaign graphics (including the &ldquo;Built Different&rdquo; series) that run across the program&rsquo;s social channels all year.
          </p>
          <p>
            This builds on a growing partnership across Bridgewater-Raritan athletics, including an ongoing role as the official media partner of{' '}
            <Link href="/brhs-panther-football">BRHS Panther Football</Link> and <Link href="/brhs-panther-volleyball">BRHS Panther Girls Volleyball</Link> — the same <Link href="/sports-photographer-nj">sports photographer NJ</Link>, with 30+ years of photography experience. The goal is the same across every program: professional photography, real storytelling, and a visual record worth keeping. Athletic directors and booster clubs can see how a <Link href="/schools-athletic-programs-nj">school sports media partnership</Link> works.
          </p>
          <p>
            Coming off a season that saw the program defend its North 2, Group 5 sectional title for the first time in school history and send two wrestlers to the state medal stand, there&rsquo;s real momentum heading into 2026-27.
          </p>
          <div className={styles.partnershipStats}>
            <div><div className={styles.statNum}>30+</div><div className={styles.statLabel}>Years Experience</div></div>
            <div><div className={styles.statNum}>2x</div><div className={styles.statLabel}>Back-to-Back Sectional Champs</div></div>
            <div><div className={styles.statNum}>2</div><div className={styles.statLabel}>2026 State Medalists</div></div>
          </div>
        </div>
      </section>

      {/* ── Trust note (real Coach Murphy quote) ─────────────────── */}
      <section className={styles.trustNote}>
        <span className={styles.eyebrowRed}>What The Program &amp; Families Say</span>
        <div className={styles.pullQuote}>
          <p className={styles.pullQuoteText}>
            &ldquo;The quality of his photography and graphic design work has taken BRHS Wrestling&rsquo;s social media presence to another level — his graphics consistently look sharp, professional, and engaging.&rdquo;
          </p>
          <cite className={styles.pullQuoteCite}>— Kyle Murphy, Head Wrestling Coach, BRHS</cite>
        </div>
        <div className={styles.familyQuotes}>
          {FAMILY_QUOTES.map(q => (
            <figure key={q.name} className={styles.familyQuote}>
              <div className={styles.familyStars} aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className={styles.familyQuoteText}>&ldquo;{q.text}&rdquo;</blockquote>
              <figcaption className={styles.familyQuoteCite}>
                <span>{q.name}</span>
                {q.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <a href="https://g.page/r/Ca6PJ5ScxSapEAI/review" target="_blank" rel="noopener noreferrer" className={styles.familyQuotesLink}>
          4.9 ★ on Google · Read all reviews &rarr;
        </a>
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
            <h2 className={styles.sectionH2} style={{ marginTop: 12 }}>Let&rsquo;s Talk <em>Panther Wrestling</em></h2>
          </div>
        </div>
        <div className={styles.contactWrap}>
          <div>
            <p style={{ color: 'var(--bp-navy-soft)', fontSize: 16, lineHeight: 1.8 }}>
              Questions about ordering photos, booking season kickoff, reserving Senior Night coverage, or hiring Zarcone Photography privately —
              send a message and we&rsquo;ll respond within 24 hours.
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
              <label htmlFor="athleteName">Wrestler Name</label>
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
                <option>Season Kickoff</option>
                <option>Team Photography</option>
                <option>Event Coverage</option>
                <option>Other</option>
              </select>
            </div>
            <div className={`${styles.field} ${styles.formFull}`}>
              <label htmlFor="message">Message</label>
              <textarea id="message" required value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
            </div>
            {status === 'success' && <p className={styles.formSuccess}>Thanks — your message is in. We&rsquo;ll respond within 24 hours.</p>}
            {status === 'error' && <p className={styles.formError}>Something went wrong. Please try again or email info@zarconephotography.com directly.</p>}
            <button type="submit" className={`${styles.btnRed} ${styles.submitBtn}`} disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending…' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      {/* ── Social ───────────────────────────────────────────────── */}
      <section className={styles.socialWrap}>
        <div>
          <span className={styles.eyebrowLight}>Follow Along All Season</span>
          <div className={styles.socialLinks} style={{ marginTop: 20 }}>
            <a href="https://instagram.com/zarconephotography" target="_blank" rel="noopener noreferrer">Instagram →</a>
            <a href="https://facebook.com/zarconephotography" target="_blank" rel="noopener noreferrer">Facebook →</a>
            <Link href="/">zarconephotography.com →</Link>
          </div>
        </div>
        <div className={styles.qrBlock}>
          <Image src="/assets/qr-brhs-panther-wrestling.png" alt="QR code to this page" width={410} height={410} style={{ width: 120, height: 120 }} />
          <span>Scan to Return Here</span>
        </div>
      </section>

      {/* ── Persistent CTA — photos are always one click away ────── */}
      <a href={LATEST_GALLERY_URL} target="_blank" rel="noopener noreferrer" className={styles.floatCta}>
        <span className={styles.floatCtaLong}>View Latest Photos</span>
        <span className={styles.floatCtaShort}>Photos</span>
      </a>
    </div>
  );
}
