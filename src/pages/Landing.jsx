import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import DashboardPreview from "@/components/landing/DashboardPreview";
import HeroArtwork from "@/components/landing/HeroArtwork";
import HowItWorks from "@/components/landing/HowItWorks";
import Philosophy from "@/components/landing/Philosophy";
import FinalCTA from "@/components/landing/FinalCTA";
import { cn } from "@/lib/utils";

export default function Landing() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4">
      <main>
        <section className="flex flex-col gap-4 pb-16 md:pb-24">
          <div className="@container relative isolate flex flex-col items-center gap-3 pt-16 text-center md:pt-24">
            <HeroArtwork />
            <h1 className="max-w-3xl text-3xl leading-[1.2] font-[650] tracking-tight text-balance text-foreground sm:text-4xl md:text-6xl md:font-semibold">
              See what you're missing.
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-balance text-muted-foreground md:text-lg">
              Challenge your assumptions, uncover hidden risks, and see your
              decisions from a different perspective.
            </p>
            <Link
              to="/analyse"
              className={cn(
                buttonVariants({ size: "lg" }),
                "mt-3 h-10 gap-2.5 px-4 ps-5 font-semibold focus-visible:ring-foreground/50",
              )}
            >
              Analyse a decision
              <ArrowRight
                aria-hidden="true"
                className="size-4 rtl:rotate-180"
              />
            </Link>
          </div>
          <DashboardPreview />
        </section>
        <HowItWorks />
        <Philosophy />
        <FinalCTA />
      </main>
    </div>
  );
}
