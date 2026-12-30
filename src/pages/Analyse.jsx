import { useEffect } from "react";
import { useBlocker } from "react-router";
import DecisionForm from "@/components/analyse/DecisionForm";

export default function Analyse() {
  // Forward to a discarded result must leave the form and any new draft intact.
  const blocker = useBlocker(
    ({ historyAction, currentLocation, nextLocation }) =>
      historyAction === "POP" &&
      nextLocation.state?.decisionKey === currentLocation.key,
  );

  useEffect(() => {
    if (blocker.state === "blocked") blocker.reset();
  }, [blocker]);

  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 text-foreground sm:py-10">
      {/* Reserve scrollbar space and keep focused fields clear of the sticky header. */}
      <style>
        {`
        html {
          scroll-padding-block: 8rem 4rem;
        }`}
      </style>

      <header className="mb-7 text-center sm:mb-12">
        <h1 className="text-3xl leading-tight font-semibold tracking-[-0.04em] text-balance sm:text-[2.625rem]">
          What's on your mind?
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-balance text-muted-foreground sm:text-base">
          Describe your decision and uncover what you might be missing.
        </p>
      </header>
      <DecisionForm />
    </main>
  );
}
