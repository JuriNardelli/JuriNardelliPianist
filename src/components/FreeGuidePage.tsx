import Image from "next/image";
import Link from "next/link";
import { GuideForm } from "./GuideForm";

const teasers = [
  "Why finding the right intensity changes everything about your sound",
  "The one thing most pianists overlook — and why it unlocks real progress",
  "A counterintuitive practice drill that fixes your hardest passages",
  "How slow practice really works (most students get this wrong)",
];

const trust = [
  "From an award-winning concert pianist",
  "Actionable techniques you can apply today",
  "100% free — no credit card, no catch",
];

export function FreeGuidePage() {
  return (
    <>
      {/* ─── HERO + FORM ─── */}
      <section className="wrap flex flex-wrap items-start gap-14 pb-24 pt-16 md:gap-20 md:pb-[150px] md:pt-24">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className="label text-brass-light">Free PDF guide</p>
          <h1 className="mt-7 font-display text-[clamp(38px,4.6vw,68px)] font-normal leading-[1.08]">
            4 practice secrets I learned from one of the world&apos;s{" "}
            <em>greatest concert pianists</em>
          </h1>
          <div className="mt-10 h-px w-16 bg-brass" />
          <p className="mt-8 max-w-[560px] text-[17px] leading-[1.8] text-body">
            The techniques I learned studying with one of the world&apos;s
            greatest pianists &mdash; now yours for free. Transform how you
            practice in one afternoon.
          </p>
          <ul className="mt-10 max-w-[560px] border-b border-line">
            {teasers.map((teaser) => (
              <li
                key={teaser}
                className="border-t border-line py-4 text-[15px] leading-[1.6] text-ivory"
              >
                {teaser}
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 flex-[1_1_380px] border-t border-brass pt-10 md:mt-[52px]">
          <h2 className="font-display text-[30px] font-normal">
            Get the free guide
          </h2>
          <p className="mb-8 mt-3 text-[15px] text-body">
            Enter your email and it&apos;s yours instantly.
          </p>
          <GuideForm buttonLabel="Download the free guide" />
        </div>
      </section>

      {/* ─── TRUST BAR ─── */}
      <section className="border-y border-line bg-band">
        <ul className="wrap grid gap-6 py-12 sm:grid-cols-3">
          {trust.map((t) => (
            <li
              key={t}
              className="text-[12px] uppercase leading-[1.8] tracking-[0.2em] text-muted"
            >
              {t}
            </li>
          ))}
        </ul>
      </section>

      {/* ─── BRIEF MENTOR INTRO ─── */}
      <section className="wrap py-20 md:py-28">
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center">
          <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-full border border-brass">
            <Image
              src="/photos/portrait-headshot.jpg"
              alt="Juri Nardelli"
              fill
              sizes="112px"
              className="object-cover object-[52%_40%]"
            />
          </div>
          <div className="max-w-[640px]">
            <p className="font-display text-[24px] leading-[1.3]">
              <em>Juri</em> Nardelli
            </p>
            <p className="mt-3 text-[16px] leading-[1.8] text-body">
              Concert pianist and piano mentor. Trained at the conservatories
              of Milan and Siena and at the Conservatorium Maastricht.
            </p>
            <Link href="/learn" className="btn-text mt-6">
              Learn more about private lessons
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
