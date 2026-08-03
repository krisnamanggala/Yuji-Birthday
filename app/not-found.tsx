import Link from "next/link";
import { event } from "@/data/event";

/** Shown for /invite/anything-wrong and any other unknown URL. */
export default function NotFound() {
  return (
    <main className="flex min-h-screen justify-center">
      <div className="flex w-full max-w-[430px] flex-col justify-center gap-[26px] bg-ivory px-[30px] shadow-[0_0_60px_rgba(32,30,29,.09)]">
        <div className="h-0.5 w-11 bg-sage" />
        <p className="font-script text-[44px] leading-none text-sage">Oh dear —</p>
        <h1 className="font-display text-[27px] leading-[1.32] tracking-[-0.01em] text-ink">
          This invitation link
          <br />
          doesn&rsquo;t seem to exist.
        </h1>
        <p className="text-[14.5px] leading-[1.65] text-ink/60">
          The link may have been cut short when it was forwarded. Please ask{" "}
          {event.parentsSignature} to send it to you again — WhatsApp sometimes
          trims long links.
        </p>
        <div className="h-px bg-ink/15" />
        <p className="font-body text-[10.5px] uppercase tracking-[0.2em] text-ink/40">
          {event.childName} turns one · 09.08.2026
        </p>
      </div>
    </main>
  );
}
