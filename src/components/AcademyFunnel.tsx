"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  Music,
  Users,
  MessageCircle,
  Award,
  ArrowRight,
  ChevronDown,
  Quote,
  Sparkles,
  Target,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { ApplicationForm } from "./ApplicationForm";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const features = [
  {
    icon: Music,
    title: "Weekly 1-on-1 Lessons",
    description:
      "60-minute private sessions on Zoom, fully tailored to your level, goals, and repertoire.",
  },
  {
    icon: MessageCircle,
    title: "Unlimited Feedback",
    description:
      "Send practice recordings anytime. Get detailed video feedback within 48 hours.",
  },
  {
    icon: Users,
    title: "Workshops & Masterclasses",
    description:
      "Monthly group sessions on interpretation, technique, and performance psychology.",
  },
  {
    icon: Award,
    title: "Private Community",
    description:
      "Connect with a small circle of serious, like-minded adult pianists.",
  },
];

const faqs = [
  {
    q: "I\u2019m a complete beginner \u2014 is this for me?",
    a: "Absolutely. Many of my students started as adults with zero experience. Adults often progress faster because they bring focus, life experience, and a genuine reason for wanting to play. I\u2019ll show you exactly how to start \u2014 the right way.",
  },
  {
    q: "I\u2019ve been playing for years but feel stuck. Can you help?",
    a: "This is exactly what I specialize in. Most plateaus come from technique issues or practice methods that were never corrected. I\u2019ll identify what\u2019s holding you back and give you concert-level guidance to break through.",
  },
  {
    q: "How do online lessons work?",
    a: "We meet weekly on Zoom for 60 minutes. You\u2019ll get a personalized practice plan after every session, plus you can send me recordings anytime for detailed video feedback between lessons.",
  },
  {
    q: "What if I need to reschedule?",
    a: "No problem \u2014 just let me know 24 hours in advance, and we\u2019ll find another time at no charge.",
  },
  {
    q: "How much does it cost?",
    a: "Pricing depends on the package. Book a free discovery call and I\u2019ll recommend the right plan for your goals and schedule.",
  },
];

export function AcademyFunnel() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  return (
    <div className="relative">
      {/* Subtle background */}
      <div className="fixed inset-0 bg-black">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.04)_0%,transparent_50%)]" />
      </div>

      {/* ─── HERO ─── */}
      <section className="relative z-10 flex min-h-[90vh] items-center justify-center px-6 pt-24 pb-16">
        <div className="mx-auto max-w-4xl text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm font-light tracking-[0.3em] uppercase text-amber-500/70"
          >
            Concert-Level Piano Guidance for Adults
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-8 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Whether you&apos;re starting from zero
            <br />
            or finally ready to{" "}
            <span className="bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 bg-clip-text text-transparent">
              sound like the pianist
              <br className="hidden sm:block" />
              you know you can be
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-zinc-400"
          >
            I help adults play the piano they&apos;ve always wanted to play.
            Real technique, real musicality &mdash; the way professionals
            actually learn.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
          >
            <a
              href="#apply"
              className="group relative inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-amber-500 to-amber-400 px-10 py-4 text-base font-bold text-black overflow-hidden shadow-[0_0_40px_rgba(251,191,36,0.25)] hover:shadow-[0_0_60px_rgba(251,191,36,0.4)] transition-shadow"
            >
              Book a Free Discovery Call
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#how-it-works"
              className="text-sm text-zinc-500 hover:text-amber-400 transition-colors"
            >
              See how it works
            </a>
          </motion.div>
        </div>
      </section>

      {/* ─── DUAL AVATAR PAIN POINTS ─── */}
      <section className="relative z-10 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Does This Sound Like You?
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {/* Avatar 1 — The Dreamer */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <Sparkles className="h-5 w-5 text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Never Started?
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  "\u201CI\u2019ve always wanted to learn piano but never found the right moment.\u201D",
                  "\u201CI don\u2019t know if I have the talent for it.\u201D",
                  "\u201CMaybe it\u2019s too late for me to start.\u201D",
                  "\u201CI tried an app but it felt pointless.\u201D",
                  "\u201CI want someone to actually guide me, not just videos.\u201D",
                ].map((quote, i) => (
                  <p key={i} className="text-zinc-400 italic text-sm leading-relaxed">
                    {quote}
                  </p>
                ))}
              </div>
              <div className="mt-6 border-t border-zinc-800/50 pt-6">
                <p className="text-amber-400 font-medium text-sm">
                  It&apos;s not too late. You just need the right approach.
                </p>
              </div>
            </motion.div>

            {/* Avatar 2 — The Frustrated Pianist */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-zinc-800/60 bg-zinc-900/40 p-8"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10">
                  <Target className="h-5 w-5 text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Playing for Years but Still Stuck?
                </h3>
              </div>
              <div className="space-y-4">
                {[
                  "\u201CI\u2019ve been playing for years but I still don\u2019t sound like a real pianist.\u201D",
                  "\u201CI can get through the notes but it doesn\u2019t sound musical.\u201D",
                  "\u201CI want to play Chopin but nobody ever showed me how to approach it properly.\u201D",
                  "\u201CI have bad habits I can\u2019t shake on my own.\u201D",
                  "\u201CI need someone at a real concert level, not just another teacher.\u201D",
                ].map((quote, i) => (
                  <p key={i} className="text-zinc-400 italic text-sm leading-relaxed">
                    {quote}
                  </p>
                ))}
              </div>
              <div className="mt-6 border-t border-zinc-800/50 pt-6">
                <p className="text-amber-400 font-medium text-sm">
                  It&apos;s not your talent. It&apos;s that nobody ever gave you
                  concert-level guidance.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center text-xl text-white"
          >
            If you nodded yes,{" "}
            <span className="font-semibold text-amber-400">
              you&apos;re in the right place.
            </span>
          </motion.p>
        </div>
      </section>

      {/* ─── SOCIAL PROOF: LEON VIDEO ─── */}
      <section className="relative z-10 border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <p className="text-sm font-light tracking-[0.3em] uppercase text-amber-500/70">
              Real Results
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              This Could Be You
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-12 mx-auto max-w-sm"
          >
            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/50">
              <video
                className="w-full h-auto"
                controls
                preload="metadata"
                playsInline
              >
                <source src="/leon-chopin.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-4 text-center text-zinc-500 text-sm">
              Leon &mdash; Adult student performing Chopin&apos;s{" "}
              <span className="text-amber-500/80">Etude Op. 10 No. 3</span>
            </p>
          </motion.div>

          <motion.blockquote
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-10 mx-auto max-w-xl text-center"
          >
            <Quote className="mx-auto h-8 w-8 text-amber-500/30" />
            <p className="mt-4 text-lg italic text-zinc-300">
              Pieces I thought were out of reach became achievable. Juri
              doesn&apos;t just teach you the notes &mdash; he teaches you how
              to think like a musician.
            </p>
            <p className="mt-3 font-medium text-white">
              &mdash; Leon, adult student
            </p>
          </motion.blockquote>
        </div>
      </section>

      {/* ─── MEET YOUR MENTOR ─── */}
      <section className="relative z-10 border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative aspect-[3/2] overflow-hidden rounded-2xl"
            >
              <Image
                src="/bio/mentor-portrait.jpg"
                alt="Juri Nardelli"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-sm font-light tracking-[0.3em] uppercase text-amber-500/70">
                Your Mentor
              </p>
              <h2 className="mt-4 text-3xl font-bold text-white">
                Juri Nardelli
              </h2>
              <p className="mt-1 text-zinc-500">
                Concert Pianist &middot; MMus Piano Performance
              </p>

              <div className="mt-6 space-y-4 text-zinc-400 leading-relaxed">
                <p>
                  I trained at the conservatories of Milan and Siena and
                  completed my Master&apos;s at the Conservatorium Maastricht. For over a decade, I performed across
                  Europe&apos;s most prestigious stages.
                </p>
                <p>
                  Today, I work with adults at every stage &mdash; complete
                  beginners who&apos;ve always dreamed of playing, and
                  experienced players who are ready to finally sound like a real
                  pianist. My approach comes straight from the concert stage.
                </p>
                <p className="text-white font-medium">
                  The Chopin nocturne you&apos;ve always wanted to play matters
                  more than my Master&apos;s degree &mdash; but my Master&apos;s
                  degree is why you can trust me to get you there.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── TRANSFORMATION / OUTCOMES ─── */}
      <section className="relative z-10 border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Where This Takes You
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>

          <div className="mt-14 grid gap-8 md:grid-cols-2">
            {/* Beginner outcomes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-zinc-300 mb-6">
                Starting from zero, you&apos;ll&hellip;
              </h3>
              {[
                "Finally start and make real, visible progress",
                "Feel guided by someone who truly knows the instrument",
                "Play a real piece you love \u2014 not just exercises",
                "Prove to yourself it\u2019s not too late",
              ].map((outcome, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-amber-500/10 bg-amber-500/5 p-4"
                >
                  <Check className="h-5 w-5 flex-shrink-0 text-amber-400 mt-0.5" />
                  <p className="text-zinc-200">{outcome}</p>
                </div>
              ))}
            </motion.div>

            {/* Experienced outcomes */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold text-zinc-300 mb-6">
                Ready to level up, you&apos;ll&hellip;
              </h3>
              {[
                "Finally play the pieces you love and have them sound right",
                "Understand the music \u2014 the phrasing, the dynamics, the intention",
                "Fix the technique issues that have held you back for years",
                "Feel like a real pianist, not just someone who plays piano",
              ].map((outcome, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-amber-500/10 bg-amber-500/5 p-4"
                >
                  <Check className="h-5 w-5 flex-shrink-0 text-amber-400 mt-0.5" />
                  <p className="text-zinc-200">{outcome}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── WHAT YOU GET ─── */}
      <section
        id="how-it-works"
        className="relative z-10 border-t border-zinc-800/50 py-24"
      >
        <div className="mx-auto max-w-5xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <p className="text-sm font-light tracking-[0.3em] uppercase text-amber-500/70">
              The Experience
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              What You Get
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group rounded-2xl border border-zinc-800/50 bg-zinc-900/30 p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-colors">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="relative z-10 border-t border-zinc-800/50 py-24">
        <div className="mx-auto max-w-2xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              Common Questions
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
          </motion.div>

          <div className="mt-12 space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-zinc-800/50 bg-zinc-900/30 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedFaq(expandedFaq === i ? null : i)
                  }
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-white pr-4">{faq.q}</span>
                  <ChevronDown
                    className={`h-4 w-4 flex-shrink-0 text-zinc-500 transition-transform ${
                      expandedFaq === i ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {expandedFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-5 pb-5"
                    >
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA / APPLICATION ─── */}
      <section
        id="apply"
        className="relative z-10 border-t border-zinc-800/50 py-24"
      >
        <div className="mx-auto max-w-2xl px-6">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center"
          >
            <p className="text-sm font-light tracking-[0.3em] uppercase text-amber-500/70">
              Limited Spots Available
            </p>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Start Your Journey
            </h2>
            <div className="mx-auto mt-4 h-px w-16 bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
            <p className="mt-6 text-zinc-400 leading-relaxed">
              Book a free 20-minute discovery call. No pressure &mdash; just a
              conversation about where you are and where you want to go. If
              we&apos;re a good fit, I&apos;ll recommend a plan.
            </p>
          </motion.div>

          <div className="mt-12">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </div>
  );
}
