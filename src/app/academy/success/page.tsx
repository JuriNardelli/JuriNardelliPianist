import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Welcome | Juri Nardelli Academy",
  description: "Your mentorship journey begins now.",
  robots: { index: false, follow: false },
};

export default function SuccessPage() {
  return (
    <>
      <Navbar />
      <main className="wrap section-y">
        <div className="max-w-[640px]">
          <p className="label text-brass-light">Academy</p>
          <h1 className="mt-7 font-display text-[clamp(40px,5vw,72px)] font-normal leading-[1.05]">
            Welcome to the <em>Academy</em>.
          </h1>
          <div className="mt-10 h-px w-16 bg-brass" />
          <p className="mt-8 text-[17px] leading-[1.8] text-body">
            Your payment was successful. I&apos;m excited to begin this journey
            with you.
          </p>
          <p className="mt-5 text-[16px] leading-[1.85] text-body">
            You&apos;ll receive a confirmation email shortly with next steps to
            schedule your first lesson.
          </p>
          <Link href="/" className="btn-primary mt-12">
            Return home
          </Link>
        </div>
      </main>
      <Footer simple />
    </>
  );
}
