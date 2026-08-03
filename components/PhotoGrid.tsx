import Image from "next/image";
import { event } from "@/data/event";

export default function PhotoGrid() {
  return (
    <section data-reveal className="px-[26px] pt-9">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-3">
        {event.photos.gallery.map((photo, i) => (
          <div
            key={photo.src}
            className="relative h-[150px] min-w-0 overflow-hidden bg-sand"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 430px) 45vw, 190px"
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </div>
        ))}
      </div>
      <p className="mt-2.5 font-body text-[9.5px] font-medium uppercase tracking-[0.2em] text-ink/40">
        One whole year
      </p>
    </section>
  );
}
