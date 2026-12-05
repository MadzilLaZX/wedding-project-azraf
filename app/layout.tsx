import type { Metadata, Viewport } from "next";
import { Amiri, Fraunces, Manrope } from "next/font/google";
import { COUPLE, EVENT, SITE_URL } from "@/lib/constants";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT", "WONK"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

// Used for the Bismillah line only, so it is not preloaded on first paint.
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "400",
  display: "swap",
  preload: false,
});

const couple = `${COUPLE.groom.short} & ${COUPLE.bride.short}`;
const title = `${couple} — Wedding Reception`;
const when = `${EVENT.day}, ${EVENT.date} · ${EVENT.time}`;
const description = `Assalamu Alaikum. With the blessings of our families, you are cordially invited to the Wedding Reception of ${COUPLE.groom.full} & ${COUPLE.bride.full} — ${when}, ${EVENT.venue.name}.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  openGraph: {
    title,
    description: `${when} · ${EVENT.venue.name}`,
    type: "website",
    url: SITE_URL,
    siteName: couple,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: `${when} · ${EVENT.venue.name}`,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf8f2",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="paper min-h-full bg-ivory text-ink">{children}</body>
    </html>
  );
}
