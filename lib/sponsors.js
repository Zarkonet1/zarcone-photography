// BRHS Wrestling sponsor wall (2026-12-27). Rendered by
// components/team-dashboard/SponsorWall.jsx on /brhs-panther-wrestling#sponsors.
//
// To add a sponsor: put the logo in public/photos/sponsors/ and add one entry
// to WRESTLING_SPONSORS. One sponsor renders as a wide feature card; two or
// more render as equal-size cards, in list order. Never rank by size.
// tests/sponsors.test.mjs checks every entry, so a bad edit stops the deploy.
//
// Entry fields:
//   id        lowercase-with-hyphens; also the name used in GA4 reports, so
//             don't change it mid-season
//   name      as the sponsor writes it
//   line      one short line, about 12 words
//   logo      { src, width, height, alt, bg } — bg is the color behind the
//             logo: dark for a white logo, light for a dark one
//   website   { url, label }
//   Optional: address { lines: [], mapUrl }, phone, email, instagram, facebook
//
// Spotted Leaf email is left off on purpose: Erika's note, the link behind it
// and the shop's own site give three different addresses. Once confirmed, add
// email: '...' to the entry and it shows under the phone number.
export const WRESTLING_SPONSORS = [
  {
    id: 'spotted-leaf',
    name: 'Spotted Leaf Plant Co.',
    line: 'Come build terrariums and bonsai with us!',
    logo: {
      src: '/photos/sponsors/spotted-leaf.png',
      width: 600,
      height: 599,
      alt: 'Spotted Leaf Plant Company logo',
      bg: '#000000',
    },
    website: { url: 'https://www.spottedleaf.co', label: 'spottedleaf.co' },
    address: {
      lines: ['46 East Main St.', 'Somerville, NJ 08876'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Spotted+Leaf+Plant+Company%2C+46+East+Main+St%2C+Somerville%2C+NJ+08876',
    },
    phone: '908-333-7559',
    instagram: 'https://www.instagram.com/spottedleafco',
    facebook: 'https://www.facebook.com/spottedleafco',
  },
];

// Wrestling families thanked by name, exactly as they want it shown,
// e.g. ['The Smith Family']. The heading stays hidden while this is empty.
export const WRESTLING_FAMILY_SUPPORTERS = [];
