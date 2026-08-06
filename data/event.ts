/**
 * ─────────────────────────────────────────────────────────────
 *  THE ONLY FILE YOU NEED TO EDIT FOR CONTENT.
 *  Event details, the WhatsApp number, the map link, the guest
 *  list, the photos and the parents' note all live here.
 * ─────────────────────────────────────────────────────────────
 */

export const event = {
  childName: "Gung Yuji",
  title: "Gung Yuji's 1st Birthday",
  scriptLine: "Gung Yuji is turning",
  displayWord: "one",

  /** Human-readable, shown on the card. */
  dateLabel: "Sunday, 9 August 2026",
  timeLabel: "17.00 — 19.00",
  timezoneLabel: "WIB",

  venue: "Steak 21 VIP",
  addressShort: "Gading Serpong, Tangerang",
  addressNote:
    "VIP room reserved under Gung Yuji's name. Please arrive a little before five.",

  /** REPLACE: paste a fresh Google Maps share link. */
  mapsUrl: "https://maps.app.goo.gl/59KqBG5MH1HeJAGp7",

  /** REPLACE: RSVP WhatsApp number, digits only, country code first. */
  whatsappNumber: "6282226662252",

  /**
   * Machine times. WIB is UTC+7, so 17.00 WIB = 10:00 UTC.
   * Keep all three in step if you move the party.
   */
  startsAtISO: "2026-08-09T17:00:00+07:00",
  endsAtISO: "2026-08-09T19:00:00+07:00",
  icsStartUTC: "20260809T100000Z",
  icsEndUTC: "20260809T120000Z",

  /** Short note from the parents. Set `parentsNote` to "" to hide the panel. */
  parentsNote: [
    "A year ago he arrived and made us three. Thank you for every prayer, every visit, and every small kindness that carried us through his first year.",
    "We would love for you to be in the room when he turns one.",
  ],
  parentsSignature: "Mommy & Papajung",

  /**
   * REPLACE: drop your own files in /public/images and point here.
   * `hero` is the portrait at the top; `gallery` is the pair below.
   */
  photos: {
    hero: {
      src: "/images/yuji-hero-new.jpg",
      alt: "Gung Yuji reaching for his first birthday cake",
      /** Nudge the crop to keep Yuji and the cake in frame. */
      position: "50% 58%",
    },
    gallery: [
      {
        src: "/images/yuji-gallery-1.jpg",
        alt: "Gung Yuji celebrating with birthday decorations",
        /** Keep Yuji and the birthday backdrop visible in the short tile. */
        position: "50% 58%",
      },
      {
        src: "/images/yuji-gallery-2.jpg",
        alt: "Gung Yuji with Mommy and Papajung",
        position: "50% 58%",
      },
    ],
  },
} as const;

/**
 * GUESTS.
 * `code` becomes the URL: /invite/gung-niang
 * Add a line, get a new invitation. No other file changes.
 */
export type Guest = { code: string; name: string };

export const guests: Guest[] = [
  { code: "gung-niang", name: "Gung Niang" },
  { code: "tucak", name: "Tucak" },
  { code: "bujung-chintya", name: "Bujung Chintya" },
  { code: "jikgung", name: "Jikgung" },
  { code: "gung-ninik", name: "Gung Ninik" },
  { code: "gungkaknom", name: "Gungkaknom" },
  { code: "bugek-oky", name: "Bugek Oky" },
  { code: "onty-cahya", name: "Onty Cahya" },
];

export function findGuest(code: string): Guest | undefined {
  const wanted = decodeURIComponent(code ?? "").toLowerCase().trim();
  return guests.find((g) => g.code === wanted);
}

/**
 * Used for absolute URLs in the WhatsApp/social preview.
 *
 * Set NEXT_PUBLIC_SITE_URL to override — you only need it for a custom domain.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is filled in automatically with the
 * project's production domain (no protocol). The fallback keeps OG URLs
 * correct for this project's production domain when that variable is absent.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://yuji-birthday.vercel.app");
