import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ARTICLES } from "@/lib/articles";

export function BlogContent() {
  return (
    <>
      <Navbar />
      <main>
        <section className="wrap pb-16 pt-16 md:pb-24 md:pt-24">
          <p className="label text-brass-light">Journal</p>
          <h1 className="mt-7 font-display font-normal text-[clamp(44px,5.4vw,84px)] leading-[1.02]">
            Notes on playing and practising.
          </h1>
          <div className="mt-10 h-px w-16 bg-brass" />
        </section>

        <section className="wrap pb-12">
          <ul className="border-b border-line">
            {ARTICLES.map((article) => (
              <li key={article.slug} className="border-t border-line">
                <Link
                  href={`/blog/${article.slug}`}
                  className="group grid gap-4 py-10 text-ivory md:grid-cols-[220px_1fr] md:gap-12 md:py-12"
                >
                  <div className="label text-muted">
                    <p className="text-brass-light">{article.category}</p>
                    <p className="mt-2">{article.date}</p>
                  </div>
                  <div className="max-w-[760px]">
                    <h2 className="font-display font-normal text-[clamp(26px,2.6vw,36px)] leading-[1.2] group-hover:text-brass-light">
                      {article.title}
                    </h2>
                    <p className="mt-4 text-[16px] leading-[1.75] text-body">
                      {article.excerpt}
                    </p>
                    <p className="mt-5 label text-muted">
                      {article.readTime}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
