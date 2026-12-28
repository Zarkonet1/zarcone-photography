// BRHS Wrestling sponsor wall (2026-12-27). Rendered by
// components/team-dashboard/SponsorWall.jsx on /brhs-panther-wrestling#sponsors.
//
// To add a sponsor: put the logo in public/photos/sponsors/ and add one entry
// to WRESTLING_SPONSORS. Up to three sponsors render as same-size wide
// cards with full contact details; four or more switch to a grid of same-size
// smaller cards. Always in list order. Never rank by size.
// tests/sponsors.test.mjs checks every entry, so a bad edit stops the deploy.
//
// Entry fields:
//   id        lowercase-with-hyphens; also the name used in GA4 reports, so
//             don't change it mid-season
//   name      as the sponsor writes it
//   line      one short line, about 12 words
//   logo      { src, width, height, alt, bg } — bg is the color behind the
//             logo: dark for a white logo, light for a dark one. Add
//             fill: true for square artwork with its own background, so it
//             fills the panel edge to edge
//   website   { url, label }
//   Optional: address { lines: [], mapUrl }, phone, officePhone, email,
//             instagram, facebook. officePhone shows labeled "office"; NJ
//             real estate ads need it next to an agent's own number or email
//             (N.J.A.C. 11:5-6.1(d)).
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
    email: 'spottedleafco@gmail.com', // confirmed by Tom 2026-12-28
    instagram: 'https://www.instagram.com/spottedleafco',
    facebook: 'https://www.facebook.com/spottedleafco',
  },
  {
    id: 'scott-hobbs',
    name: 'Scott Hobbs',
    line: 'Sales Associate, Coldwell Banker Realty',
    logo: {
      src: '/photos/sponsors/scott-hobbs.jpg',
      width: 1000,
      height: 1000,
      alt: 'Scott Hobbs, Coldwell Banker Realty',
      bg: '#000000',
      fill: true,
    },
    website: { url: 'https://hobbshomegroup.com', label: 'hobbshomegroup.com' },
    address: {
      lines: ['The Hills Village Center', '442 Route 202/206', 'Bedminster, NJ 07921'],
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Coldwell+Banker+Realty%2C+442+Route+202%2F206%2C+Bedminster%2C+NJ+07921',
    },
    phone: '908-295-9097',
    officePhone: '908-658-9000', // Bedminster/Bridgewater office, from coldwellbankerhomes.com
    email: 'scott.hobbs@cbmoves.com',
    instagram: 'https://www.instagram.com/scotthobbsrealtor',
    facebook: 'https://www.facebook.com/scott.hobbs.73',
  },
];

// Wrestling families thanked by name, exactly as they want it shown,
// e.g. ['The Smith Family']. The heading stays hidden while this is empty.
export const WRESTLING_FAMILY_SUPPORTERS = [];
