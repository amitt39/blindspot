import { useState } from "react";
import { decisionExamples } from "@/data/decisionExamples";
import { ChevronDown } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdditionalContext from "./AdditionalContext";
import usePlaceholderRotation from "@/hooks/usePlaceholderRotation";

const decisionText =
  "col-start-1 row-start-1 p-4 leading-relaxed sm:p-5 md:text-lg";

export default function DecisionForm() {
  const [showContext, setShowContext] = useState(false);
  const { formRef, example, phase, rotating, fadeOutDuration } =
    usePlaceholderRotation(showContext);

  const ContextIcon = showContext ? Minus : Plus;

  return (
    <form
      ref={formRef}
      className="space-y-5 sm:space-y-6 [&_textarea]:border-foreground/47 [&_textarea]:focus-visible:border-foreground [&_textarea]:focus-visible:ring-foreground/10"
    >
      <style>
        {`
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
        }`}
      </style>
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

      <AdditionalContext showContext={showContext} example={example} />

      <Button
        type="button"
        className="h-auto min-h-12 w-full cursor-pointer text-[0.9375rem] font-semibold whitespace-normal focus-visible:ring-foreground/50"
      >
        Analyse decision
      </Button>
    </form>
  );
}
