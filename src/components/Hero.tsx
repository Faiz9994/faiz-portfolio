import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-3.5rem)] w-full flex-col justify-between overflow-hidden bg-background"
    >
      {/* Full-width hero artwork (swaps between light and dark mode) */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-wide.png"
          alt="Mohammad Faiz — Full-Stack Developer & AI Engineer"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hero-artwork-blend object-cover object-top dark:hidden"
        />

        <Image
          src="/images/hero-dark.png"
          alt="Mohammad Faiz — Full-Stack Developer & AI Engineer"
          fill
          priority
          unoptimized
          sizes="100vw"
          className="hidden object-cover object-top dark:block"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-3.5rem)] w-full max-w-[1440px] flex-col justify-between px-6 pt-4 lg:px-10">
        <div className="w-full">
          <h1 className="w-full text-center font-display text-[13vw] leading-[0.86] tracking-tight text-foreground sm:text-[12.2vw] lg:text-[11.2rem] xl:text-[12.2rem]">
            MOHAMMAD FAIZ
          </h1>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-foreground/90 sm:text-xs">
            <span className="text-2xl">Full-Stack &amp; AI Engineer</span>
          </div>
        </div>

        <div className="mt-auto grid w-full grid-cols-1 items-end gap-8 pb-8 pt-24 sm:pt-32 lg:grid-cols-12 lg:pb-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-5xl leading-[0.9] tracking-tight text-foreground sm:text-6xl lg:text-[4.8rem] xl:text-[5.25rem]">
              DEVELOPER &amp;
              <br />
              AI ENGINEER
            </h2>
            <p className="mt-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-accent sm:text-sm">
              MERN Stack &middot; AI Agents &middot; Software Engineering
            </p>
          </div>

          <div className="hidden lg:col-span-3 lg:block" />

          <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:mb-24 lg:items-end lg:text-right xl:mb-28">
            <p className="max-w-[360px] text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl lg:text-[1.35rem]">
              Building{" "}
              <span className="font-bold text-accent">intelligent</span>{" "}
              products, AI-powered applications, and meaningful{" "}
              <span className="font-bold text-accent">digital experiences</span>.
            </p>

            <div className="flex flex-wrap items-center gap-3 lg:justify-end">
              <Link
                href="/projects"
                className="rounded-full bg-foreground px-6 py-3 text-xs font-semibold text-background transition-colors hover:bg-accent hover:text-white sm:text-sm"
              >
                Explore My Work &rarr;
              </Link>
              <a
                href="/Mohammad_Faiz_Resume.pdf"
                download
                className="rounded-full border-2 border-foreground bg-surface px-6 py-3 text-xs font-semibold text-foreground transition-colors hover:bg-foreground hover:text-background sm:text-sm"
              >
                Download Resume &darr;
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}