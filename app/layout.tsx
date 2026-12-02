import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Riverlight Development | Luxury Custom Homes & Renovations in Saskatoon",
  description:
    "Riverlight Development builds luxury custom homes and value-adding renovations in Saskatoon, Saskatchewan. Book a free estimate online.",
  openGraph: {
    title: "Riverlight Development",
    description: "Luxury custom homes and smart renovations in Saskatoon, Saskatchewan.",
    locale: "en_CA",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#10223A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
