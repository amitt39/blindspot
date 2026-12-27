import { Link } from "react-router";
import { buttonVariants } from "@/components/ui/button";
import GradualBlur from "@/components/GradualBlur/GradualBlur";

export default function PublicNavbar() {
  return (
    <header className="sticky top-0 z-50 py-3">
      <GradualBlur
        position="top"
        target="parent"
        height="6rem"
        strength={2}
        layers={8}
        tint="var(--background)"
        zIndex={0}
      />
      <nav className="relative z-10 flex items-center justify-between mx-auto max-w-7xl px-4">
        <Link to="/" className="text-lg font-bold text-foreground">
          Blindspot
        </Link>
        <div className="flex gap-4">
          <Link
            to="/login"
            className={buttonVariants({
              variant: "ghost",
              className: "text-foreground hover:bg-accent",
            })}
          >
            Login
          </Link>
          <Link
            to="/register"
            className={buttonVariants({
              variant: "default",
              className: "hover:bg-primary-hover",
            })}
          >
            Signup
          </Link>
        </div>
      </nav>
    </header>
  );
}
