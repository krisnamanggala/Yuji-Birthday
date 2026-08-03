import { event } from "@/data/event";

export default function Footer() {
  return (
    <footer className="mt-[34px] border-t border-ink/15 px-[26px] pb-[34px] pt-[42px] text-center">
      <p className="font-script text-[40px] leading-none text-sage">
        {event.childName}
      </p>
      <p className="mt-3 font-body text-[9.5px] font-medium uppercase tracking-[0.26em] text-ink/40">
        Turns one · 09.08.2026
      </p>
      <div className="mx-auto mt-[18px] h-0.5 w-7 bg-brick" />
    </footer>
  );
}
