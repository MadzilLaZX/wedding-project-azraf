import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Meraj & Raisa — Engagement Ceremony",
  description:
    "Assalamu Alaikum. You are cordially invited to the engagement ceremony of Meraj Hassan Esham & Raisa Khan Mahin, Friday September 4, 2026, Le Méridien Dhaka.",
  openGraph: {
    title: "Meraj & Raisa — Engagement Ceremony",
    description: "Friday, September 4, 2026 · Le Méridien Dhaka",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#faf7f1",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ivory text-ink">{children}</body>
    </html>
  );
}
