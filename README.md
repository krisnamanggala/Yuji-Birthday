# Yuji's 1st Birthday — invitation site

A mobile-first, personalised online invitation. One design, seven links:

```
/invite/gung-niang      Gung Niang
/invite/tucak           Tucak
/invite/bujung-chintya  Bujung Chintya
/invite/jikgung         Jikgung
/invite/gung-ninik      Gung Ninik
/invite/gungkaknom      Gungkaknom
/invite/bugek-oky       Bugek Oky
```

Each link greets that guest by name, prefills their WhatsApp RSVP, and gets its
own WhatsApp link preview. There is one page component, not seven.

Next.js (App Router) · TypeScript · Tailwind CSS · no database, no login.

---

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000/invite/gung-niang

---

## What to change, and where

Almost everything lives in **one file: `data/event.ts`**.

### 1. Yuji's photos

Put your files in `public/images/`, then point at them in `data/event.ts` →
`event.photos`:

| Slot | File | Shown as |
| --- | --- | --- |
| Hero portrait | `public/images/yuji-hero.jpg` | 192×244 at the top |
| Gallery left | `public/images/yuji-2.jpg` | half-width, 150px tall |
| Gallery right | `public/images/yuji-3.jpg` | half-width, 150px tall |

Keep the same filenames and you don't have to edit any code — just overwrite the
files.

Use a **portrait** crop for the hero (roughly 3:4 or taller). If his face sits
too high or low, nudge `photos.hero.position` — it's a CSS `object-position`,
so `"52% 20%"` means *horizontally centred, near the top*. Lower the second
number to show more of the top of the photo.

Each gallery photo takes the same `position`. The two slots are **wide and
short** while a phone photo is tall, so the top and bottom get trimmed — if a
face ends up half cut, that's the number to reach for.

Photos are served through `next/image`, so they're resized, converted to
WebP/AVIF and lazy-loaded automatically. Upload the full-resolution file; don't
shrink it yourself.

### 2. RSVP WhatsApp number

`data/event.ts` → `whatsappNumber`. Digits only, country code first, no `+`,
no spaces, no leading zero:

```ts
whatsappNumber: "6282226662252",
```

The prefilled message (guest's name, the date, the venue) is built in
`lib/invite.ts` → `whatsappRsvpUrl`. Edit the wording there.

### 3. Google Maps link

`data/event.ts` → `mapsUrl`. Open the venue in Google Maps → Share → Copy link,
and paste it in. The map graphic above the button is a drawn stand-in, not a
live map, so there is no API key to manage.

### 4. Event details

`data/event.ts`. The human-readable labels and the machine times are separate —
**if you move the party, change all of these together:**

```ts
dateLabel:   "Sunday, 9 August 2026",   // shown on the card
timeLabel:   "17.00 — 19.00",           // shown on the card
startsAtISO: "2026-08-09T17:00:00+07:00", // drives the countdown
endsAtISO:   "2026-08-09T19:00:00+07:00",
icsStartUTC: "20260809T100000Z",        // drives Add to Calendar (UTC!)
icsEndUTC:   "20260809T120000Z",        // WIB is UTC+7, so 17.00 → 10:00Z
```

The countdown looks after itself: it counts down, switches to *"It's happening —
see you there!"* between 17.00 and 19.00, then to *"Thank you for celebrating
with us"* afterwards.

The parents' note is `parentsNote` (an array — each entry is a paragraph) and
`parentsSignature`. Set `parentsNote: []` to remove the green panel entirely.

### 5. Guest names and invitation codes

`data/event.ts` → `guests`. Add a line, get a working invitation:

```ts
{ code: "mbok-sari", name: "Mbok Sari" },
```

`code` is the URL (lowercase, hyphens, no spaces or accents) and `name` is what
the guest reads. Any code that isn't in this list shows the friendly
"Invitation not found" page instead of an error.

### 6. Colours and fonts

**Colours** — `tailwind.config.ts` → `theme.extend.colors`. Change one hex and
every use of it follows:

| Token | Now | Used for |
| --- | --- | --- |
| `ivory` | `#FAF8F4` | the card |
| `shell` | `#EFEBE3` | the page behind the card |
| `sand` | `#E4DCCE` | the giant "one", photo frames |
| `sage` | `#3F5039` | RSVP button, script lines, note panel |
| `pine` | `#33422F` | button hover/pressed |
| `ink` | `#201E1D` | text and the 2px rules |
| `brick` | `#C2482B` | tiny accent dots only |

**Fonts** — `app/layout.tsx`. Three Google fonts, each with one job: Cormorant
Garamond (display/serif), Sacramento (the handwritten lines), Archivo (labels
and buttons). Swap a family in the `next/font/google` imports at the top; the
CSS variables and Tailwind's `font-display` / `font-script` / `font-body`
classes pick up the change automatically.

### 7. The WhatsApp link preview

Generated per guest by `app/invite/[guestCode]/opengraph-image.tsx` — a
1200×630 card with the guest's name, "Yuji turns One", and the date.

Prefer a preview with a real photo? Save a 1200×630 image as
`public/images/og.jpg`, delete `opengraph-image.tsx`, and add this to
`generateMetadata` in `app/invite/[guestCode]/page.tsx`:

```ts
openGraph: { …, images: ["/images/og.jpg"] },
```

WhatsApp caches previews aggressively. After changing it, test with a fresh URL
(add `?v=2`) or the [Facebook sharing debugger](https://developers.facebook.com/tools/debug/).

---

## Deploy to Vercel through GitHub

The code already lives on GitHub, so this is an import — no environment
variables, no build settings.

1. On [vercel.com](https://vercel.com) → **Add New… → Project**.
2. Pick the `Yuji-Birthday` repository and press **Import**. Vercel detects
   Next.js on its own; leave every field alone.
3. Press **Deploy** and wait about a minute.
4. Share the links. Paste the full URL into WhatsApp:
   `https://your-project.vercel.app/invite/gung-niang`

Every push to `main` redeploys automatically.

### Why there's nothing to configure

The WhatsApp preview needs to know the site's own address. Vercel sets
`VERCEL_PROJECT_PRODUCTION_URL` to the production domain on every build, and
`data/event.ts` reads it, so the previews are correct from the first deploy.

Put the site on a **custom domain** later and that variable still points at the
`.vercel.app` address. That's the one case where you add a variable yourself —
Vercel dashboard → **Settings → Environment Variables**:

| Name | Value |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://yuji.example.com` |

Then **Deployments → Redeploy**. It takes precedence over everything else.

---

## Project structure

```
app/
  layout.tsx                    fonts, global metadata
  page.tsx                      / → redirects to the first invitation
  not-found.tsx                 friendly "Invitation not found"
  globals.css                   resets + the scroll-reveal rules
  invite/[guestCode]/
    page.tsx                    THE invitation (one file, all guests)
    opengraph-image.tsx         per-guest WhatsApp preview image
components/
  Hero.tsx  Greeting.tsx  EventDetails.tsx  Countdown.tsx
  PhotoGrid.tsx  ParentsNote.tsx  Rsvp.tsx  Location.tsx  Footer.tsx
  RevealScript.tsx              the fade-in-on-scroll behaviour
data/event.ts                   ← everything you'll want to edit
lib/invite.ts                   WhatsApp link + .ics calendar file
public/images/                  ← your photos
```

## Notes

- The invitation is `max-w-[430px]`, centred, and designed at phone width — on a
  desktop it sits as a card on the warm grey ground.
- Only `Countdown` and `Rsvp` are client components. Everything else is static
  HTML, so the page is fast on a phone data connection.
- Animations are fade-and-rise only, and they're **additive**: the page renders
  fully visible and JavaScript only adds the animation once it can guarantee
  removing it again. If a script fails, the invitation is still readable.
  `prefers-reduced-motion` disables all of it.
- Pages are marked `noindex` — these links are for family, not search engines.
