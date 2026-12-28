import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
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
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 fill-current">
            <path
              fillRule="evenodd"
              d="M12 0a12 12 0 1 0 0 24 12 12 0 1 0 0-24Zm3 4.5a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z"
            />
          </svg>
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
