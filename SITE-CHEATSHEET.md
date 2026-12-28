# Zarcone Photography — Site Cheat Sheet

A quick reference for every common content task. After any edit, deploy with the three commands at the bottom.

---

## Deploy (always the same three commands)

```bash
cd ~/Claude/Projects/ZP\ Web\ Redsign/zarcone-next
git add -A
git commit -m "describe what you changed"
git push
```
Vercel auto-deploys in ~2 minutes after push.

**Batch before you push.** Make all your changes — copy edits, image swaps, layout tweaks — then deploy once. Rapid back-to-back deploys (7+ in 2 hours) cause Next.js "Server Action skew" errors for anyone who has the site open in a browser tab at the moment of redeploy. One push per work session keeps things clean.

---

## Add a Photo to a Gallery (Sports / Portraits / Design)

**Drop the photo** into `~/Claude/Projects/ZP Web Redsign/zarcone-next/public/photos/`

**Then open the gallery file** and add a line to the `PHOTOS` array:

| Gallery | File |
|---------|------|
| Sports | `app/sports/page.jsx` |
| Portraits | `app/portraits/page.jsx` |
| Design | `app/design/page.jsx` |

**Format:**
```js
{ src: '/photos/your-filename.jpg', category: 'Wrestling', size: 'half' },
```
- `category` must match one of the filter buttons at the top of the file
- `size`: `'half'` (normal) or `'wide'` (spans full width)

**Sports categories:** Football, Wrestling, Lacrosse, Softball, Basketball, Gymnastics, Baseball, Soccer, Track, Other

**Portrait categories:** Individual, Family, Senior, Headshot

---

## Edit the Events Gallery Page

The Events gallery (`app/events/page.jsx`) uses **showcase cards** — not a photo grid. Each card has a title, description, category, and 1–2 photos.

**Card structure:**
```js
{
  category: 'Music',                      // which filter tab it appears under
  title: 'Your Event Title',
  desc: 'Short description paragraph.',
  images: ['/photos/photo.jpg'],          // one photo
  layout: 'single',
},
// — or with two photos —
{
  category: 'Prom',
  title: 'BRHS Prom 2026',
  desc: '...',
  images: ['/photos/left.jpg', '/photos/right.jpg'],
  layout: 'double',
  reverse: true,   // optional: flips image/text sides
},
```

**To change a photo:** find the card by title, update the path inside `images: []`

**To add a card:** copy a block, paste it in the array, fill in all fields

**To remove a card:** delete the entire `{ ... }` block

**To reorder:** move blocks up/down — top of array = appears first on page

**Available categories:** `Music`, `Prom`, `Celebration`, `Events`
(To add a new category, also add it to the `CATEGORIES` array at the top of the file)

---

## Remove a Photo from a Gallery

Open the gallery file (see table above), find the line with that filename, and delete it. Deploy.

---

## Add a Weekly Pic-Time Gallery (BRHS Football)

Tom posts one Pic-Time gallery per week (Media Day, then one per game) — see `lib/footballGalleries.js`.

**Open `lib/footballGalleries.js`** and add one entry to the `GALLERIES_2026` array:

```js
{
  id: 'week-2-hillsborough',    // short, unique, kebab-case — only matters if page copy needs to link this specific gallery by name (like the Media Day roster note)
  label: 'vs. Hillsborough',    // shown on the site: season-gallery pills + the "Latest Gallery" stat
  date: '2026-09-11',           // game date — controls which gallery counts as "latest" (most recent wins)
  href: 'https://galleries.zarconephotography.com/client/your-gallery-slug',
},
```

That's the whole change. `app/brhs-panther-football/page.jsx` reads this array automatically — don't hand-edit the football page for a new gallery, and don't touch `GALLERY_URL` or `SEASON_GALLERY_URL` at the top of that file (those are the generic Pic-Time studio link and the archived 2025–26 SmugMug season gallery, unrelated to weekly galleries).

Deploy with the three commands at the top.

---

## Add a Media Day Player Portrait (BRHS Football Roster)

Clicking a jersey number in the roster table opens that player's Media Day portrait in a lightbox — but only for players with a portrait on file. See `PORTRAIT_NUMBERS` near the top of `app/brhs-panther-football/page.jsx`.

**File location:** `public/photos/media-day-portraits/{number}.jpg` — named by jersey number exactly as it appears in `ROSTER_RAW_2026` (no leading zeros, e.g. `74.jpg` not `074.jpg`). Tom exports from Lightroom and drops files directly into that folder.

**To make a new portrait clickable:** add its jersey number to the `PORTRAIT_NUMBERS` set in `page.jsx`:
```js
const PORTRAIT_NUMBERS = new Set([2, 4, 27, 55, 79, 90]);
```
That's the only code change needed — the roster table reads this set automatically. A number NOT in this set just renders as plain text (no click), even if a file happens to exist for it — the file must exist AND the number must be added here.

**Why a manual list instead of just checking the folder:** this page is a client component, so it can't read the filesystem to auto-detect which files exist. Checking on every page load would also mean ~60 failed image requests for players who don't have a portrait yet, which is wasted bandwidth on a page real people visit.

Deploy with the three commands at the top.

---

## Change the Homepage Hero Rotation

Open `app/page.jsx`. Find `HERO_PHOTOS` near the top:

```js
const HERO_PHOTOS = [
  '/photos/i-s7zBdzk-hero.jpg',      // football
  '/photos/chloe-portrait-hero.jpg',  // portrait
  ...
];
```

- **Add a photo:** drop a 1920×1080 jpg in `/public/photos/` and add its path to the array
- **Remove a photo:** delete that line
- **Reorder:** move lines up or down — top of array = first slide

> Hero photos should be 1920×1080 (16:9). Ask Claude to crop and process any new ones.

---

## Change the Discipline Card Covers (Sports / Portraits / Events / Design)

Open `app/page.jsx`. Find the `DISCIPLINES` array. Each card has an `img` field:

```js
{ num: '01', slug: 'sports',    title: 'Sports',    img: '/photos/your-photo.jpg' },
{ num: '02', slug: 'portraits', title: 'Portraits', img: '/photos/your-photo.jpg' },
{ num: '03', slug: 'events',    title: 'Events',    img: '/photos/your-photo.jpg' },
{ num: '04', slug: 'design',    title: 'Design',    img: '/photos/your-photo.jpg' },
```

Change the `img` path to any photo in `/public/photos/`.

---

## Change the Selected Work Grid (Homepage)

Open `app/page.jsx`. Find `WORK_GRID`:

```js
const WORK_GRID = [
  { src: '/photos/photo1.jpg', tall: true },  // slot 1 — tall
  { src: '/photos/photo2.jpg' },               // slot 2
  { src: '/photos/photo3.jpg', tall: true },  // slot 3 — tall
  { src: '/photos/photo4.jpg' },               // slot 4
  { src: '/photos/photo5.jpg' },               // slot 5
];
```

Replace any `src` path. Slots 1 and 3 are taller — portrait-oriented photos work best there.

> Ask Claude to rebuild the visual picker tool anytime to browse and choose photos.

---

## Add or Edit an Upcoming Event

**One file controls everything** — the announcement bar AND the News page both pull from:

`lib/events.js`

```js
{
  title:       'Event Name',
  badge:       'Mini Sessions',        // small tag on the image
  date:        'July 3, 2026',         // human-readable, shown on the page
  dateISO:     '2026-07-03',           // YYYY-MM-DD, drives upcoming/past — keep in sync with `date`
  location:    'Venue · City, NJ',
  description: 'Short paragraph...',
  image:       '/photos/filename.jpg',
  link:        'https://booking-url.com',
  linkLabel:   'Book Your Spot',
},
```

- **Add event:** copy the block above, fill in details, add to the array
- **Move to past:** nothing to do — as of 2026-07-25, `status` is computed automatically from `dateISO`. An event shows as upcoming through the end of its own day and flips to past the next day, on its own, on every page load. Don't add a `status` field by hand.
- **Remove:** delete the block entirely

---

## Add a "From the Studio" Charity Blurb

Open `app/news/page.jsx`. Find the `NOTES` array near the top:

```js
const NOTES = [
  {
    title: 'Event Name',
    date:  'March 2026',
    body:  'Short paragraph about what happened and why it mattered.',
  },
];
```

Add as many entries as you like. They appear as text cards below the events section.

---

## Add a Blog Post

1. Create a new `.md` file in `posts/` — e.g. `posts/my-new-post.md`
2. Start the file with this frontmatter:

```markdown
---
title: Your Post Title
date: 2026-06-10
excerpt: One sentence that shows under the post card.
category: Behind the Scenes
coverImage: /photos/your-cover-photo.jpg
---

Your post content goes here. Write in plain markdown.
```

3. Save and deploy. The post appears automatically on `/blog`.

> **Tip:** Use Format → Make Plain Text (⇧⌘T) in TextEdit before saving as `.md` to prevent macOS from adding `.txt`.

---

## Change the About Page Photos

Open `app/about/page.jsx`:

- **Hero photo** (approachable headshot): find `url('/photos/tz-headshot-studio.jpg')` — replace filename
- **Pullquote break** (dramatic B&W): find `url('/photos/tom-portrait.jpg')` — replace filename
- **Contact section** (on a shoot): find `url('/photos/tz-shoot-portrait.jpg')` — replace filename

---

## Git Lock File Error

If you see `fatal: Unable to create ...HEAD.lock` run:

```bash
rm -f .git/HEAD.lock .git/index.lock
```

Then retry your git command.

---

## Update SEO Metadata for a Page

Every page/section has its own metadata in its `layout.jsx` (or `page.jsx` for the SEO landing pages). The root defaults live in `app/layout.jsx`.

**To change a page title, description, or OG image**, open the relevant layout file and edit the `metadata` export:

```js
export const metadata = {
  title: 'Page Title | Zarcone Photography',
  description: 'Page description...',
  openGraph: {
    title: 'Page Title | Zarcone Photography',
    description: 'Page description...',
    url: 'https://zarconephotography.com/page-slug',
    images: [
      {
        url: 'https://zarconephotography.com/photos/your-image.jpg',
        width: 1200,
        height: 800,
        alt: 'Descriptive alt text',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['https://zarconephotography.com/photos/your-image.jpg'],
  },
};
```

**Key rule:** always keep `og:title` and `<title>` in sync.

**robots.txt** lives at `public/robots.txt` — do not delete it; it tells Google where the sitemap is.

**JSON-LD schema** (LocalBusiness) lives in `app/layout.jsx` — includes phone, email, social links, services, and geo coordinates.

---

## Common File Map

| What | File |
|------|------|
| Homepage | `app/page.jsx` |
| Sports gallery | `app/sports/page.jsx` |
| Portraits gallery | `app/portraits/page.jsx` |
| Events gallery | `app/events/page.jsx` |
| Design gallery | `app/design/page.jsx` |
| About page | `app/about/page.jsx` |
| News & events | `app/news/page.jsx` + `lib/events.js` |
| Blog index | `app/blog/page.jsx` |
| Blog posts | `posts/*.md` |
| Nav links | `components/Nav.jsx` |
| Announcement bar | `components/AnnouncementBar.jsx` |
| Global styles | `app/globals.css` |
| Photos folder | `public/photos/` |

---

## BRHS Girls Basketball hub (`/brhs-panther-girls-basketball`, added 2026-10-27)

Independent ZP media hub — never call it "official" or a "partnership" on the page. All data is in `lib/`; the page file never needs editing for routine updates.

| To change | Edit | Notes |
|---|---|---|
| Schedule / results | `lib/girlsBasketballSchedule.js` → `SCHEDULE_2026_27` | Row shape is documented at the top of the file. Result needs `usScore`/`themScore`; team stats compute from them. `status: 'postponed' \| 'canceled'`. |
| Galleries | `lib/girlsBasketballGalleries.js` → `GALLERIES_2026_27` | Real Pic-Time client URL only. `kind: 'senior-night'` fills the Senior Night card. Link a game with `galleryId` on its schedule row. |
| Roster | `lib/girlsBasketballContent.js` → `ROSTER_2026_27` | Only published fields (number, first, last, grade, position, height, stats, source). Tests reject anything else. |
| Player portraits | `public/photos/girls-basketball-portraits/{number}.jpg` + add the number to `PORTRAIT_NUMBERS` | Only after Tom approves the photo. |
| Player stats | `lib/girlsBasketballStats.js` | Same shape as volleyball/football stats. |
| News | `ARTICLES` in `lib/girlsBasketballContent.js` | Our own one-line `summary`; `season: '2026-27'`. |
| Standings | `OTHER_DIVISION_TEAMS_2026_27` + `STANDINGS_AS_OF` | Set `CONFERENCE.divisionConfirmedFor = '2026-27'` once the alignment is confirmed. |
| "Checked <date>" lines | `DATA_STATUS` | The sweep bumps `lastChecked` every run. |
| Any photo on the page | `lib/girlsBasketballImages.js` → `IMAGE_SLOTS` | Put the file in `public/photos/girls-basketball/`, set `src` + `alt`. Placeholder disappears automatically. Setting `hero.src` also needs an `openGraph.images` entry in the page's `layout.jsx`. |

`npm test` validates every one of these files (`tests/girlsBasketball.test.mjs`), so a bad edit stops `ship-website.command` before deploy.

---

## BRHS Wrestling hub — roster & Media Day portraits (added 2026-12-09)

**Roster data:** `lib/wrestlingRoster.js` (`WRESTLERS_2026_27`, `STATISTICIANS_2026_27`). Source: Coach Murphy's official roster sheet. Fields allowed: `first`, `last`, `grade`, `team` (Boys/Girls), `level` (Varsity / JV/Varsity / JV). No middle names, injuries, weights/lineups, or contact info: the file ships to the browser. `npm test` (`tests/wrestlingRoster.test.mjs`) blocks the deploy if a disallowed field appears.

**Add a Media Day portrait:**
1. Export from Lightroom as `public/photos/wrestling-media-day/{first-last}.jpg`: lowercase, hyphens, no punctuation (e.g. `trent-levash.jpg`, `paul-henrich-ruiz.jpg`, `bramayha-linares-rivera.jpg`). ~1600px long side.
2. Add the same slug to `PORTRAIT_SLUGS` in `lib/wrestlingRoster.js`: `new Set(['trent-levash', 'eli-barnwell'])`.
3. That wrestler's name on the roster becomes underlined and opens the portrait. The intro line switches to "tap to view" automatically.
4. `npm test`, then ship.

---

## BRHS Wrestling hub — sponsor wall (added 2026-12-27)

**Data:** `lib/sponsors.js`. The page file never needs editing. Up to three sponsors show as same-size wide cards; four or more switch to a grid of same-size smaller cards, in list order.

**Add a sponsor:**
1. Save the logo as `public/photos/sponsors/{sponsor-name}.png` (lowercase, hyphens, transparent background, about 600px).
2. Copy the `spotted-leaf` entry in `WRESTLING_SPONSORS`, paste it below, and change every value. `logo.width` and `logo.height` are the file's pixel size. `logo.bg` is the color behind the logo: dark for a white logo, `#f8f6ee` for a dark one. Square artwork with its own background: add `fill: true`.
3. Optional fields: `address`, `phone`, `officePhone` (real estate agents need it), `email`, `instagram`, `facebook`. Leave out any you don't have.
4. `npm test`, then ship.

**Thank families:** add names to `WRESTLING_FAMILY_SUPPORTERS`, e.g. `['The Smith Family']`. The heading appears once there is at least one.

**Click counts for the season-end recap:** every sponsor link sends the GA4 event `sponsor_click` with `sponsor_id` and `sponsor_link` (website, map, phone, office_phone, email, instagram, facebook). Both must be registered in GA4 as event-scoped custom dimensions to appear in reports.
