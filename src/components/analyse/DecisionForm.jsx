import { useState } from "react";
import { decisionExamples } from "@/data/decisionExamples";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChevronDown, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdditionalContext from "./AdditionalContext";
import usePlaceholderRotation from "@/hooks/usePlaceholderRotation";
import { useLocation, useNavigate } from "react-router";
import AuthRequiredModal from "@/components/auth/AuthRequiredModal";
import { startGuestAnalysis } from "@/lib/guestAnalysis";

const decisionText =
  "col-start-1 row-start-1 p-4 leading-relaxed sm:p-5 md:text-lg";

export default function DecisionForm() {
  const location = useLocation();
  const navigate = useNavigate();
  const [showContext, setShowContext] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  const [formData, setFormData] = useState({
    decision: location.state?.decision ?? "",
    context: "",
    outcome: "",
    constraints: "",
    concerns: "",
  });

  const { example, phase, rotating, fadeOutDuration } = usePlaceholderRotation(
    formData.decision,
  );

  const [errors, setErrors] = useState({});

  const ContextIcon = showContext ? Minus : Plus;

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  }

  function validateForm() {
    const errors = {};
    for (const [key, value] of Object.entries(formData)) {
      const trimmedValue = value.trim();

      if (key === "decision") {
        if (!trimmedValue) {
          errors.decision = "Decision is required.";
        } else if (trimmedValue.length < 15) {
          errors.decision = "Decision is too short";
        } else if (trimmedValue.length > 500) {
          errors.decision = "Decision is too long";
        }
      } else {
        const maxLength = key === "context" ? 2000 : 1000;

        if (trimmedValue.length > maxLength) {
          errors[key] = `${key} is too long`;
        }
      }
    }
    return errors;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const validateErrors = validateForm();
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length !== 0) {
      const firstInvalidField = Object.keys(validateErrors)[0];

      document.getElementById(firstInvalidField)?.focus();

      return;
    }

    const payload = {};
    for (const [key, value] of Object.entries(formData)) {
      payload[key] = value.trim();
    }
    const id = startGuestAnalysis(payload);
    if (!id) {
      setShowAuthModal(true);
      return;
    }

    navigate(`/analyse/${id}`, { state: { decisionKey: location.key } });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 sm:space-y-6 [&_textarea]:border-foreground/47 [&_textarea]:not-aria-invalid:focus-visible:border-foreground [&_textarea]:not-aria-invalid:focus-visible:ring-foreground/10"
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
            aria-describedby={
              errors.decision ? "decision-hint decision-error" : "decision-hint"
            }
            aria-invalid={!!errors.decision}
            placeholder={example.decision}
            data-phase={rotating ? phase : undefined}
            className={`${decisionText} min-h-32 rounded-xl sm:min-h-40`}
            required
            minLength={15}
            maxLength={500}
            value={formData.decision}
            onChange={handleChange}
          />
        </div>
      </div>

      {errors.decision && (
        <p id="decision-error" className="text-sm text-destructive">
          {errors.decision}
        </p>
      )}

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

      <AdditionalContext
        showContext={showContext}
        formData={formData}
        errors={errors}
        handleChange={handleChange}
      />

      <Button
        type="submit"
        className="h-auto min-h-12 w-full cursor-pointer text-[0.9375rem] font-semibold whitespace-normal focus-visible:ring-foreground/50"
      >
        Analyse decision
      </Button>
      <AuthRequiredModal
        open={showAuthModal}
        onOpenChange={setShowAuthModal}
        description="You've used your free analysis in this browser. Sign in or create a free account to analyse another decision."
      />
    </form>
  );
}
