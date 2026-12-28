'use client';

// Sponsor wall for team hubs (built for wrestling, 2026-12-27). Data comes in
// as props (see lib/sponsors.js), so another hub can reuse it with its own
// list. Renders nothing when there are no sponsors and no family supporters.
//
// The root is a <div role="region">, not a <section>: the wrestling page
// styles every `.wrap section` with its own large padding.
import Image from 'next/image';
import styles from './SponsorWall.module.css';

// Own GA4 event rather than TrackedCta: TrackedCta also records the "last CTA"
// that the thank-you page credits a lead to, and a click out to a sponsor must
// not take credit for a Zarcone Photography inquiry.
function trackSponsorClick(sponsor, linkType) {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', 'sponsor_click', {
        sponsor_id: sponsor.id,
        sponsor_link: linkType,
        page_path: window.location.pathname,
        transport_type: 'beacon',
      });
    }
  } catch (e) {
    /* never block navigation */
  }
}

function SponsorLink({ sponsor, type, href, className, children }) {
  const external = /^https:\/\//.test(href);
  return (
    <a
      href={href}
      className={className}
      onClick={() => trackSponsorClick(sponsor, type)}
      {...(external ? { target: '_blank', rel: 'noopener sponsored' } : {})}
    >
      {children}
    </a>
  );
}

const telHref = (phone) => `tel:+1${phone.replace(/\D/g, '')}`;

function Logo({ sponsor, sizes }) {
  const { src, width, height, alt, bg } = sponsor.logo;
  return (
    <div className={styles.logo} style={{ background: bg }}>
      <Image src={src} alt={alt} width={width} height={height} sizes={sizes} />
    </div>
  );
}

function FeatureCard({ sponsor: s }) {
  return (
    <article className={styles.feature}>
      <Logo sponsor={s} sizes="208px" />
      <div className={styles.featureMain}>
        <h3 className={styles.featureName}>{s.name}</h3>
        <p className={styles.featureLine}>{s.line}</p>
        <SponsorLink sponsor={s} type="website" href={s.website.url} className={styles.visit}>
          Visit {s.website.label} →
        </SponsorLink>
      </div>
      <div className={styles.contact}>
        {s.address && (
          <SponsorLink sponsor={s} type="map" href={s.address.mapUrl} className={styles.link}>
            {s.address.lines.map((l) => <span key={l} className={styles.addressLine}>{l}</span>)}
          </SponsorLink>
        )}
        {s.phone && <SponsorLink sponsor={s} type="phone" href={telHref(s.phone)} className={styles.link}>{s.phone}</SponsorLink>}
        {s.email && <SponsorLink sponsor={s} type="email" href={`mailto:${s.email}`} className={styles.link}>{s.email}</SponsorLink>}
        {(s.instagram || s.facebook) && (
          <div className={styles.social}>
            {s.instagram && <SponsorLink sponsor={s} type="instagram" href={s.instagram} className={styles.link}>Instagram</SponsorLink>}
            {s.facebook && <SponsorLink sponsor={s} type="facebook" href={s.facebook} className={styles.link}>Facebook</SponsorLink>}
          </div>
        )}
      </div>
    </article>
  );
}

function GridCard({ sponsor: s }) {
  return (
    <article className={styles.card}>
      <Logo sponsor={s} sizes="260px" />
      <div className={styles.cardBody}>
        <h3 className={styles.cardName}>{s.name}</h3>
        <p className={styles.cardLine}>{s.line}</p>
        <div className={styles.cardLinks}>
          <SponsorLink sponsor={s} type="website" href={s.website.url} className={styles.link}>{s.website.label} →</SponsorLink>
          {s.phone && <SponsorLink sponsor={s} type="phone" href={telHref(s.phone)} className={styles.link}>{s.phone}</SponsorLink>}
        </div>
      </div>
    </article>
  );
}

export default function SponsorWall({
  sponsors = [],
  families = [],
  heading = 'Our Sponsors',
  intro,
  familyHeading = 'Family Supporters',
}) {
  if (sponsors.length === 0 && families.length === 0) return null;
  return (
    <div id="sponsors" role="region" aria-labelledby="sponsors-heading" className={styles.wrap}>
      <h2 id="sponsors-heading" className={styles.heading}>{heading}</h2>
      {intro && <p className={styles.intro}>{intro}</p>}
      {sponsors.length === 1 && <FeatureCard sponsor={sponsors[0]} />}
      {sponsors.length > 1 && (
        <div className={styles.grid}>
          {sponsors.map((s) => <GridCard key={s.id} sponsor={s} />)}
        </div>
      )}
      {families.length > 0 && (
        <div className={styles.families}>
          <h3 className={styles.familyHeading}>{familyHeading}</h3>
          <p className={styles.familyNames}>{families.join(' · ')}</p>
        </div>
      )}
    </div>
  );
}
