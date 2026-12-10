import Image from "next/image";
import Link from "next/link";
import { SectionLabel } from "./SectionHeading";
import { VenueList } from "./VenueList";

export function BiographyFull() {
  return (
    <>
      {/* Opening */}
      <section className="wrap flex flex-wrap items-end gap-14 pb-24 pt-16 md:gap-20 md:pb-[150px] md:pt-24">
        <div className="min-w-0 flex-[1_1_420px]">
          <p className="label text-brass-light">Biography</p>
          <h1 className="mt-7 font-display text-[clamp(48px,6vw,96px)] font-normal leading-[0.98] tracking-[-0.01em]">
            <em>Juri</em> Nardelli
          </h1>
          <div className="mt-10 h-px w-16 bg-brass" />
          <p className="mt-8 max-w-[520px] font-display text-[clamp(22px,2vw,28px)] leading-[1.4] text-ivory">
            Italian pianist, performer and teacher.
          </p>
          <p className="mt-6 max-w-[520px] text-[16px] leading-[1.85] text-body">
            An award-winning pianist, he performs as soloist, chamber musician
            and répétiteur, and teaches pianists of all levels from around the
            world.
          </p>
        </div>
        <figure className="relative m-0 aspect-[4/5] min-w-0 flex-[1.1_1_440px] overflow-hidden">
          <Image
            src="/photos/portrait-headshot.jpg"
            alt="Portrait of Juri Nardelli at the piano"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 90vw"
            className="object-cover object-[52%_40%]"
          />
        </figure>
      </section>

      {/* I. Training */}
      <section className="border-t border-line">
        <div className="wrap section-y grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <SectionLabel numeral="I." label="Training" />
            <h2 className="mt-8 font-display text-[clamp(32px,3.2vw,46px)] font-normal leading-[1.15]">
              From Milan and Siena to <em>Maastricht</em>.
            </h2>
          </div>
          <div className="space-y-6 text-[16px] leading-[1.85] text-body md:pt-[86px]">
            <p>
              Born in Italy, Juri Nardelli began playing the piano as a child.
              He trained at the Conservatorio G. Verdi in Milan and at the
              Istituto Superiore di Studi Musicali Rinaldo Franci in Siena.
            </p>
            <p>
              He went on to the Conservatorium Maastricht, where he completed
              his Master of Music in Piano Performance and graduated with full
              marks and the highest distinction. During his studies he also
              specialised as a collaborative pianist, working with singers and
              instrumentalists.
            </p>
          </div>
        </div>
      </section>

      {/* Image band */}
      <div className="relative h-[clamp(300px,48vw,680px)] overflow-hidden">
        <Image
          src="/photos/playing-beige.jpg"
          alt="Juri Nardelli playing the piano"
          fill
          sizes="100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>

      {/* II. On stage */}
      <section className="section-y bg-band px-[5vw]">
        <div className="mx-auto grid max-w-[1320px] gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <SectionLabel numeral="II." label="On stage" />
            <h2 className="mt-8 font-display text-[clamp(32px,3.2vw,46px)] font-normal leading-[1.15]">
              Soloist, chamber musician, <em>répétiteur</em>.
            </h2>
          </div>
          <div className="md:pt-[86px]">
            <div className="space-y-6 text-[16px] leading-[1.85] text-body">
              <p>
                He has performed as soloist, chamber musician and opera
                répétiteur in Italy, the Netherlands, France, Belgium, Germany,
                Spain and the United Kingdom, and has worked with artists
                including the conductor Christopher Franklin and the
                mezzo-soprano Siena Licht Miller.
              </p>
              <p>His concerts have taken him to stages that include:</p>
            </div>
            <div className="mt-10">
              <VenueList />
            </div>
          </div>
        </div>
      </section>

      {/* III. Teaching */}
      <section className="wrap section-y grid gap-10 md:grid-cols-[1fr_1.4fr] md:gap-20">
        <div>
          <SectionLabel numeral="III." label="Teaching" />
          <h2 className="mt-8 font-display text-[clamp(32px,3.2vw,46px)] font-normal leading-[1.15]">
            Teaching pianists <em>of all levels</em>.
          </h2>
        </div>
        <div className="md:pt-[86px]">
          <div className="space-y-6 text-[16px] leading-[1.85] text-body">
            <p>
              Alongside his concert activity, he teaches pianists of all levels
              from around the world. Since 2020 he has taught online, which
              allows him to work closely with students wherever they live.
            </p>
            <p>
              Today his online academy is built for adults: complete beginners
              who have always wanted to play, and returning pianists who want
              to finally master the music they love.
            </p>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-6">
            <Link href="/learn" className="btn-primary">
              Academy
            </Link>
            <Link href="/contact" className="btn-text">
              Contact
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
