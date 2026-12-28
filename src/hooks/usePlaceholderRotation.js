import { useRef, useEffect, useState } from "react";
import { decisionExamples } from "@/data/decisionExamples";

const rotationInterval = 4000;
const fadeOutDuration = 150;

export default function usePlaceholderRotation(showContext) {
  const formRef = useRef(null);
  const [exampleIndex, setExampleIndex] = useState(0);
  const [phase, setPhase] = useState(null);
  const example = decisionExamples[exampleIndex];
  const rotating = !showContext && phase !== null;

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

  return {
    formRef,
    example,
    phase,
    rotating,
    fadeOutDuration,
  };
}
