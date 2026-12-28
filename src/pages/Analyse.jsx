import { useEffect, useRef, useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { decisionExamples } from "@/data/decisionExamples";

const rotationInterval = 4000;
const fadeOutDuration = 150;
const decisionText =
  "col-start-1 row-start-1 p-4 leading-relaxed sm:p-5 md:text-lg";

export default function Analyse() {
  const formRef = useRef(null);
  const [showContext, setShowContext] = useState(false);
  const [exampleIndex, setExampleIndex] = useState(0);
  const [phase, setPhase] = useState(null);
  const example = decisionExamples[exampleIndex];
  const rotating = !showContext && phase !== null;
  const ContextIcon = showContext ? Minus : Plus;

  useEffect(() => {
    const form = formRef.current;
    const fields = Array.from(form.querySelectorAll("textarea"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncRotation() {
      const paused =
        showContext ||
        reducedMotion.matches ||
        fields.some(
          (field) => field.value !== "" || field === document.activeElement,
        );
      setPhase((current) => (paused ? null : (current ?? "ready")));
    }

    syncRotation();
    form.addEventListener("focusin", syncRotation);
    form.addEventListener("focusout", syncRotation);
    form.addEventListener("input", syncRotation);
    reducedMotion.addEventListener("change", syncRotation);
    return () => {
      form.removeEventListener("focusin", syncRotation);
      form.removeEventListener("focusout", syncRotation);
      form.removeEventListener("input", syncRotation);
      reducedMotion.removeEventListener("change", syncRotation);
    };
  }, [showContext]);

  useEffect(() => {
    if (!rotating) return;

    const fade = setTimeout(
      () => setPhase("out"),
      rotationInterval - fadeOutDuration,
    );
    const swap = setTimeout(() => {
      setExampleIndex((index) => (index + 1) % decisionExamples.length);
      setPhase("in");
    }, rotationInterval);

    return () => {
      clearTimeout(fade);
      clearTimeout(swap);
    };
  }, [rotating, exampleIndex]);

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 text-foreground sm:py-10">
      {/* Reserve scrollbar space and keep focused fields clear of the sticky header. */}
      <style>{`
        html {
          scrollbar-gutter: stable;
          scroll-padding-block: 8rem 4rem;
        }

        @media (prefers-reduced-motion: no-preference) {
          #decision[data-phase="out"]::placeholder {
            animation: decision-exit ${fadeOutDuration}ms ease-out forwards;
          }

          #decision[data-phase="in"]::placeholder {
            animation: decision-enter 200ms ease-out;
          }
        }

        @keyframes decision-exit {
          to { opacity: 0; transform: translateY(-4px); }
        }

        @keyframes decision-enter {
          from { opacity: 0; transform: translateY(4px); }
        }
      `}</style>

      <header className="mb-7 text-center sm:mb-12">
        <h1 className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance sm:text-[2.625rem]">
          What's on your mind?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-balance text-muted-foreground sm:text-base">
          Describe your decision and uncover what you might be missing.
        </p>
      </header>

      <form
        ref={formRef}
        className="space-y-5 sm:space-y-6 [&_textarea]:border-foreground/47 [&_textarea]:focus-visible:border-foreground [&_textarea]:focus-visible:ring-foreground/10"
      >
        {/* Decision */}
        <div className="space-y-2.5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <Label
              htmlFor="decision"
              className="flex-wrap items-baseline text-base font-semibold"
            >
              Your decision
              <span
                aria-hidden="true"
                className="text-xs font-normal text-muted-foreground"
              >
                Required
              </span>
            </Label>
            <p id="decision-hint" className="text-xs text-muted-foreground">
              15–500 characters
            </p>
          </div>
          <div className="grid grid-cols-1">
            {/* Reserve space for the tallest wrapped example at any text size. */}
            {decisionExamples.map(({ decision }) => (
              <span
                key={decision}
                aria-hidden="true"
                className={`${decisionText} invisible border wrap-anywhere`}
              >
                {decision}
              </span>
            ))}
            <Textarea
              id="decision"
              name="decision"
              aria-describedby="decision-hint"
              placeholder={example.decision}
              data-phase={rotating ? phase : undefined}
              className={`${decisionText} min-h-32 rounded-xl sm:min-h-40`}
              required
              minLength={15}
              maxLength={500}
            />
          </div>
        </div>

        <div>
          <button
            type="button"
            onClick={() => setShowContext(!showContext)}
            aria-expanded={showContext}
            aria-controls="additional-context"
            aria-describedby="context-help"
            className="group flex min-h-11 w-full cursor-pointer items-center gap-2.5 rounded-md text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <ContextIcon aria-hidden="true" className="size-4.5 shrink-0" />
            <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-2 text-[0.9375rem] font-semibold wrap-anywhere">
              {showContext ? "Hide extra context" : "Add more context"}
              <span className="text-xs font-normal text-muted-foreground">
                Optional
              </span>
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4.5 shrink-0 text-muted-foreground group-hover:text-foreground group-aria-expanded:rotate-180 motion-safe:transition-transform"
            />
          </button>
          <p
            id="context-help"
            className="ps-7 text-sm text-balance text-muted-foreground"
          >
            Your goals and constraints help Blindspot focus on relevant risks.
          </p>
        </div>

        <div
          id="additional-context"
          hidden={!showContext}
          className="space-y-6 [&_label]:text-sm/5 [&_label]:font-semibold [&_textarea]:min-h-20 [&_textarea]:px-3.5 [&_textarea]:py-3 [&_textarea]:leading-relaxed"
        >
          {/* Context */}
          <div className="space-y-2">
            <Label htmlFor="context">What's the background?</Label>
            <Textarea
              id="context"
              name="context"
              placeholder={example.context}
              maxLength={2000}
            />
          </div>

          {/* Desired outcome */}
          <div className="space-y-2">
            <Label htmlFor="outcome">What are you hoping to achieve?</Label>
            <Textarea
              id="outcome"
              name="outcome"
              placeholder={example.outcome}
              maxLength={1000}
            />
          </div>

          {/* Constraints */}
          <div className="space-y-2">
            <Label htmlFor="constraints">
              What limitations are you facing?
            </Label>
            <Textarea
              id="constraints"
              name="constraints"
              placeholder={example.constraints}
              maxLength={1000}
            />
          </div>

          {/* Concerns */}
          <div className="space-y-2">
            <Label htmlFor="concerns">What are you uncertain about?</Label>
            <Textarea
              id="concerns"
              name="concerns"
              placeholder={example.concerns}
              maxLength={1000}
            />
          </div>
        </div>

        <Button
          type="button"
          className="h-auto min-h-12 w-full cursor-pointer text-[0.9375rem] font-semibold whitespace-normal focus-visible:ring-foreground/50"
        >
          Analyse decision
        </Button>
      </form>
    </main>
  );
}
