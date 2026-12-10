"use client";

import { useState } from "react";
import Image from "next/image";
import { ApplicationForm } from "./ApplicationForm";
import { GuideForm } from "./GuideForm";
import { SectionLabel } from "./SectionHeading";

/* ─── DATA ─── */

const guideTeasers = [
  "Why finding the right intensity changes everything about your sound",
  "The one thing most pianists overlook \u2014 and why it unlocks real progress",
  "A counterintuitive practice drill that fixes your hardest passages",
  "How slow practice really works (most students get this wrong)",
];

const pillars = [
  {
    title: "1-on-1 Private Lessons",
    description:
      "Personalized sessions built entirely around your repertoire, technique, and musical goals. No generic curriculum — every minute is about you.",
  },
  {
    title: "Collective Sessions",
    description:
      "Monthly community workshops on interpretation, performance psychology, and music theory. Learn alongside other dedicated adult pianists.",
  },
  {
    title: "Live Recitals",
    description:
      "Perform in several live recitals throughout the year in a real concert setting. Because music was made to be shared.",
  },
  {
    title: "Recording Workshops",
    description:
      "Learn to record, analyse, and use recordings as a powerful practice tool. Keep memories of your playing forever — and produce your own music.",
  },
  {
    title: "Music Theory & Appreciation",
    description:
      "Deepen your understanding of the music you play — history, harmony, and the art of listening. Know the why behind every note.",
  },
  {
    title: "Community",
    description:
      "Join a private circle of serious adult pianists who share your dedication. Support, inspiration, and friendships that go beyond the keyboard.",
  },
];

const roman = ["I.", "II.", "III.", "IV.", "V.", "VI."];

const faqs = [
  {
    q: "I’m a complete beginner — is this for me?",
    a: "Absolutely. Many of my students started as adults with zero experience. Adults often progress faster because they bring focus, life experience, and a genuine reason for wanting to play. I’ll show you exactly how to start — the right way.",
  },
  {
    q: "I’ve been playing for years but feel stuck. Can you help?",
    a: "This is exactly what I specialize in. Most plateaus come from technique issues or practice methods that were never corrected. I’ll identify what’s holding you back and give you concert-level guidance to break through.",
  },
  {
    q: "What’s in the free guide?",
    a: "Four practice techniques I learned studying with one of the world’s greatest pianists. They’re the same methods I use with my private students — condensed into a short PDF you can apply in one afternoon.",
  },
  {
    q: "How do online lessons work?",
    a: "We meet weekly on Zoom for 60 minutes. You’ll get a personalized practice plan after every session, plus you can send me recordings anytime for detailed video feedback between lessons.",
  },
];

const dreamerQuotes = [
  "“I’ve always wanted to learn piano but never found the right moment.”",
  "“I don’t know if I have the talent for it.”",
  "“Maybe it’s too late for me to start.”",
  "“I tried an app but it felt pointless.”",
  "“I want someone to actually guide me, not just videos.”",
];

const stuckQuotes = [
  "“I’ve been playing for years but I still don’t sound like a real pianist.”",
  "“I can get through the notes but it doesn’t sound musical.”",
  "“I want to play Chopin but nobody ever showed me how to approach it properly.”",
  "“I have bad habits I can’t shake on my own.”",
  "“I need someone at a real concert level, not just another teacher.”",
];

const beginnerOutcomes = [
  "Finally start and make real, visible progress",
  "Feel guided by someone who truly knows the instrument",
  "Play a real piece you love — not just exercises",
  "Prove to yourself it’s not too late",
];

const experiencedOutcomes = [
  "Finally play the pieces you love and have them sound right",
  "Understand the music — the phrasing, the dynamics, the intention",
  "Fix the technique issues that have held you back for years",
  "Feel like a real pianist, not just someone who plays piano",
];

const h2 = "font-display text-[clamp(34px,3.6vw,54px)] font-normal leading-[1.1]";

/* ═══════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════════════════════════ */

export function LearnPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div>
      {/* ═══ 1. HERO ═══ */}
      <section className="wrap pb-24 pt-16 md:pb-[150px] md:pt-28">
        <p className="label text-brass-light">
          Concert-level piano guidance for adults
        </p>
        <h1 className="mt-8 max-w-[1100px] font-display text-[clamp(40px,5.6vw,88px)] font-normal leading-[1.04] tracking-[-0.01em]">
          Whether you&apos;re starting from zero or finally ready to{" "}
          <em>sound like the pianist you know you can be</em>
        </h1>
        <div className="mt-11 h-px w-16 bg-brass" />
        <p className="mt-8 max-w-[620px] text-[17px] leading-[1.8] text-body">
          I help adults play the piano they&apos;ve always wanted to play. Real
          technique, real musicality &mdash; the way professionals actually
          learn.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-6">
          <a href="#free-guide" className="btn-primary">
            Get the free practice guide
          </a>
          <a href="#apply" className="btn-text">
            Or book a free discovery call
          </a>
        </div>
      </section>

      {/* ═══ 2. FREE GUIDE (lead magnet) ═══ */}
      <section id="free-guide" className="section-y bg-band px-[5vw]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-start gap-14 md:gap-20">
          <div className="min-w-0 flex-[1_1_480px]">
            <p className="label text-brass-light">Free PDF guide</p>
            <h2 className="mt-6 font-display text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.15]">
              Start here: 4 practice secrets I learned from one of the
              world&apos;s <em>greatest concert pianists</em>
            </h2>
            <p className="mt-6 text-[16px] leading-[1.85] text-body">
              I studied with one of the greatest concert pianists in the world.
              These are the 4 practice secrets he passed on to me &mdash;
              things no regular piano teacher will ever show you. Free, yours
              instantly.
            </p>
            <ul className="mt-8 border-b border-line">
              {guideTeasers.map((teaser) => (
                <li
                  key={teaser}
                  className="border-t border-line py-4 text-[15px] leading-[1.6] text-ivory"
                >
                  {teaser}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 flex-[1_1_380px] md:pt-[60px]">
            <GuideForm buttonLabel="Download the free guide" />
          </div>
        </div>
      </section>

      {/* ═══ 3. PAIN POINTS ═══ */}
      <section className="wrap section-y">
        <SectionLabel numeral="I." label="Who it is for" />
        <h2 className={`mt-8 ${h2}`}>
          Does this sound like <em>you</em>?
        </h2>

        <div className="mt-16 grid grid-cols-1 border-t border-line md:grid-cols-2">
          {[
            {
              title: "Never started?",
              quotes: dreamerQuotes,
              answer: "It’s not too late. You just need the right approach.",
            },
            {
              title: "Playing for years but still stuck?",
              quotes: stuckQuotes,
              answer:
                "It’s not your talent. It’s that nobody ever gave you concert-level guidance.",
            },
          ].map((col, i) => (
            <div
              key={col.title}
              className={`py-12 ${
                i === 0
                  ? "border-b border-line md:border-b-0 md:border-r md:pr-12"
                  : "md:pl-12"
              }`}
            >
              <h3 className="font-display text-[30px] font-normal leading-[1.2]">
                {col.title}
              </h3>
              <div className="mt-8 space-y-4">
                {col.quotes.map((q) => (
                  <p
                    key={q}
                    className="font-display text-[19px] italic leading-[1.5] text-body"
                  >
                    {q}
                  </p>
                ))}
              </div>
              <p className="mt-8 border-t border-line pt-6 text-[15px] leading-[1.7] text-brass-light">
                {col.answer}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-12 font-display text-[clamp(22px,2vw,28px)]">
          If you nodded yes, <em>you&apos;re in the right place.</em>
        </p>
      </section>

      {/* ═══ 4. SOCIAL PROOF: LEON VIDEO ═══ */}
      <section className="section-y bg-band px-[5vw]">
        <div className="mx-auto flex max-w-[1320px] flex-wrap items-center gap-14 md:gap-20">
          <div className="min-w-0 flex-[1_1_420px]">
            <SectionLabel numeral="II." label="Real results" />
            <h2 className={`mt-8 ${h2}`}>
              This could be <em>you</em>
            </h2>
            <p className="mt-8 max-w-[520px] text-[17px] leading-[1.8] text-body">
              Leon started as an amateur in 2023. With consistent mentorship,
              he reached a{" "}
              <span className="text-ivory">semi-professional level</span>{" "}
              &mdash; now performing pieces most adult learners only dream of.
            </p>
          </div>
          <figure className="m-0 w-full min-w-0 max-w-[380px] flex-[0_1_380px]">
            <video
              className="block h-auto w-full"
              controls
              preload="metadata"
              playsInline
            >
              <source src="/leon-chopin.mp4" type="video/mp4" />
            </video>
            <figcaption className="mt-4 text-[13px] text-muted">
              Leon, adult student, performing Chopin&apos;s{" "}
              <em className="font-display text-[15px] text-brass-light">
                Etude Op. 10 No. 3
              </em>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ═══ 5. MEET YOUR MENTOR ═══ */}
      <section className="wrap section-y flex flex-wrap items-center gap-14 md:gap-20">
        <figure className="relative m-0 aspect-[3/2] min-w-0 flex-[1_1_460px] overflow-hidden">
          <Image
            src="/bio/mentor-portrait.jpg"
            alt="Juri Nardelli"
            fill
            sizes="(min-width: 1024px) 50vw, 90vw"
            className="object-cover"
          />
        </figure>
        <div className="min-w-0 flex-[1_1_420px]">
          <SectionLabel numeral="III." label="Your mentor" />
          <h2 className={`mt-8 ${h2}`}>
            <em>Juri</em> Nardelli
          </h2>
          <p className="mt-3 text-[12px] uppercase tracking-[0.2em] text-muted">
            Concert pianist · MMus Piano Performance
          </p>
          <div className="mt-8 space-y-5 text-[16px] leading-[1.85] text-body">
            <p>
              I trained at the conservatories of Milan and Siena and completed
              my Master&apos;s at the Conservatorium Maastricht. For over a
              decade, I performed across Europe&apos;s most prestigious stages.
            </p>
            <p>
              Today, I work with adults at every stage &mdash; complete
              beginners who&apos;ve always dreamed of playing, and experienced
              players who are ready to finally sound like a real pianist. My
              approach comes straight from the concert stage.
            </p>
            <p className="font-display text-[21px] italic leading-[1.5] text-ivory">
              The Chopin nocturne you&apos;ve always wanted to play matters more
              than my Master&apos;s degree &mdash; but my Master&apos;s degree
              is why you can trust me to get you there.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ 6. TRANSFORMATION / OUTCOMES ═══ */}
      <section className="border-t border-line">
        <div className="wrap section-y">
          <SectionLabel numeral="IV." label="Outcomes" />
          <h2 className={`mt-8 ${h2}`}>
            Where this <em>takes you</em>
          </h2>
          <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-20">
            {[
              { title: "Starting from zero, you’ll…", items: beginnerOutcomes },
              { title: "Ready to level up, you’ll…", items: experiencedOutcomes },
            ].map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-[26px] font-normal">
                  {col.title}
                </h3>
                <ul className="mt-6 border-b border-line">
                  {col.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-4 border-t border-line py-4 text-[15px] leading-[1.6] text-ivory"
                    >
                      <span className="mt-[11px] h-px w-4 flex-none bg-brass" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 7. WHAT'S INCLUDED — 6 PILLARS ═══ */}
      <section id="how-it-works" className="on-paper section-y bg-ivory px-[5vw] text-ink">
        <div className="mx-auto max-w-[1320px]">
          <SectionLabel numeral="V." label="The full experience" onPaper />
          <h2 className={`mt-8 ${h2}`}>
            Everything you need. <em>Nothing you don&apos;t.</em>
          </h2>
          <div className="mt-16 grid grid-cols-1 gap-x-12 sm:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar, i) => (
              <div key={pillar.title} className="border-t border-ink py-8">
                <span className="font-display text-[28px] italic text-paper-accent">
                  {roman[i]}
                </span>
                <h3 className="mt-3 font-display text-[24px] font-normal">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.75] text-paper-body">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 8. FAQ ═══ */}
      <section className="wrap section-y">
        <div className="mx-auto max-w-[820px]">
          <SectionLabel numeral="VI." label="Questions" />
          <h2 className={`mt-8 ${h2}`}>
            Common <em>questions</em>
          </h2>
          <div className="mt-12 border-b border-line">
            {faqs.map((faq, i) => {
              const open = expandedFaq === i;
              return (
                <div key={faq.q} className="border-t border-line">
                  <button
                    type="button"
                    onClick={() => setExpandedFaq(open ? null : i)}
                    aria-expanded={open}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left font-display text-[21px] leading-[1.4] text-ivory hover:text-brass-light"
                  >
                    <span>{faq.q}</span>
                    <span aria-hidden className="font-sans text-[20px] text-brass">
                      {open ? "−" : "+"}
                    </span>
                  </button>
                  {open && (
                    <p className="pb-7 pr-10 text-[16px] leading-[1.85] text-body">
                      {faq.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 9. DUAL CTA — Guide + Discovery Call ═══ */}
      <section id="apply" className="border-t border-line">
        <div className="wrap section-y">
          <SectionLabel numeral="VII." label="Next step" />
          <h2 className={`mt-8 ${h2}`}>
            Your next <em>step</em>
          </h2>
          <div className="mt-16 grid gap-16 md:grid-cols-[1fr_1.3fr] md:gap-20">
            <div className="border-t border-line pt-10">
              <h3 className="font-display text-[28px] font-normal">
                Start with the free guide
              </h3>
              <p className="mt-4 text-[16px] leading-[1.85] text-body">
                Not ready for lessons yet? No problem. Download the practice
                guide and start improving today.
              </p>
              <a href="#free-guide" className="btn-text mt-8">
                Get the free guide
              </a>
            </div>
            <div className="border-t border-brass pt-10">
              <p className="label text-brass-light">Limited spots</p>
              <h3 className="mt-4 font-display text-[28px] font-normal">
                Book a free discovery call
              </h3>
              <p className="mt-4 text-[16px] leading-[1.85] text-body">
                Ready to start? Book a free 20-minute call. No pressure &mdash;
                just a conversation about where you are and where you want to
                go.
              </p>
              <div className="mt-10">
                <ApplicationForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
