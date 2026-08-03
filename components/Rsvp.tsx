"use client";

import { downloadIcs, whatsappRsvpUrl } from "@/lib/invite";
import type { Guest } from "@/data/event";

export default function Rsvp({ guest }: { guest: Guest }) {
  return (
    <section data-reveal className="px-[26px] pt-[34px]">
      <p className="mb-3.5 font-body text-[9.5px] font-medium uppercase tracking-label text-ink/50">
        Kindly let us know
      </p>

      <a
        href={whatsappRsvpUrl(guest.name)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-[58px] w-full items-center justify-between bg-sage px-5 transition-colors hover:bg-pine active:bg-pine"
      >
        <span className="font-body text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ivory">
          RSVP via WhatsApp
        </span>
        <span aria-hidden="true" className="text-[17px] leading-none text-ivory/75">
          →
        </span>
      </a>

      <button
        type="button"
        onClick={() => downloadIcs(guest.code)}
        className="mt-2.5 flex min-h-[58px] w-full items-center justify-between border-2 border-ink px-5 transition-colors hover:bg-sage/[0.07] active:bg-sage/[0.13]"
      >
        <span className="font-body text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink">
          Add to calendar
        </span>
        <span aria-hidden="true" className="text-[17px] leading-none text-ink/50">
          ↓
        </span>
      </button>
    </section>
  );
}
