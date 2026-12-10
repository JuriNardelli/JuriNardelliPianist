import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GuideForm } from "@/components/GuideForm";
import { getArticle } from "@/lib/articles";

/**
 * Template for every Journal article: narrow reading column, Bodoni title,
 * category + reading time, and an end block with the free guide and the
 * Academy. Body markup is plain <p>, <h2> and <blockquote>, styled by
 * `.article-body` in globals.css.
 */
export function ArticleLayout({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const article = getArticle(slug);

  return (
    <>
      <Navbar />
      <main>
        <article className="mx-auto max-w-[calc(680px+10vw)] px-[5vw] pb-24 pt-14 md:pt-20">
          <Link href="/blog" className="btn-text text-muted">
            Journal
          </Link>

          <p className="label mt-14 text-brass-light">
            {article.category}
            <span className="text-muted">
              {" "}
              · {article.readTime.replace(" read", "")} · {article.date}
            </span>
          </p>
          <h1 className="mt-6 font-display text-[clamp(36px,4.4vw,56px)] font-normal leading-[1.1]">
            {article.title}
          </h1>
          <div className="mb-12 mt-10 h-px w-16 bg-brass" />

          <div className="article-body">{children}</div>

          {/* End of article */}
          <aside className="mt-20 border-t border-line pt-14">
            <p className="label text-brass-light">Free guide</p>
            <h2 className="mt-5 font-display text-[clamp(26px,2.8vw,34px)] font-normal leading-[1.2]">
              4 practice secrets I learned from one of the world&apos;s{" "}
              <em>greatest</em> pianists.
            </h2>
            <p className="mb-8 mt-4 text-[16px] leading-[1.8] text-body">
              A short PDF on practising better in less time. Sent straight to
              your inbox.
            </p>
            <GuideForm />

            <div className="mt-16 border-t border-line pt-12">
              <p className="label text-muted">Academy</p>
              <p className="mt-5 font-display text-[clamp(24px,2.4vw,30px)] leading-[1.3]">
                An online piano academy <em>for adults</em>, from the first
                notes to the great repertoire.
              </p>
              <Link href="/learn" className="btn-text mt-8">
                Discover the academy
              </Link>
            </div>
          </aside>
        </article>
      </main>
      <Footer />
    </>
  );
}
