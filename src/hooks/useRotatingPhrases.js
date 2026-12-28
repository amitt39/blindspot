import { useEffect, useRef, useState } from "react";

const phrases = [
  "take the offer?",
  "buy or rent?",
  "trust my instincts?",
  "pursue my passion?",
  "give it another chance?",
  "take a year off?",
];

export default function useRotatingPhrases() {
  const sectionRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [motionEnabled, setMotionEnabled] = useState(false);
  const [idle, setIdle] = useState(true);
  const rotating = motionEnabled && idle;

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const updateMotion = () =>
      setMotionEnabled(visible && !reducedMotion.matches);
    const observer = new IntersectionObserver((entries) => {
      visible = entries.at(-1).isIntersecting;
      updateMotion();
    });

    observer.observe(sectionRef.current);
    reducedMotion.addEventListener("change", updateMotion);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", updateMotion);
    };
  }, []);

  useEffect(() => {
    if (!rotating) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % phrases.length),
      3000,
    );
    return () => clearInterval(timer);
  }, [rotating]);

  function updateIdle(event) {
    setIdle(event.currentTarget.matches(":placeholder-shown:not(:focus)"));
  }

  return { index, sectionRef, updateIdle, rotating, phrases };
}
