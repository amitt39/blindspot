import { useEffect, useState } from "react";
import { decisionExamples } from "@/data/decisionExamples";

const rotationInterval = 4000;
const fadeOutDuration = 150;

export default function usePlaceholderRotation(decision) {
  const [exampleIndex, setExampleIndex] = useState(0);
  const [phase, setPhase] = useState(null);

  const example = decisionExamples[exampleIndex];
  const rotating = decision === "" && phase !== null;

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncRotation() {
      const paused = decision !== "" || reducedMotion.matches;

      setPhase((current) => (paused ? null : (current ?? "ready")));
    }

    syncRotation();

    reducedMotion.addEventListener("change", syncRotation);

    return () => {
      reducedMotion.removeEventListener("change", syncRotation);
    };
  }, [decision]);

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

  return {
    example,
    phase,
    rotating,
    fadeOutDuration,
  };
}
