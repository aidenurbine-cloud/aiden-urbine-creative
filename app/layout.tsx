import type { Metadata } from "next";
import localFont from "next/font/local";
import { Instrument_Sans, DM_Mono } from "next/font/google";
import "./globals.css";

const display = localFont({
  src: "./fonts/TAYSlowpokeRegular.woff2",
  variable: "--f-display",
  display: "swap",
});
const sans = Instrument_Sans({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--f-sans",
});
const mono = DM_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--f-mono",
});

const DESCRIPTION =
  "Photo & video for outdoor, lifestyle, and gear brands. Based in Missoula, Montana.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aidenurbine.com"),
  title: {
    default: "Aiden Urbine",
    template: "%s | Aiden Urbine",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    siteName: "Aiden Urbine",
    title: "Aiden Urbine",
    description: DESCRIPTION,
    images: [{ url: "/og.jpg?v=2", width: 1200, height: 630, alt: "Aiden Urbine" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aiden Urbine",
    description: DESCRIPTION,
    images: ["/og.jpg?v=2"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
