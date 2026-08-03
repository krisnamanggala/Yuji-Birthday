import { ImageResponse } from "next/og";
import { event, findGuest } from "@/data/event";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = event.title;

/**
 * The image WhatsApp shows when a link is pasted — one per guest.
 * Prefer a photo-based preview? Drop a 1200×630 file at
 * public/images/og.jpg, delete this file, and add
 *   openGraph: { images: ["/images/og.jpg"] }
 * to generateMetadata in page.tsx.
 */
export default async function OgImage({
  params,
}: {
  params: { guestCode: string };
}) {
  const guest = findGuest(params.guestCode);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#FAF8F4",
          padding: "0 86px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 26,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: "#8A8478",
          }}
        >
          You are invited
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            fontSize: 84,
            lineHeight: 1.05,
            color: "#201E1D",
          }}
        >
          {guest ? `Dear ${guest.name},` : "Invitation not found"}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 18,
            fontSize: 46,
            color: "#3F5039",
          }}
        >
          {guest
            ? `${event.childName} turns One`
            : "This link doesn't seem to exist"}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            height: 4,
            width: 120,
            background: "#C2482B",
          }}
        />
        <div
          style={{
            display: "flex",
            marginTop: 34,
            fontSize: 30,
            color: "#4A463F",
          }}
        >
          {`${event.dateLabel}  ·  ${event.timeLabel} ${event.timezoneLabel}  ·  ${event.venue}`}
        </div>
      </div>
    ),
    size
  );
}
