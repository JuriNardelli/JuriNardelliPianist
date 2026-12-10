import Image from "next/image";
import { CONTACT_EMAIL, SOCIAL } from "@/lib/site";

/**
 * Site footer. The full version carries the portrait and the large contact
 * address; `simple` is used on the contact page, which already shows both.
 */
export function Footer({ simple = false }: { simple?: boolean }) {
  return (
    <footer id="contact" className="px-[5vw] pb-[60px] pt-24 md:pt-[140px]">
      <div className="mx-auto max-w-[1320px]">
        {!simple && (
          <>
            <div className="relative mb-16 aspect-[4/3] w-full overflow-hidden sm:aspect-[21/9] md:mb-[90px]">
              <Image
                src="/photos/portrait-arms.jpg"
                alt="Juri Nardelli resting his arms on the piano"
                fill
                sizes="(min-width: 1460px) 1320px, 90vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
            <p className="label text-muted">Contact</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-7 block break-words font-display text-[clamp(30px,5.4vw,84px)] italic leading-[1.05] text-ivory hover:text-brass-light"
            >
              {CONTACT_EMAIL}
            </a>
          </>
        )}

        <div
          className={`flex flex-wrap justify-between gap-6 border-t border-line pt-7 text-[12px] uppercase tracking-[0.18em] text-muted ${
            simple ? "" : "mt-20 md:mt-[110px]"
          }`}
        >
          <span>© {new Date().getFullYear()} Juri Nardelli</span>
          <span className="flex gap-7">
            <a
              href={SOCIAL.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory hover:text-brass-light"
            >
              YouTube
            </a>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-ivory hover:text-brass-light"
            >
              Instagram
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
