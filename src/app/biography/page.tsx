import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { BiographyFull } from "@/components/BiographyFull";
import { Footer } from "@/components/Footer";
import { JsonLd, PERSON_JSONLD } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Biography | Juri Nardelli",
  description:
    "Juri Nardelli is an Italian pianist, performer and teacher. Trained in Milan, Siena and Maastricht, he performs as soloist and chamber musician across Europe.",
  keywords: [
    "Juri Nardelli",
    "Italian pianist",
    "concert pianist biography",
    "classical pianist",
  ],
  openGraph: {
    title: "Biography | Juri Nardelli",
    description: "Italian pianist, performer and teacher.",
    url: "https://jurinardelli.com/biography",
    images: [
      {
        url: "https://jurinardelli.com/og.jpg",
        width: 1200,
        height: 630,
        alt: "Juri Nardelli at the piano",
      },
    ],
  },
  alternates: {
    canonical: "https://jurinardelli.com/biography",
  },
};

export default function BiographyPage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...PERSON_JSONLD }} />
      <Navbar />
      <main>
        <BiographyFull />
      </main>
      <Footer />
    </>
  );
}
