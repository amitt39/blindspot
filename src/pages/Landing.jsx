import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import DashboardPreview from "@/components/DashboardPreview";
import HowItWorks from "@/components/HowItWorks";

export default function Landing() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4">
      <section className="flex flex-col items-center py-24 gap-4">
        <div className="flex max-w-3xl flex-col items-center gap-4 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground">
            See what you're missing.
          </h1>
          <p className="text-lg text-muted-foreground">
            Uncover hidden assumptions and risks.
          </p>
          <Link
            to="/analyse"
            className={buttonVariants({ variant: "default", size: "lg" })}
          >
            Analyse a decision
          </Link>
        </div>
        <DashboardPreview />
      </section>
      <HowItWorks />
    </main>
  );
}
