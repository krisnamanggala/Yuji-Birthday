import { event } from "@/data/event";

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 border-b border-ink/15 pb-[14px] pt-[15px]">
      <div className="w-[74px] flex-none pt-[5px] font-body text-[9.5px] font-medium uppercase tracking-[0.2em] text-ink/50">
        {label}
      </div>
      <div>{children}</div>
    </div>
  );
}

export default function EventDetails() {
  return (
    <section data-reveal className="px-[26px] pt-[34px]">
      <div className="h-0.5 bg-ink" />
      <Row label="Date">
        <p className="font-display text-[23px] leading-[1.25] text-ink">
          {event.dateLabel}
        </p>
      </Row>
      <Row label="Time">
        <p className="font-display text-[23px] leading-[1.25] text-ink">
          {event.timeLabel}{" "}
          <span className="font-body text-[11px] tracking-[0.12em] text-ink/50">
            {event.timezoneLabel}
          </span>
        </p>
      </Row>
      <Row label="Place">
        <p className="font-display text-[23px] leading-[1.25] text-ink">
          {event.venue}
        </p>
        <p className="mt-[3px] text-[13px] leading-[1.5] text-ink/60">
          {event.addressShort}
        </p>
      </Row>
    </section>
  );
}
