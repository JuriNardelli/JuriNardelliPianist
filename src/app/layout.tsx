import type { Metadata } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { JsonLd, WEBSITE_JSONLD, PERSON_JSONLD } from "@/lib/structured-data";
import { SITE_DESCRIPTION } from "@/lib/site";
import "./globals.css";

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jurinardelli.com"),
  title: "Juri Nardelli | Pianist",
  description: SITE_DESCRIPTION,
  keywords: [
    "Juri Nardelli",
    "Italian pianist",
    "concert pianist",
    "piano teacher",
    "online piano academy",
    "piano lessons for adults",
    "classical piano",
  ],
  authors: [{ name: "Juri Nardelli" }],
  openGraph: {
    title: "Juri Nardelli | Pianist",
    description: SITE_DESCRIPTION,
    url: "https://jurinardelli.com",
    siteName: "Juri Nardelli",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://jurinardelli.com/og.jpg",
        width: 1200,
        height: 630,
        alt: "Juri Nardelli at the piano",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Juri Nardelli | Pianist",
    description: SITE_DESCRIPTION,
    images: ["https://jurinardelli.com/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://jurinardelli.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${bodoni.variable} ${manrope.variable} antialiased`}>
        {children}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              WEBSITE_JSONLD,
              { "@context": "https://schema.org", ...PERSON_JSONLD },
            ],
          }}
        />
      </body>
    </html>
  );
}
