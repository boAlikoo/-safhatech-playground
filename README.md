# PLAYGROUND — Indoor Entertainment & Adventure Center

A one-page Business Website demo for PLAYGROUND, a fictional indoor entertainment and adventure center in Beirut, Lebanon. All names, attractions, packages, prices, sessions, addresses and descriptions are demonstration content.

It is built on the Safhatech Business Website master (`Products/Gym-Landing-Page`, also used by Iron District, NORTHLINE and APEX). It uses the same files, field names and logic, with a new visual design. **No data fields were added.** It reuses the optional additions already approved for NORTHLINE and APEX:

- **Detail fields on gallery entries:** `title`, `type`, `location` and `description`. Entries *with* a title become featured attractions. Entries *without* one are plain photos in the "Moments" gallery, which is how the master shows its gallery.
- **`src/data/approach.js`:** used here for the four-step party plan.
- **`src/data/highlights.js`:** used here for "Why visit PLAYGROUND".

Small presentation additions that exist only in this copy:

- two theme colours, `blue` and `purple`;
- `src/assets/decor.js` for the decorative hero and intro photos;
- optional wording for the attraction inquiry in `src/utils/projects.js`. The default wording is unchanged.

## How the master's data is used

| Section | Data |
| --- | --- |
| Activities | `facilities.js` |
| Featured attractions | `gallery.js` entries with a `title` |
| Birthday parties and group events | `offers.js` (packages) and `approach.js` (party plan) |
| Sessions and hours | `schedule.js` (opening hours and timed sessions) |
| Gallery ("Moments") | `gallery.js` entries without a `title` |
| Why visit | `highlights.js` |
| Contact and booking | `gym.js` contacts, address, inquiry text and `demo` flag |

## Run locally

From this directory, with Node.js 22 LTS or newer:

```sh
npm ci
npm run dev
```

Before handover, run:

```sh
npm test
npm run lint
npm run build
npm run preview
```

The stack is React, JavaScript, Vite, Tailwind CSS and Lucide React. There is no backend and there are no environment variables. The static build is written to `dist/`. On Windows, Vite keeps its dependency cache in the system temp folder to avoid a Desktop rename issue.

## What the page includes

- **Header:**
  - transparent over the hero, solid once the page scrolls, with a thin scroll-progress bar;
  - the wordmark, section links and a "Book a visit" button;
  - a mobile menu that closes with Escape and returns focus.
- **Hero:**
  - the slogan "Gravity is optional." and a rotating word ("Come to jump / climb / play / party");
  - "Book a visit" and "Plan a party";
  - the live open/closed status and current session in Beirut time;
  - a photo collage with a "Birthday parties" badge that links to the parties section.
- **Introduction:** a large statement with inline photos, the introduction text, a link to today's sessions, and two scrolling tapes.
- **Activities:**
  - desktop (1024 px and wider): a pinned horizontal track that moves as the page scrolls, with a 01/04 counter and a progress bar;
  - phones, tablets and reduced motion: stacked panels.
- **Featured attractions:**
  - six attractions with zone filters (All zones, Jump, Climb, Play);
  - each attraction opens a dialog with its photo, type, zone and description;
  - the dialog has Previous/Next buttons (arrow keys also work) and "Ask about this attraction".
- **Birthday parties and group events:**
  - three package tickets, each with a "Book this" button: a price, a crossed-out original price, or "Custom quote";
  - a four-step party plan.
- **Sessions and hours:**
  - the weekly hours and live status;
  - a day picker showing each day's sessions, with "On now" on the current session.
- **Gallery:** six photos as a polaroid wall. Each opens a photo lightbox with Previous/Next.
- **Why visit:** four concrete reasons. It contains no statistics, ratings or testimonials.
- **Contact:**
  - "Ready, set, jump." with booking and party buttons;
  - a visit card with the address, a grip-sock note, opening hours, contact links and a Google Maps directions link.
- **Footer:** large coloured lettering, links, and a note that the venue is fictional.
- **Phones:** a "Book a visit" bar appears once the hero button has scrolled away.
- **Inquiries:**
  - while `demo: true`, every booking button opens a preview with a copyable message, and nothing is sent or booked;
  - with `demo: false` and a valid WhatsApp number, the same buttons open a WhatsApp draft.

### Motion

The page uses these animations:
- a short colour curtain on load;
- headline and collage entrances;
- pointer parallax in the hero, with a mouse only;
- scroll reveals;
- the pinned activity track;
- marquee tapes;
- hover tilts.

All of them use transforms and opacity. With the operating system's reduced-motion setting, all of them are switched off: the curtain is skipped, everything is visible immediately and the activity track becomes a stacked list.

### Language

The page is English only, like the Business Website master. There is no Arabic or right-to-left version. Adding one would be a separate, approved change.

## Folder structure

| Path | Contents |
| --- | --- |
| `src/config/gym.js` | Venue name, slogan, contacts, inquiry text, section titles and visibility |
| `src/config/theme.js` | Colours and fonts |
| `src/data/` | Activities (`facilities.js`), attractions and photos (`gallery.js`), packages (`offers.js`), party plan (`approach.js`), reasons (`highlights.js`), hours and sessions (`schedule.js`) |
| `src/assets/decor.js` | Decorative hero frames and intro photos |
| `src/assets/images/` | Local WebP photos |
| `src/components/` | Header, hero collage, activity track, attraction/photo dialog, inquiry dialog, sessions and photo components |
| `src/utils/` | Opening hours, offers, WhatsApp and attraction helpers |
| `tests/` | `gym.test.js` from the master, plus `playground.test.js` for this demo's data and rules |

See the [Customization Guide](./CUSTOMIZATION_GUIDE.md) for editing each file.

## Deployment

The project is a static Vite site that runs on its own. Its source is in the public repository https://github.com/boAlikoo/-safhatech-playground (branch `main`), whose root is this `Source-Code` folder. **It has not been deployed.**

1. Import that repository into Vercel, or another static host.
2. On Vercel (or any static host), use the Vite preset with:
   - install command `npm ci`;
   - build command `npm run build`;
   - output directory `dist`.

   No environment variables are needed.
3. The page has no client-side routes, so no rewrite rules are needed.
4. After publishing, add an absolute `og:image` URL in `index.html` if a share image is wanted.
5. Check the live page on a phone.

Publishing and deployment need the founder's approval.

## Photography

The photos come from Pexels and Unsplash and are free for commercial use:

- **Pexels:** [Pexels License](https://www.pexels.com/license/). Attribution is not required, but it is given below.
- **Unsplash:** [Unsplash License](https://unsplash.com/license). The photos are free photos, not Unsplash+.

How they were prepared and what they show:

- They were downloaded from each site's image CDN as resized WebP files.
- They illustrate a fictional venue. They are **not** photos of PLAYGROUND or of any real Beirut business.
- Two photos come from different kinds of venues and are used only to illustrate the activities:
  - the trampoline activity photo was taken in a gymnastics gym;
  - the arcade photos show real arcades.
- Photos with brand logos or licensed cartoon characters were rejected.
- For a real venue, replace all photos with the client's own photography and get consent from anyone recognisable, especially children.

| File | Used for | Source | Photographer |
| --- | --- | --- | --- |
| `hero.webp` | Hero (duotone) | Pexels 1739321 | JESUS PERGES |
| `hero-climb.webp` | Hero frame | Pexels 7590984 | Pavel Danilyuk |
| `hero-arcade.webp` | Hero frame | Pexels 36484265 | Moo Lens |
| `pill-ballpit.webp` | Intro pill | Pexels 27175456 | Helena Lopes |
| `pill-holds.webp` | Intro pill | Pexels 6675618 | cottonbro studio |
| `pill-arcade.webp` | Intro pill | Pexels 10126380 | Sami Aksu |
| `activity-trampoline.webp` | Activity | Pexels 6571947 | Tima Miroshnichenko |
| `activity-climbing.webp` | Activity | Pexels 6701735 | cottonbro studio |
| `activity-arcade.webp` | Activity | Pexels 35736659 | Bert Seinstra |
| `activity-groups.webp` | Activity | Pexels 5780777 | cottonbro studio |
| `attraction-foam-pit.webp` | Attraction | Unsplash `photo-1751235600651-94bbbeb29567` | Lawrence Crayton |
| `attraction-drop-slides.webp` | Attraction (cropped) | Unsplash `photo-1751235641041-d5037f5ceb87` | Lawrence Crayton |
| `attraction-sky-wall.webp` | Attraction | Pexels 7590883 | Pavel Danilyuk |
| `attraction-little-climbers.webp` | Attraction | Pexels 5916170 | Tima Miroshnichenko |
| `attraction-neon-hoops.webp` | Attraction | Pexels 5780761 | cottonbro studio |
| `attraction-air-hockey.webp` | Attraction | Pexels 5780929 | cottonbro studio |
| `moment-ball-pit.webp` | Gallery | Pexels 11031912 | Helena Jankovičová Kováčová |
| `moment-friends.webp` | Gallery | Pexels 7423739 | Kampus Production |
| `moment-dance.webp` | Gallery | Pexels 9834710 | Anastasia Shuraeva |
| `moment-climb-gym.webp` | Gallery | Pexels 6674469 | cottonbro studio |
| `moment-harness.webp` | Gallery | Pexels 5916588 | Tima Miroshnichenko |
| `moment-trampolines.webp` | Gallery | Unsplash `photo-1751235604534-f07bf076d690` | Lawrence Crayton |
| `party-cake.webp` | Jump Party | Pexels 8104174 | Ivan S |
| `party-balloons.webp` | Mega Party | Pexels 12489331 | Büşranur Aydın |
| `party-confetti.webp` | Group Day | Pexels 8104206 | Ivan S |

How to find a source photo:
- **Pexels:** open `https://www.pexels.com/photo/<number>/`.
- **Unsplash:** open the image at `https://images.unsplash.com/<id>`.

The fonts, Unbounded and DM Sans, load from Google Fonts under the SIL Open Font License.

The design brief is in `../Design-References/DESIGN_BRIEF.md` and is not part of the app.
