import { Link } from "react-router";
import { ArrowLeft, Bookmark } from "lucide-react";
import BlindspotMark from "@/components/shared/BlindspotMark";
import ThemeSwitcher from "@/components/shared/ThemeSwitcher";
import { Button } from "@/components/ui/button";

export default function AnalysisHeader({ onBack, onSave }) {
  return (
    <header className="@container border-b border-border">
      <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-[min(2cqh,0.625rem)] @xl:px-6 @3xl:grid @3xl:grid-cols-[1fr_auto_1fr] @3xl:py-[min(2cqh,0.875rem)]">
        <Button
          type="button"
          variant="ghost"
          aria-label="Back to decision"
          onClick={onBack}
          className="size-10 cursor-pointer justify-self-start gap-2 p-0 focus-visible:ring-foreground/60 motion-reduce:transition-none @3xl:-ms-3 @3xl:w-auto @3xl:px-3"
        >
          <ArrowLeft className="size-4.5 rtl:-scale-x-100" />
          <span className="hidden @3xl:inline">Back to decision</span>
        </Button>
        <Link
          to="/"
          replace
          aria-label="Blindspot"
          className="inline-flex min-h-10 items-center gap-2 rounded-md text-lg font-[650] tracking-[-0.04em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground @xl:text-xl"
        >
          <BlindspotMark className="size-5.5 shrink-0 @xl:size-6" />
          <span className="@max-[23rem]:hidden">Blindspot</span>
        </Link>
        <div className="ms-auto flex items-center gap-2 @xl:gap-4">
          <ThemeSwitcher />
          <Button
            type="button"
            aria-label="Save analysis"
            onClick={onSave}
            className="size-10 cursor-pointer gap-2 p-0 font-semibold focus-visible:ring-foreground/60 motion-reduce:transition-none @xl:w-auto @xl:px-4"
          >
            <Bookmark className="size-4.5" />
            <span className="hidden @xl:inline">Save</span>
          </Button>
        </div>
      </div>
    </header>
  );
}
