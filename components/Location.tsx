import { event } from "@/data/event";

export default function Location() {
  return (
    <section data-reveal className="px-[26px] pt-[34px]">
      <div className="mb-4 h-0.5 bg-ink" />
      <p className="mb-2.5 font-body text-[9.5px] font-medium uppercase tracking-label text-ink/50">
        Getting there
      </p>
      <h2 className="font-display text-[26px] leading-[1.2] tracking-[-0.01em] text-ink">
        {event.venue}
      </h2>
      <p className="mt-1.5 text-[13.5px] leading-[1.6] text-ink/60">
        {event.addressShort} · {event.addressNote}
      </p>

      {/* A drawn stand-in, not a live map — keeps the page fast and needs no API key. */}
      <div
        aria-hidden="true"
        className="relative mt-4 h-[132px] overflow-hidden bg-[#E9E2D6]"
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(32,30,29,.07) 1px,transparent 1px),linear-gradient(90deg,rgba(32,30,29,.07) 1px,transparent 1px)",
            backgroundSize: "26px 26px",
          }}
        />
        <div className="absolute left-[-12%] top-[44%] h-[9px] w-[124%] -rotate-[7deg] bg-[#DCD3C4]" />
        <div className="absolute left-[34%] top-[-20%] h-[140%] w-[7px] rotate-[9deg] bg-[#DCD3C4]" />
        <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[7px]">
          <span className="h-[13px] w-[13px] rounded-full bg-brick shadow-[0_0_0_6px_rgba(194,72,43,.18)]" />
          <span className="bg-ivory px-2 py-1 font-body text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/55">
            {event.venue}
          </span>
        </div>
      </div>

      <a
        href={event.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-2.5 flex min-h-[56px] w-full items-center justify-between border-2 border-ink px-5 transition-colors hover:bg-sage/[0.07]"
      >
        <span className="font-body text-[12.5px] font-semibold uppercase tracking-[0.14em] text-ink">
          Open in Google Maps
        </span>
        <span aria-hidden="true" className="text-[17px] leading-none text-ink/50">
          ↗
        </span>
      </a>
    </section>
  );
}
