import type { Metadata, Viewport } from "next";
import { Archivo, Cormorant_Garamond, Sacramento } from "next/font/google";
import { event, siteUrl } from "@/data/event";
import "./globals.css";

/* FONTS — swap a family here and the whole invitation follows. */
const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});
const script = Sacramento({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});
const body = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: event.title,
  description: `${event.dateLabel} · ${event.timeLabel} ${event.timezoneLabel} · ${event.venue}`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F4",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${script.variable} ${body.variable}`}>
      <body className="bg-shell font-body text-ink">{children}</body>
    </html>
  );
}
