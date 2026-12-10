import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { LearnPage } from "@/components/LearnPage";
import { Footer } from "@/components/Footer";
import { JsonLd, COURSE_JSONLD } from "@/lib/structured-data";

export const metadata: Metadata = {
  title: "Learn Piano With a Concert Pianist | Juri Nardelli",
  description:
    "Free practice guide + private online piano lessons for adults. Whether you're starting from zero or ready to level up Concert-level guidance from an Italian concert pianist.",
  keywords: [
    "learn piano",
    "piano lessons online",
    "adult piano lessons",
    "free piano guide",
    "piano practice tips",
    "piano mentorship",
    "private piano teacher",
  ],
  openGraph: {
    title: "Learn Piano With a Concert Pianist | Juri Nardelli",
    description:
      "Free practice guide + private online piano lessons for adults. Concert-level guidance.",
    url: "https://jurinardelli.com/learn",
    images: [
      {
        url: "https://jurinardelli.com/og.jpg",
        width: 1200,
        height: 630,
        alt: "Juri Nardelli — Concert Pianist & Piano Mentor",
      },
    ],
  },
  alternates: {
    canonical: "https://jurinardelli.com/learn",
  },
};

export default function LearnLandingPage() {
  return (
    <>
      <JsonLd data={COURSE_JSONLD} />
      <Navbar />
      <main>
        <LearnPage />
      </main>
      <Footer />
    </>
  );
}
