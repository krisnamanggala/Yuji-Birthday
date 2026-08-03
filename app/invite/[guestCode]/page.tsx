import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { event, findGuest, guests } from "@/data/event";
import RevealScript from "@/components/RevealScript";
import Hero from "@/components/Hero";
import Greeting from "@/components/Greeting";
import EventDetails from "@/components/EventDetails";
import Countdown from "@/components/Countdown";
import PhotoGrid from "@/components/PhotoGrid";
import ParentsNote from "@/components/ParentsNote";
import Rsvp from "@/components/Rsvp";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

type Params = { params: { guestCode: string } };

/** Pre-renders one static page per guest at build time. */
export function generateStaticParams() {
  return guests.map((g) => ({ guestCode: g.code }));
}

/** Personalised WhatsApp / social preview. */
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const guest = findGuest(params.guestCode);

  if (!guest) {
    return {
      title: `Invitation not found — ${event.title}`,
      description: "This invitation link doesn't seem to exist.",
    };
  }

  const title = `Dear ${guest.name} — you're invited to ${event.title}`;
  const description = `${guest.name}, join us on ${event.dateLabel}, ${event.timeLabel} ${event.timezoneLabel} at ${event.venue}, ${event.addressShort}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url: `/invite/${guest.code}`,
      siteName: event.title,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default function InvitePage({ params }: Params) {
  const guest = findGuest(params.guestCode);
  if (!guest) notFound();

  return (
    <main className="flex min-h-screen justify-center">
      <div className="relative w-full max-w-[430px] overflow-hidden bg-ivory shadow-[0_0_60px_rgba(32,30,29,.09)]">
        <Hero />
        <Greeting guestName={guest.name} />
        <EventDetails />
        <Countdown />
        <PhotoGrid />
        <ParentsNote />
        <Rsvp guest={guest} />
        <Location />
        <Footer />
      </div>
      <RevealScript />
    </main>
  );
}
