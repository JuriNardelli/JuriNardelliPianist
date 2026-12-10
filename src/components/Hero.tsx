import Image from "next/image";
import Link from "next/link";

/**
 * Homepage hero. On wide screens the photo is full-bleed with the name set
 * over the dark right-hand side; on phones the photo sits above the text so
 * the name never covers the subject.
 */
export function Hero() {
  return (
    <section className="relative flex flex-col bg-ink lg:min-h-[920px] lg:flex-row lg:items-end lg:overflow-hidden">
      <div className="relative h-[68vh] min-h-[420px] w-full lg:absolute lg:inset-0 lg:h-full">
        <Image
          src="/photos/hero-profile.jpg"
          alt="Juri Nardelli playing a grand piano in front of a red curtain"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[20%_40%]"
        />
      </div>

      <div className="relative box-border w-full px-[5vw] pb-20 pt-12 lg:ml-auto lg:w-[min(600px,100%)] lg:pb-[110px] lg:pl-0 lg:pt-[220px]">
        <p className="label text-brass-light">Pianist</p>
        <h1 className="mt-7 font-display text-[clamp(64px,7.2vw,120px)] font-normal leading-[0.92] tracking-[-0.02em]">
          <em>Juri</em>
          <br />
          Nardelli
        </h1>
        <div className="mt-11 h-px w-16 bg-brass" />
        <p className="mt-7 max-w-[400px] text-[17px] leading-[1.7] text-[#CFC8BA]">
          Concert pianist and teacher.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/learn" className="btn-primary">
            Academy
          </Link>
          <Link href="/biography" className="btn-text min-h-[52px] px-2 pb-0">
            Biography
          </Link>
        </div>
      </div>
    </section>
  );
}
