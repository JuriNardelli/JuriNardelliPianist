import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { LeadMagnet } from "@/components/LeadMagnet";
import { Footer } from "@/components/Footer";
import { SectionLabel } from "@/components/SectionHeading";
import { VenueList } from "@/components/VenueList";
import { HOME_ARTICLE_SLUGS, getArticle } from "@/lib/articles";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://jurinardelli.com",
  },
};

const audiences = [
  {
    label: "For beginners",
    title: "You have always wanted to play.",
    text: "Start properly from the first lesson: real pieces, a clear path, and no habits to unlearn later.",
  },
  {
    label: "For returning pianists",
    title: "You play, but feel stuck.",
    text: "Finally finish the Chopin, Beethoven or Rachmaninov you love, with the technique and practice method to get there.",
  },
];

const steps = [
  {
    title: "Apply",
    text: "Tell us where you are with the piano and what you would love to play.",
  },
  {
    title: "Your path",
    text: "You join at your level, with repertoire, technique and a practice routine set out step by step.",
  },
  {
    title: "Learn and progress",
    text: "Live teaching online, annotated scores and regular feedback as you move through the programme.",
  },
];

export default function Home() {
  const articles = HOME_ARTICLE_SLUGS.map(getArticle);

  return (
    <>
      <Navbar overlay />
      <main>
        <Hero />

        {/* I. Biography */}
        <section
          id="bio"
          className="wrap section-y flex flex-wrap items-start gap-14 md:gap-20"
        >
          <div className="min-w-0 flex-[1_1_380px]">
            <SectionLabel numeral="I." label="Biography" />
            <h2 className="mt-9 font-display text-[clamp(34px,3.4vw,50px)] font-normal leading-[1.15]">
              Juri Nardelli is an Italian pianist, performer and{" "}
              <em>teacher</em>.
            </h2>
            <div className="mt-10 space-y-[22px] text-[16px] leading-[1.9] text-body">
              <p>
                He trained at the conservatories of Milan and Siena and
                completed his Master of Music in Piano Performance at the
                Conservatorium Maastricht, graduating with the highest
                distinction.
              </p>
              <p>
                An award-winning pianist, he has performed as soloist and
                chamber musician in Italy, the Netherlands, France, Belgium,
                Germany, Spain and the United Kingdom.
              </p>
              <p>
                Alongside his concert activity, he teaches pianists of all
                levels from around the world.
              </p>
            </div>
            <Link href="/biography" className="btn-text mt-10">
              Full biography
            </Link>
          </div>
          <figure className="relative m-0 aspect-[4/5] min-w-0 flex-[1.2_1_460px] overflow-hidden">
            <Image
              src="/photos/portrait-headshot.jpg"
              alt="Portrait of Juri Nardelli at the piano"
              fill
              sizes="(min-width: 1024px) 55vw, 90vw"
              className="object-cover object-[52%_40%]"
            />
          </figure>
        </section>

        {/* Interlude */}
        <div className="relative h-[clamp(320px,52vw,720px)] overflow-hidden">
          <Image
            src="/photos/interlude-keyboard.jpg"
            alt="Juri Nardelli at the keyboard, seen across the open piano"
            fill
            sizes="100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>

        {/* II. Stages */}
        <section id="stages" className="section-y bg-band px-[5vw]">
          <div className="mx-auto flex max-w-[1320px] flex-wrap gap-14 md:gap-20">
            <figure className="relative m-0 aspect-[7/5] min-w-0 flex-[1_1_420px] self-start overflow-hidden">
              <Image
                src="/photos/concert-stage.jpg"
                alt="Juri Nardelli in concert"
                fill
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
            </figure>
            <div className="min-w-0 flex-[1.1_1_460px]">
              <SectionLabel numeral="II." label="Stages" />
              <h2 className="mb-11 mt-9 font-display text-[clamp(36px,3.6vw,54px)] font-normal leading-[1.1]">
                Soloist, chamber musician, <em>répétiteur</em>.
              </h2>
              <VenueList />
            </div>
          </div>
        </section>

        {/* III. Academy */}
        <section id="lessons" className="on-paper section-y bg-ivory px-[5vw] text-ink">
          <div className="mx-auto max-w-[1320px]">
            <div className="flex flex-wrap items-center gap-14 md:gap-20">
              <div className="min-w-0 flex-[1_1_440px]">
                <SectionLabel numeral="III." label="Academy" onPaper />
                <h2 className="mt-9 font-display text-[clamp(40px,4.2vw,62px)] font-normal leading-[1.08]">
                  An online piano academy <em>for adults</em>.
                </h2>
                <p className="mt-9 max-w-[520px] text-[16px] leading-[1.85] text-paper-body">
                  A structured path through the piano, from the first notes to
                  the great repertoire. Conservatory-level teaching, built for
                  adults with jobs, families and limited practice time.
                </p>
              </div>
              <div className="relative aspect-video w-full min-w-0 flex-[1_1_460px] overflow-hidden">
                <Image
                  src="/photos/academy-lesson.jpg"
                  alt="An online lesson: Juri at the piano with the score on screen"
                  fill
                  sizes="(min-width: 1024px) 50vw, 90vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="mt-20 grid grid-cols-1 border-t border-line-dark md:mt-[90px] md:grid-cols-2">
              {audiences.map((a, i) => (
                <div
                  key={a.label}
                  className={`py-11 ${
                    i === 0
                      ? "border-b border-line-dark md:border-b-0 md:border-r md:pr-12"
                      : "md:pl-12"
                  }`}
                >
                  <p className="text-[12px] uppercase tracking-[0.24em] text-paper-accent">
                    {a.label}
                  </p>
                  <h3 className="mt-[18px] font-display text-[32px] font-normal leading-[1.2]">
                    {a.title}
                  </h3>
                  <p className="mt-[18px] text-[15px] leading-[1.8] text-paper-body">
                    {a.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="label mt-20 text-paper-muted md:mt-[90px]">How it works</p>
            <ol className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t border-ink pt-6">
                  <span className="font-display text-[40px] italic text-paper-accent">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-[24px] font-normal">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.75] text-paper-body">
                    {s.text}
                  </p>
                </li>
              ))}
            </ol>

            <div className="mt-[70px] flex flex-wrap items-center gap-6">
              <Link href="/learn" className="btn-dark">
                Discover the academy
              </Link>
              <Link href="/learn#apply" className="btn-text text-ink">
                Apply
              </Link>
            </div>
          </div>
        </section>

        <LeadMagnet />

        {/* IV. Journal */}
        <section id="journal" className="wrap section-y">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel numeral="IV." label="Journal" />
              <h2 className="mt-8 font-display text-[clamp(36px,3.6vw,54px)] font-normal leading-[1.1]">
                Notes on playing and <em>practising</em>.
              </h2>
            </div>
            <Link href="/blog" className="btn-text">
              All articles
            </Link>
          </div>
          <div className="mt-14 grid grid-cols-1 gap-10 md:mt-[60px] md:grid-cols-3">
            {articles.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="group block border-t border-[rgba(238,232,221,.25)] pt-[26px] text-ivory"
              >
                <p className="text-[12px] uppercase tracking-[0.2em] text-muted">
                  {a.category}
                </p>
                <h3 className="mt-4 font-display text-[26px] font-normal leading-[1.25] group-hover:text-brass-light">
                  {a.shortTitle}
                </h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
