export type Article = {
  slug: string;
  title: string;
  /** Shorter sentence-case title used on the homepage. */
  shortTitle: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
};

export const ARTICLES: Article[] = [
  {
    slug: "five-pieces-every-adult-beginner-should-learn",
    title: "5 Pieces Every Adult Beginner Should Learn First",
    shortTitle: "Five pieces every adult beginner should learn first",
    excerpt:
      "Repertoire choice matters more than you think. These five pieces will teach you technique, expression, and the joy of real music.",
    date: "March 2026",
    readTime: "9 min read",
    category: "Repertoire",
  },
  {
    slug: "how-to-practice-piano-efficiently",
    title:
      "How to Practice Piano Efficiently (From a Teacher Who's Heard Every Excuse)",
    shortTitle: "How to practise the piano efficiently",
    excerpt:
      "You don't need two hours a day. You need twenty focused minutes. Here's exactly how to use them.",
    date: "February 2026",
    readTime: "7 min read",
    category: "Practice",
  },
  {
    slug: "why-adults-make-better-piano-students",
    title: "Why Adults Make Better Piano Students Than They Think",
    shortTitle: "Why adults make better piano students than they think",
    excerpt:
      "The myth of the child prodigy has convinced millions of adults they've missed their window. Here's why that's nonsense.",
    date: "January 2026",
    readTime: "6 min read",
    category: "Lessons",
  },
  {
    slug: "best-setup-for-online-piano-lessons",
    title: "The Best Setup for Online Piano Lessons",
    shortTitle: "The best setup for online piano lessons",
    excerpt:
      "Camera angles, microphones, lighting, and software settings. Everything you need for a great online lesson experience.",
    date: "January 2026",
    readTime: "10 min read",
    category: "Setup",
  },
  {
    slug: "online-piano-lessons-skeptic-convert",
    title:
      "I Was Skeptical About Online Piano Lessons. Then I Tried Teaching Them.",
    shortTitle: "I was sceptical about online piano lessons",
    excerpt:
      "After 4,000+ online lessons, I've learned that the camera doesn't lie - and that's actually a good thing.",
    date: "December 2025",
    readTime: "8 min read",
    category: "Lessons",
  },
  {
    slug: "best-software-and-apps-for-piano-students",
    title: "The Best Software and Apps for Piano Students",
    shortTitle: "The best software and apps for piano students",
    excerpt:
      "The tools I actually recommend to my students, and the popular ones I tell them to avoid.",
    date: "November 2025",
    readTime: "8 min read",
    category: "Setup",
  },
  {
    slug: "what-to-look-for-in-a-piano-teacher",
    title: "What to Look for in a Piano Teacher (And What to Run From)",
    shortTitle: "What to look for in a piano teacher",
    excerpt:
      "Not all teachers are created equal. Here's how to find one who will actually help you grow.",
    date: "November 2025",
    readTime: "7 min read",
    category: "Lessons",
  },
  {
    slug: "why-chopin-is-perfect-for-adult-learners",
    title: "Why Chopin Is the Perfect Composer for Adult Learners",
    shortTitle: "Why Chopin is perfect for adult learners",
    excerpt:
      "He wrote music that speaks directly to the heart. And he wrote it specifically for the piano. Here's why adults connect with Chopin like no other composer.",
    date: "October 2025",
    readTime: "8 min read",
    category: "Repertoire",
  },
];

export const HOME_ARTICLE_SLUGS = [
  "how-to-practice-piano-efficiently",
  "why-chopin-is-perfect-for-adult-learners",
  "what-to-look-for-in-a-piano-teacher",
];

export function getArticle(slug: string): Article {
  const article = ARTICLES.find((a) => a.slug === slug);
  if (!article) throw new Error(`Unknown article: ${slug}`);
  return article;
}
