import Image from "next/image";
import { ContactForm } from "./ContactForm";
import { CONTACT_EMAIL } from "@/lib/site";

export function ContactContent() {
  return (
    <>
      <section className="wrap pb-20 pt-16 md:pb-[120px] md:pt-24">
        <p className="label text-brass-light">Contact</p>
        <a
          href={`mailto:${CONTACT_EMAIL}`}
          className="mt-7 block break-words font-display font-normal text-[clamp(30px,5.4vw,84px)] leading-[1.05] text-ivory hover:text-brass-light"
        >
          {CONTACT_EMAIL}
        </a>
        <div className="mt-10 h-px w-16 bg-brass" />
        <p className="mt-8 max-w-[560px] text-[16px] leading-[1.75] text-body">
          For concerts, collaborations and lessons, write directly or use the
          form below.
        </p>
      </section>

      <section className="border-t border-line">
        <div className="wrap section-y flex flex-wrap gap-14 md:gap-20">
          <div className="min-w-0 flex-[1_1_440px]">
            <p className="label text-muted">Send a message</p>
            <div className="mt-10">
              <ContactForm />
            </div>
          </div>
          <figure className="relative m-0 aspect-[4/5] min-w-0 flex-[1_1_380px] self-start overflow-hidden">
            <Image
              src="/photos/portrait-arms.jpg"
              alt="Juri Nardelli resting his arms on the piano"
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover object-[55%_40%]"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
