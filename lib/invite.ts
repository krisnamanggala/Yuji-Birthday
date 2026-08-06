import { event } from "@/data/event";

/** WhatsApp deep link with the guest's name already in the message. */
export function whatsappRsvpUrl(guestName: string): string {
  const message =
    `Hello! This is ${guestName}. Thank you for the invitation to ` +
    `${event.childName}'s 1st Birthday on ${event.dateLabel} at ${event.venue}. ` +
    `I would love to come — `;
  return `https://wa.me/${event.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** A minimal .ics file, built in the browser and downloaded. */
export function buildIcs(guestCode: string): string {
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Gung Yuji//Birthday//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:yuji-first-birthday-${guestCode || "guest"}@invite`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${event.icsStartUTC}`,
    `DTEND:${event.icsEndUTC}`,
    `SUMMARY:${event.title}`,
    `LOCATION:${event.venue}\\, ${event.addressShort}`,
    `DESCRIPTION:Celebrating ${event.childName}'s first birthday. ${event.mapsUrl}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(guestCode: string): void {
  const blob = new Blob([buildIcs(guestCode)], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "yuji-first-birthday.ics";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
