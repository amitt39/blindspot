import HowItWorks from "@/components/landing/HowItWorks";
import Philosophy from "@/components/landing/Philosophy";
import FinalCTA from "@/components/landing/FinalCTA";
import HeroSection from "@/components/landing/HeroSection";

export default function Landing() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4">
      <main>
        <HeroSection />
        <HowItWorks />
        <Philosophy />
        <FinalCTA />
      </main>
    </div>
  );
}
