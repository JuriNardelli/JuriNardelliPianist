import { CONTACT_EMAIL, SITE_DESCRIPTION, SOCIAL } from "./site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const PERSON_JSONLD = {
  "@type": "Person",
  name: "Juri Nardelli",
  url: "https://jurinardelli.com",
  image: "https://jurinardelli.com/og.jpg",
  email: `mailto:${CONTACT_EMAIL}`,
  jobTitle: "Concert Pianist and Teacher",
  nationality: "Italian",
  description: SITE_DESCRIPTION,
  sameAs: [
    SOCIAL.instagram,
    SOCIAL.youtube,
    "https://www.tiktok.com/@jnpianist",
    "https://www.facebook.com/jnpianist/",
  ],
  knowsAbout: [
    "Classical Piano",
    "Piano Performance",
    "Chamber Music",
    "Piano Teaching",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Conservatorio G. Verdi, Milan",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "ISSM Rinaldo Franci, Siena",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Conservatorium Maastricht",
    },
  ],
};

export const WEBSITE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Juri Nardelli",
  url: "https://jurinardelli.com",
  description: SITE_DESCRIPTION,
  author: PERSON_JSONLD,
};

export const COURSE_JSONLD = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Piano Mentorship Program",
  description:
    "Private online piano lessons for adults. Weekly 1-on-1 lessons, unlimited feedback, workshops and exclusive community. Learn from a concert pianist.",
  provider: {
    "@type": "Person",
    name: "Juri Nardelli",
    url: "https://jurinardelli.com",
  },
  url: "https://jurinardelli.com/learn",
  courseMode: "Online",
  offers: {
    "@type": "Offer",
    price: "499",
    priceCurrency: "USD",
    availability: "https://schema.org/InStock",
    url: "https://jurinardelli.com/learn",
    description: "Monthly subscription. Cancel anytime.",
  },
  hasCourseInstance: {
    "@type": "CourseInstance",
    courseMode: "Online",
    instructor: {
      "@type": "Person",
      name: "Juri Nardelli",
    },
  },
};
