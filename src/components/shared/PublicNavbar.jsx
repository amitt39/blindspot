import BlindspotMark from "./BlindspotMark";
import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button-variants";
import GradualBlur from "@/components/shared/GradualBlur/GradualBlur";
import { cn } from "@/lib/utils";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 py-4">
      <GradualBlur
        position="top"
        target="parent"
        height="6rem"
        strength={2}
        layers={8}
        tint="var(--background)"
        zIndex={0}
      />
      <nav className="relative z-10 mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xl font-[650] tracking-[-0.04em] text-foreground"
        >
          <BlindspotMark className="size-6 shrink-0" />
          Blindspot
        </Link>
        <div className="ms-auto flex gap-2">
          <Link
            to="/login"
            className={cn(
              buttonVariants({ variant: "ghost", size: "lg" }),
              "px-3 font-[550] text-foreground hover:bg-accent focus-visible:ring-foreground/50",
            )}
          >
            Log in
          </Link>
          <Link
            to="/register"
            className={cn(
              buttonVariants({ size: "lg" }),
              "px-4 font-semibold focus-visible:ring-foreground/50",
            )}
          >
            Sign up
          </Link>
        </div>
      </nav>
    </header>
  );
}
