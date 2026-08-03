import { event } from "@/data/event";

export default function Greeting({ guestName }: { guestName: string }) {
  return (
    <section data-reveal className="px-[26px]">
      <div className="mb-[22px] h-0.5 bg-ink" />
      <p className="mb-[7px] font-display text-[15px] font-light italic tracking-[0.02em] text-ink/55">
        Dear
      </p>
      <h1 className="font-display text-[38px] font-normal leading-[1.05] tracking-[-0.02em] text-ink">
        {guestName}
      </h1>
      <p className="mt-4 text-[15px] leading-[1.72] text-ink/70 [text-wrap:pretty]">
        You are invited to celebrate {event.childName}&rsquo;s 1st Birthday with
        us — a quiet afternoon of cake, familiar faces, and one very small guest
        of honour.
      </p>
    </section>
  );
}
