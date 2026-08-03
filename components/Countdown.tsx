"use client";

import { useEffect, useState } from "react";
import { event } from "@/data/event";

const START = new Date(event.startsAtISO).getTime();
const END = new Date(event.endsAtISO).getTime();

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

function split(msLeft: number) {
  let s = Math.max(0, Math.floor(msLeft / 1000));
  const d = Math.floor(s / 86400);
  s -= d * 86400;
  const h = Math.floor(s / 3600);
  s -= h * 3600;
  const m = Math.floor(s / 60);
  s -= m * 60;
  return { d: pad(d), h: pad(h), m: pad(m), s: pad(s) };
}

function Cell({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-ivory px-1.5 pb-3 pt-3.5 text-center">
      <div className="font-display text-[42px] font-light leading-none text-sage">
        {value}
      </div>
      <div className="mt-1.5 font-body text-[8.5px] font-medium uppercase tracking-[0.18em] text-ink/50">
        {label}
      </div>
    </div>
  );
}

export default function Countdown() {
  // Render the server-safe first frame, then tick on the client.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const t = now ?? START - 1000;
  const phase = t < START ? "upcoming" : t <= END ? "now" : "past";
  const c = split(START - t);

  const heading =
    phase === "upcoming" ? "Counting down" : phase === "now" ? "Right now" : "Thank you";

  return (
    <section data-reveal className="px-[26px] pt-[34px]">
      <div className="mb-4 flex items-center gap-2.5">
        <span className="font-body text-[9.5px] font-medium uppercase tracking-label text-ink/50">
          {heading}
        </span>
        <span className="h-px flex-1 bg-ink/15" />
      </div>

      {phase === "upcoming" ? (
        <div
          className="grid grid-cols-4 gap-px border-y-2 border-ink bg-ink/15"
          suppressHydrationWarning
        >
          <Cell value={c.d} label="Days" />
          <Cell value={c.h} label="Hours" />
          <Cell value={c.m} label="Mins" />
          <Cell value={c.s} label="Secs" />
        </div>
      ) : (
        <div className="border-y-2 border-ink py-[22px] text-center">
          <p className="font-script text-[34px] leading-[1.1] text-sage">
            {phase === "now"
              ? "It's happening — see you there!"
              : "Thank you for celebrating with us"}
          </p>
        </div>
      )}
    </section>
  );
}
