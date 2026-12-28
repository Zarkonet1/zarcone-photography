'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { EVENTS } from '@/lib/events';
import { SCHEDULE_2026 as FOOTBALL_SCHEDULE } from '@/lib/footballSchedule';
import { FULL_SCHEDULE_2026_27 as WRESTLING_SCHEDULE } from '@/lib/wrestlingSchedule';
import { SCHEDULE_2026 as VOLLEYBALL_SCHEDULE } from '@/lib/volleyballSchedule';
import { SCHEDULE_2026_27 as GIRLS_BASKETBALL_SCHEDULE, countedGames as girlsBasketballCounted } from '@/lib/girlsBasketballSchedule';
import { getNextMatch, getNextGame } from '@/lib/teamSchedule';
import styles from './AnnouncementBar.module.css';

// Zarcone Photography Main banner — the sitewide default (mini sessions,
// charity events, etc.) — is just EVENTS.filter(upcoming) at the bottom of
// this component, unchanged from before. Don't touch that path.
//
// On a team hub page, the bar instead narrows to that team's own content —
// its Media/Kickoff Day event (if tagged in lib/events.js) plus a derived
// Season Opener/Next Game-or-Match — instead of cycling in sitewide promos
// that don't belong on a team page. To give another team page the same
// treatment, add one entry below; nothing else needs to change.
const TEAM_BANNERS = [
  {
    pathPrefix: '/brhs-panther-football',
    team: 'football',
    schedule: FOOTBALL_SCHEDULE,
    scheduleHref: '/brhs-panther-football#schedule',
    nextLabel: 'Next Game',
  },
  {
    pathPrefix: '/brhs-panther-wrestling',
    team: 'wrestling',
    schedule: WRESTLING_SCHEDULE,
    scheduleHref: '/brhs-panther-wrestling#schedule',
    nextLabel: 'Next Match',
    // WRESTLING_SCHEDULE (lib/wrestlingSchedule.js) is empty as of this
    // writing — MaxPreps hasn't published 2026-27 dual dates yet — so until
    // it fills in, this banner shows only wrestling-tagged EVENTS entries
    // (currently none) and may render nothing at all on that page. Expected,
    // not a bug; same honesty-over-fake-content call as the football
    // standings table. Add wrestling dates to that file, or a
    // `team: 'wrestling'` event to lib/events.js, and it activates on its own.
  },
  {
    pathPrefix: '/brhs-panther-volleyball',
    team: 'volleyball',
    schedule: VOLLEYBALL_SCHEDULE,
    scheduleHref: '/brhs-panther-volleyball#schedule',
    nextLabel: 'Next Match',
  },
  {
    // Added 2026-10-27. Schedule is empty until 2026-27 dates publish, so
    // this banner renders nothing on that page until then (same as
    // wrestling's note above). Canceled games are filtered out.
    pathPrefix: '/brhs-panther-girls-basketball',
    team: 'girls-basketball',
    schedule: girlsBasketballCounted(GIRLS_BASKETBALL_SCHEDULE),
    scheduleHref: '/brhs-panther-girls-basketball#schedule',
    nextLabel: 'Next Game',
  },
];

function getTeamBannerItems(config) {
  const items = EVENTS
    .filter((e) => e.status === 'upcoming' && e.team === config.team)
    .map((e) => ({ title: e.title, date: e.date, href: e.link?.startsWith('/') ? e.link : '/news' }));

  // Derived from the same schedule the team page itself reads — don't
  // hand-type a duplicate "Next Game/Match" entry in lib/events.js, that's
  // exactly the kind of duplication that goes stale (see
  // lib/footballSchedule.js / lib/wrestlingSchedule.js).
  const nextDate = getNextMatch(config.schedule, null);
  if (nextDate) {
    const seasonUnderway = config.schedule.some((g) => g.result);
    items.push({
      title: (seasonUnderway ? config.nextLabel : 'Season Opener') + (getNextGame(config.schedule)?.tentative ? ' (Tentative)' : ''),
      date: nextDate,
      href: config.scheduleHref,
    });
  }
  return items;
}

export default function AnnouncementBar() {
  const pathname = usePathname();
  const activeBanner = TEAM_BANNERS.find((b) => pathname?.startsWith(b.pathPrefix));
  const upcoming = activeBanner ? getTeamBannerItems(activeBanner) : EVENTS.filter(e => e.status === 'upcoming');
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  // Reset the cycle position whenever the active banner swaps (e.g.
  // navigating between the football page, the wrestling page, and
  // everywhere else) so idx never points past the new list's end.
  useEffect(() => {
    setIdx(0);
  }, [activeBanner?.team]);

  useEffect(() => {
    if (upcoming.length <= 1) return;
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(i => (i + 1) % upcoming.length);
        setVisible(true);
      }, 500);
    }, 4000);
    return () => clearInterval(t);
  }, [upcoming.length]);

  // The Government Practice page and Prospect Trigger pages (/high_school/
  // ...) are both deliberately kept free of consumer promotional content
  // (mini sessions, seasonal events) — it undercuts the "quiet competence"
  // / "standalone concept page" positioning each is built around. Hook
  // order is preserved: this check runs after all hooks.
  if (
    upcoming.length === 0 ||
    pathname?.startsWith('/government-contracting') ||
    pathname?.startsWith('/high_school') ||
    // Mahwah Thunderbirds Football Hub (2026-08-27) — same "no consumer
    // promo content" posture as the Prospect Trigger pages above; it isn't
    // in TEAM_BANNERS since Zarcone doesn't have a real Mahwah season to
    // narrow content to yet.
    pathname?.startsWith('/mahwah-thunderbirds-football') ||
    // HarvestFest QR landing page (2026-09-18) — full chrome suppression,
    // same posture as the Prospect Trigger / Mahwah pages above.
    pathname?.startsWith('/harvestfest')
  ) return null;

  const event = upcoming[idx] || upcoming[0];
  // Compact date for narrow screens ("Sun, Dec 6"). Only sitewide EVENTS
  // carry dateISO; team-banner dates are already short strings. Noon local
  // keeps server (UTC) and browser (ET) on the same calendar day.
  const shortDate = event.bannerShort || (event.dateISO
    ? new Date(`${event.dateISO}T12:00:00`).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
    : null);

  // Optional per-event banner overrides (lib/events.js): bannerTitle,
  // bannerDetail (replaces the long date), bannerShort (mobile date),
  // bannerCta, bannerHref. An external bannerHref (e.g. a sign-up page)
  // opens in a new tab; everything else keeps the internal /news routing.
  const href = event.bannerHref || event.href || '/news';
  const external = /^https?:\/\//.test(href);
  const content = (
    <>
      <span className={styles.label}>Upcoming</span>
      <span className={styles.divider}>·</span>
      <span className={styles.title}>{event.bannerTitle || event.title}</span>
      <span className={styles.divider}>·</span>
      <span className={`${styles.date} ${shortDate ? styles.hasShort : ''}`}>
        <span className={styles.dateLong}>
          {Array.isArray(event.bannerDetail)
            ? event.bannerDetail.map((seg, i) => (
                <span key={i} className={i >= 2 ? styles.segExtra : undefined}>{i > 0 ? ' · ' : ''}{seg}</span>
              ))
            : (event.bannerDetail || event.date)}
        </span>
        {shortDate && <span className={styles.dateShort}>{shortDate}</span>}
      </span>
      {event.bannerCta && (
        <span className={styles.cta}>
          <span className={styles.ctaLong}>{event.bannerCta}</span>
          <span className={styles.ctaShort}>{event.bannerCtaShort || event.bannerCta}</span>
        </span>
      )}
      <span className={styles.arrow}>→</span>
    </>
  );
  const cls = `${styles.inner} ${visible ? styles.show : styles.hide}`;

  return (
    <div className={styles.bar}>
      {external ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{content}</a>
      ) : (
        <Link href={href} className={cls}>{content}</Link>
      )}
    </div>
  );
}
