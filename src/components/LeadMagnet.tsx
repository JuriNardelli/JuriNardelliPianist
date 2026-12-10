import { GuideForm } from "./GuideForm";

/** Free guide band: heading on the left, the Brevo form on the right. */
export function LeadMagnet() {
  return (
    <section className="border-b border-line px-[5vw] py-24 md:py-[130px]">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-between gap-[60px]">
        <div className="min-w-0 flex-[1_1_520px]">
          <p className="label text-brass-light">Free guide</p>
          <h2 className="mt-6 font-display text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.15]">
            4 practice secrets I learned from one of the world&apos;s{" "}
            <em>greatest</em> pianists.
          </h2>
          <p className="mt-5 max-w-[520px] text-[16px] leading-[1.8] text-body">
            A short PDF on practising better in less time. Sent straight to
            your inbox.
          </p>
        </div>
        <div className="min-w-0 flex-[1_1_380px]">
          <GuideForm />
        </div>
      </div>
    </section>
  );
}
