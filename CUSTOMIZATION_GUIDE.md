# Customize PLAYGROUND

Copy this `Source-Code/` folder for each client. Paths below are relative to it.

The data files keep the Business Website master's names (`gym`, `facilities`, `gallery`, `offers` and so on) so content can move between designs. In this design:

- `facilities` means activities;
- `gallery` holds both the featured attractions and the photo gallery;
- `offers` means party and group packages.

| Edit for each client | What belongs there |
| --- | --- |
| `src/config/gym.js` | Venue ID, name, logo, slogan, description, introduction, location, address, timezone, hero photo, contacts, inquiry text, section titles and section visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/facilities.js` | Activities |
| `src/data/gallery.js` | Featured attractions and gallery photos |
| `src/data/offers.js` | Party and group packages |
| `src/data/approach.js` | Party plan statement and steps |
| `src/data/highlights.js` | "Why visit" reasons |
| `src/data/schedule.js` | Opening hours and timed sessions |
| `src/assets/decor.js` | Decorative hero frames and intro photos |
| `src/assets/images/` | Local photos, referenced by file name |
| `public/favicon.svg`, `index.html` | Favicon, page title, description, share tags and font imports |

The layout lives in `src/App.jsx`, `src/components/` and `src/index.css`. Routine changes only need the files in the table, except for the design headings listed in section 10.

## 1. Identity and hero

```js
id: 'playground',
name: 'PLAYGROUND',
logo: '',                          // or '/logo.svg' placed in public/
slogan: 'Gravity is\noptional.',   // \n starts a new line; the last line sits on an orange tilted band
description: 'Trampolines, climbing walls, a neon arcade…',   // hero paragraph
introduction: 'PLAYGROUND is…',    // text under the intro statement
location: 'Beirut, LB',            // shown in the hero eyebrow
address: 'Corniche El Nahr, Beirut, Lebanon',
timezone: 'Asia/Beirut',
hero: { file: 'hero.webp', alt: 'Describe the photo' },
membership: { monthlyPrice: null, currency: 'USD' }, // master field; null price = not shown
sectionTitles: { facilities: 'Activities', gallery: 'Featured attractions' },
sections: { facilities: true, schedule: true, offers: true, gallery: true, approach: true, highlights: true },
```

- **Logo:** a blank `logo` shows the name as a wordmark with three coloured dots.
- **Section flags:** set a flag to `false` to hide that section and its menu link.
- **`gallery` flag:** hides both the attractions and the photo gallery.
- **`offers: false`:** hides the packages. The parties section stays while the party plan has steps. If there are no packages and no plan, the "Plan a party" buttons and the Parties link are hidden, and the hero badge points to Contact.
- **`schedule: false`:** hides the sessions section and the intro's "See today’s sessions" link. The hero status and the contact card's opening hours remain.
- **Hero photo:** the design shows it as a blue-to-purple duotone, so colour does not matter. Use a clear, energetic action shot, landscape, about 1800 px wide.

## 2. Colours and fonts

Colours live in `src/config/theme.js` and become `--gym-<key>` CSS variables. The key names come from the master, so `red` is the accent slot. It holds orange here.

| Key | PLAYGROUND value | Used for |
| --- | --- | --- |
| `carbon` | `#11152A` deep navy | Page background, dark sections, text on light |
| `graphite` | `#1B2142` | Dark panels and cards |
| `red` | `#FF7138` vivid orange | Main buttons, highlights, number badges |
| `red-dark` | `#E2551C` | Button hover |
| `blue` | `#345CFF` electric blue | Activity panels, rotating word, contact section, focus outlines |
| `purple` | `#7548D8` | Parties section, panels, tickets |
| `white` | `#FFFFFF` | Text on dark and colour sections |
| `canvas` | `#F5F3FF` pale lavender | Light sections |
| `muted`, `ink-muted`, `line`, `paper-line` | | Secondary text and rules |
| `green` | `#34D399` | Open-now dot |

- **Contrast:** check it after any colour change. White text needs a dark enough blue and purple, and the large panel numbers use a solid colour per panel (`--number` in `index.css`) chosen for at least 3:1 contrast.
- **Fonts:** Unbounded (headings) and DM Sans (body). If you change `display` or `body`, update the Google Fonts link in `index.html` to match.

## 3. Activities

Each entry in `facilities.js` needs a unique `id`, `title`, `description`, a `file` in `src/assets/images/` and `alt` text.

```js
{ id: 'laser-tag', title: 'Laser Tag', description: 'Two-team missions in a…', file: 'activity-laser.webp', alt: 'Describe the photo' }
```

- **Panel colours:** panels cycle blue, orange, purple and lavender.
- **Desktop:** the track pins and scrolls sideways. More activities simply make the track longer, but three to six work best.
- **Tape:** activity titles also feed the orange tape under the introduction.
- **Photos:** about 1000 px wide, landscape.

## 4. Featured attractions and gallery photos

Both come from `gallery.js`. The rule is simple:

- **An entry with a `title`** is a featured attraction. It shows in the attraction mosaic and opens a detail dialog with "Ask about this attraction".
- **An entry without a `title`** is a gallery photo. It shows in the "Moments" polaroid wall and opens a plain photo lightbox.

```js
// Featured attraction
{
  id: 'sky-wall', file: 'attraction-sky-wall.webp', alt: 'Describe the photo',
  title: 'The Sky Wall', type: 'Climb', location: 'Climbing hall',
  description: 'Auto-belay routes up to…',
},
// Gallery photo
{ id: 'moment-friends', file: 'moment-friends.webp', alt: 'Describe the photo' },
```

- **Filters:** built from the attraction `type` values ("All zones" plus each type). They appear only when there are at least two types. The tile colours cycle with the type order.
- **Caption and dialog:** both show `type · location`, for example "Climb · Climbing hall". `year` is supported but not used here.
- **Inquiry:** attraction inquiries start with `Attraction: <title>`.
- **Counts:** six attractions fill the desktop mosaic evenly (three columns), and six to nine photos suit the polaroid wall.
- **Photo sizes:** attractions are landscape, about 1200 px wide; gallery photos about 900 px.

## 5. Party and group packages

Packages use the master's offer fields in `offers.js`:

```js
{
  id: 'jump-party', title: 'Jump Party',
  description: 'Ninety minutes on the trampolines, then…',
  label: 'Ages 4–12 · up to 15 guests',   // coloured tag on the ticket
  price: 220, currency: 'USD',            // leave price out for "Custom quote"
  originalPrice: 260,                     // optional; must be higher than price and is shown crossed out
  active: true, variant: 'orange',        // 'orange', 'blue' or 'purple' (see OFFER_VARIANTS in src/App.jsx)
  file: 'party-cake.webp', alt: 'Describe the photo',
  inquiry: 'Hello PLAYGROUND, I’d like to book the Jump Party package.',
  starts: '', expires: '',                // optional dates, as in the master
}
```

- **Visibility:** only active offers within their dates are shown, using the master's `getActiveOffers`.
- **Inquiry:** "Book this" sends `Offer: <title>` followed by the package's `inquiry`.
- **Prices:** the demo prices are fictional. Use only the client's real prices and package contents.

## 6. Party plan

```js
export const approach = {
  title: 'Your party plan',
  statement: 'You bring the birthday. We handle everything else.',
  steps: [{ id: 'pick', title: 'Pick a package', description: '…' }],
};
```

- **Order:** four steps fill one row on desktop.
- **Hiding it:** set `sections.approach: false` or leave `steps` empty.
- **Photo:** the master's optional `file`/`alt` add a photo beside the steps. The demo leaves it out.

## 7. Why visit

```js
export const highlights = {
  title: 'Why visit PLAYGROUND',
  items: [{ id: 'every-age', title: 'Something for every age', description: '…' }],
  // file / alt: optional photo shown above the panels
};
```

- **Hiding it:** set `sections.highlights: false` or leave `items` empty.
- **Honest claims:** write reasons the client can actually back up. Do not add visitor numbers, percentages, ratings, awards or testimonials unless the client gives real, verifiable ones. An automated test rejects number claims such as `95%` or `500+` in the demo.

## 8. Opening hours and sessions

In `src/data/schedule.js`, index 0 is Sunday and 6 is Saturday. Use `null` for a closed day and 24-hour times.

```js
const weekday = {
  opens: '12:00', closes: '21:00',
  sessions: [
    { id: 'little-jumpers', name: 'Little Jumpers', start: '12:00', end: '14:00', description: 'Ages 2–6 with a grown-up…' },
    { id: 'open-jump', name: 'Open Jump', start: '14:00', end: '21:00', description: '…' },
  ],
};
```

- **Rules:** sessions must not overlap and must sit inside the day's hours. The master's tests check this.
- **Timezone:** `timezone` in `gym.js` drives the live status, the "Now:" session in the hero and the "On now" label.
- **No sessions:** a venue without set sessions can leave `sessions` empty, and the day shows its hours only.

## 9. Contacts and inquiries

Keep `demo: true` for the portfolio copy. Every booking button then opens a preview with a copyable message, and nothing is sent or booked.

For a real client:

1. Set `demo: false`.
2. Enter the verified WhatsApp number with its country code, plus the other links:

   ```js
   contacts: {
     whatsapp: '',   // e.g. '+961 70 000 000' (the client's verified number)
     phone: '',      // public number with country code
     instagram: '',  // full HTTPS profile URL
     directions: '', // full HTTPS Google Maps link
   },
   inquiry: 'Hello PLAYGROUND, I’d like to book a visit.',
   ```

3. The visitor still chooses whether to send the WhatsApp draft. Blank contact fields are hidden.

The footer sentence "PLAYGROUND is a fictional venue." appears only while `demo` is `true`.

## 10. Design copy in `App.jsx` and `decor.js`

These short lines are part of the design and are written directly in `src/App.jsx`. Change them there when the brand changes:

- **Hero:**
  - the eyebrow "Indoor adventure center" (the location after it comes from `gym.js`);
  - the rotating words `heroWords` (`jump`, `climb`, `play`, `party`) after "Come to";
  - the badge text "Birthday parties" (a `HeroCollage` prop).
- **Introduction:**
  - the statement "Bounce, climb and play all under one roof.", with its three inline photos;
  - the blue tape words Jump, Climb, Play, Party, Repeat.
- **Section headings:** "Pick your *adventure*", "Birthdays that *bounce*.", "Moments from *the floor*" and "Ready, set, *jump.*".
- **Section labels:** "The vibe", "Don’t miss", "Birthdays & groups", "Plan your visit", "Gallery", "Good to know" and "Visit us".
- **Text and buttons:** the parties intro paragraph, the grip-sock note in the visit card, and the button labels "Book a visit" and "Plan a party".

`src/assets/decor.js` lists the decorative photos:
- the two tilted hero frames;
- the three small "pill" photos in the intro statement.

They are not business data, but they should still show the client's own venue.

## 11. Photos

- Save photos as WebP in `src/assets/images/` and keep each under roughly 200 KB.
- Use these widths:

  | Photo | Width |
  | --- | --- |
  | Hero | about 1800 px |
  | Attractions | about 1200 px |
  | Activities and packages | about 1000 px |
  | Gallery photos | about 900 px |
  | Hero frames | about 700 px |
  | Intro pills | about 320 px |

- Bright, action-filled photos with people mid-jump or mid-climb suit this design best.
- Write alt text that describes what is in the photo.
- Children appear in many photos of this kind of venue. Use only photos the client has written permission to publish.
- Avoid visible brand logos and licensed characters, such as those on arcade machines.
- The demo's photo sources and credits are listed in `README.md`.

## 12. Check before handover

1. Run `npm ci`, `npm test`, `npm run lint` and `npm run build`.
2. Run `npm run preview` and check:
   - phone (about 390 px), tablet (about 768 px) and desktop widths;
   - the header turning solid on scroll, the mobile menu and the Escape key;
   - the pinned activity track on desktop, and the stacked panels on phones;
   - each attraction filter and the attraction dialog with Previous/Next;
   - each package's "Book this" button and the inquiry preview, or the WhatsApp draft recipient for a live client;
   - the day picker and today's "On now" session;
   - the gallery lightbox;
   - the directions link;
   - the page with reduced motion turned on in the operating system.
