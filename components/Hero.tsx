import Image from "next/image";
import { event } from "@/data/event";

export default function Hero() {
  return (
    <section>
      <div className="flex items-center gap-2.5 px-[26px] pt-[22px]">
        <span className="h-[7px] w-[7px] flex-none rounded-full bg-brick" />
        <span className="font-body text-[9.5px] font-medium uppercase tracking-label text-ink/50">
          You are invited
        </span>
        <span className="h-px flex-1 bg-ink/15" />
        <span className="font-body text-[9.5px] font-medium tracking-[0.16em] text-ink/50">
          09.08.26
        </span>
      </div>

      <div className="pt-[30px] text-center">
        <div className="mx-auto h-[244px] w-[192px] animate-fadeUp overflow-hidden bg-sand">
          <Image
            src={event.photos.hero.src}
            alt={event.photos.hero.alt}
            width={1066}
            height={1600}
            priority
            sizes="192px"
            className="h-full w-full animate-drift object-cover"
            style={{ objectPosition: event.photos.hero.position }}
          />
        </div>

        {/* script line rides across the top of the big word */}
        <div className="relative mt-[26px] h-[212px]">
          <p className="absolute inset-x-0 top-0 z-[2] animate-fadeUp-delayed font-script text-[47px] leading-[1.15] text-sage">
            {event.scriptLine}
          </p>
          <p
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[20px] z-[1] select-none font-display text-[212px] font-light leading-[0.72] tracking-[-0.035em] text-sand"
          >
            {event.displayWord}
          </p>
        </div>
      </div>
    </section>
  );
}
