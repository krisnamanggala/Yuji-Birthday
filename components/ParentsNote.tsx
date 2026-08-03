import { event } from "@/data/event";

export default function ParentsNote() {
  if (!event.parentsNote.length) return null;

  return (
    <section data-reveal className="mt-9 bg-sage px-[26px] pb-9 pt-[34px]">
      <div className="mb-5 h-0.5 w-11 bg-ivory/50" />
      <div className="space-y-5">
        {event.parentsNote.map((line) => (
          <p
            key={line}
            className="font-display text-[21px] font-light leading-[1.55] tracking-[-0.005em] text-ivory/95 [text-wrap:pretty]"
          >
            {line}
          </p>
        ))}
      </div>
      <p className="mt-6 font-script text-[33px] leading-none text-ivory">
        {event.parentsSignature}
      </p>
    </section>
  );
}
