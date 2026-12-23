import Link from "next/link";
import Image from "next/image";
import { Footer } from "@/components/ui/footer";
import InteractiveHoverButton from "@/components/ui/interactive-hover-button";
import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { Hero } from "@/components/landing/hero";
import { StatsBand } from "@/components/landing/stats-band";
import { FeatureJourney } from "@/components/landing/feature-journey";
import { ClosingCta } from "@/components/landing/closing-cta";
import { ScrollProgressBar } from "@/components/landing/scroll-progress-bar";

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg)]">
      {/* Nav */}
      <nav className="sticky top-0 z-50 flex h-[60px] items-center border-b border-[var(--border)] bg-[rgba(237,237,233,0.9)] px-5 backdrop-blur-md sm:px-10">
        <div className="flex items-center gap-2.5 font-serif text-[18px] font-bold sm:text-[20px] text-[var(--ink)]">
          <Image
            src="/devsentinel-icon-512.png"
            alt="DevSentinel"
            width={40}
            height={40}
            className="rounded-[7px]"
            priority
          />
          DevSentinel
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Link
            href="/pricing"
            className="text-[14px] text-[var(--ink-3)] transition-colors hover:text-[var(--ink)]"
          >
            Pricing
          </Link>
          <Link href="/login">
            <InteractiveHoverButton
              text="Sign in"
              className="h-8 min-w-24 rounded-lg px-4 text-[13px] sm:min-w-40"
            />
          </Link>
        </div>
        <ScrollProgressBar />
      </nav>

      <main className="flex-1">
        <Hero />
        <StatsBand />

        {/* Scroll-reveal product screenshot */}
        <section className="overflow-x-clip">
          <ContainerScroll
            titleComponent={
              <div className="mb-4">
                <h2 className="font-serif text-4xl font-bold tracking-tight text-[var(--ink)] md:text-6xl">
                  Your whole pipeline,
                  <br />
                  <span className="text-[var(--graph)]">one calm view.</span>
                </h2>
              </div>
            }
          >
            <Image
              src="/DevSentinel - 01 Technical Architecture.png"
              alt="Diagram of how GitHub, Sentry and the AI engine connect in DevSentinel"
              height={720}
              width={1400}
              className="mx-auto h-full w-full rounded-lg object-cover object-left-top md:rounded-2xl"
              draggable={false}
            />
          </ContainerScroll>
        </section>

        <FeatureJourney />
        <ClosingCta />
      </main>

      <Footer />
    </div>
  );
}
