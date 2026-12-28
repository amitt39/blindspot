import { useEffect, useRef, useState } from "react";
import {
  ArrowUp,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  Compass,
  Globe,
  GraduationCap,
  Heart,
  House,
  Laptop,
  Layers,
  Lightbulb,
  MapPin,
  NotebookPen,
  Plane,
  Rocket,
  Split,
  Target,
  TriangleAlert,
  UsersRound,
  Wallet,
} from "lucide-react";
import styles from "./HowItWorks.module.css";

const decision = "Should I lend money to a close friend?";

function DescribePreview() {
  const topics = [
    [Compass, 5], [House, 2], [BriefcaseBusiness, 0], [GraduationCap, 1], [Globe, 3], [Heart, 6],
    [Laptop, 4], [Target, 4],
    [Rocket, 6], [Lightbulb, 3], [UsersRound, 1], [Wallet, 0], [MapPin, 2], [Plane, 5],
  ];

  return (
    <>
      <div className={`${styles.artwork} absolute inset-0 mx-auto grid max-w-md place-content-center`}>
        <div className={`${styles.topics} grid w-max grid-cols-6 gap-2 text-muted-foreground`}>
          {topics.map(([Icon, order]) => (
            <span
              key={Icon.displayName}
              style={{ "--order": order }}
              className="grid size-11 place-items-center rounded-xl border border-border bg-card shadow-xs nth-8:col-start-6 @xs:size-13 @sm:size-15"
            >
              <Icon className="size-5" />
            </span>
          ))}
        </div>
      </div>
      <div className="relative flex w-[calc(100%-2rem)] max-w-64 items-center justify-between gap-2 rounded-xl border border-input bg-card p-2 ps-3 shadow-sm">
        <span className={styles.decision} data-placeholder="Your decision…">
          {Array.from(decision, (letter, index) => (
            <span key={index} style={{ "--order": index }}>
              {letter}
            </span>
          ))}
        </span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <ArrowUp className="size-4" />
        </span>
      </div>
    </>
  );
}

const analysis = [
  { icon: Layers, title: "Hidden assumptions", text: "They’ll pay me back on time." },
  { icon: TriangleAlert, title: "Potential risks", text: "A delay could strain our trust." },
  { icon: Split, title: "Alternative perspectives", text: "Could I help in another way?" },
];

function AnalysePreview() {
  return (
    <div className={`${styles.artwork} flex size-full max-w-md justify-center`}>
      <div className={`${styles.stack} relative w-[calc(100%-2rem)] max-w-72`}>
        {analysis.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className={`${styles.analysisCard} absolute w-full rounded-xl border border-border bg-card px-3 py-2 shadow-sm @xs:px-4 @min-[22rem]:py-3`}
          >
            <div className="flex items-center gap-2 font-semibold">
              <Icon className="size-4 shrink-0" />
              {title}
            </div>
            <p className="mt-1 text-card-foreground/75">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReflectPreview() {
  const actions = ["Can I afford a loss?", "Would we feel equal?", "When can they pay?"];

  return (
    <div className={`${styles.artwork} flex size-full max-w-80 items-center justify-center`}>
      <div className="w-[calc(100%-2rem)] max-w-44">
        <div className="flex items-center gap-2.5 font-semibold">
          <span className="grid size-8 place-items-center rounded-xl border border-border bg-card shadow-xs">
            <NotebookPen className="size-4" />
          </span>
          My reflection
        </div>
        <div className="ms-1.5">
          {actions.map((action, index) => (
            <div
              key={action}
              style={{ "--order": index }}
              className={`${styles.action} relative flex items-center gap-4 pt-4 @xs:pt-5`}
            >
              <span className={`${styles.node} grid size-5 shrink-0 place-items-center rounded-full border border-foreground/25 bg-card`}>
                {index === actions.length - 1 ? (
                  <CalendarDays className="size-3" />
                ) : (
                  <Check className={styles.check} size={13} strokeWidth={3} />
                )}
              </span>
              <span>{action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const steps = [
  {
    number: "01",
    statement: "Describe your decision.",
    title: "Describe",
    description: "Share the choice you’re facing, your options and what matters to you.",
    preview: <DescribePreview />,
  },
  {
    number: "02",
    statement: "Uncover your blind spots.",
    title: "Analyse",
    description: "Explore hidden assumptions, potential risks and alternatives you may have missed.",
    preview: <AnalysePreview />,
  },
  {
    number: "03",
    statement: "Decide with clarity.",
    title: "Reflect",
    description: "Weigh the trade-offs and decide what to try before you commit.",
    preview: <ReflectPreview />,
  },
];

// A new run restarts only the selected artwork and its progress bar.
function startRun(current, number, visible) {
  return {
    number,
    runs: { ...current.runs, [number]: (current.runs[number] ?? 0) + 1 },
    visible,
  };
}

const visibilityThreshold = 0.5;

// Follow the grid's container breakpoint, including changes to its parent width.
function cardsAreStacked(cards) {
  const [first, second] = steps;
  return cards[first.number]?.offsetTop !== cards[second.number]?.offsetTop;
}

function distanceFromCenter(card) {
  const { top, bottom, height } = card.getBoundingClientRect();
  const visible = Math.min(bottom, window.innerHeight) - Math.max(top, 0);
  if (visible < height * visibilityThreshold) return Infinity;
  return Math.abs(top + height / 2 - window.innerHeight / 2);
}

export default function HowItWorks() {
  const sectionRef = useRef(null);
  const cards = useRef({});
  const scrollTarget = useRef(null);
  const [stacked, setStacked] = useState(null);
  const [playback, setPlayback] = useState(() => {
    const visible = typeof IntersectionObserver === "undefined";
    return { number: visible ? steps[0].number : null, runs: {}, visible };
  });

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      setStacked(cardsAreStacked(cards.current));
    });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (stacked !== false || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver((entries) => {
      const visible = entries.at(-1).isIntersecting;
      setPlayback((current) => {
        if (current.visible === visible) return current;
        if (!visible) return { ...current, visible };
        return {
          number: current.pending ?? current.number ?? steps[0].number,
          runs: current.runs,
          visible,
        };
      });
    });

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [stacked]);

  useEffect(() => {
    if (!stacked || typeof IntersectionObserver === "undefined") return;

    let multipleVisible = false;
    let scrollTimer;

    function syncPlayback() {
      // A resize can move the cards into one row before the observer disconnects.
      if (!cardsAreStacked(cards.current)) return;

      // Read all three positions together, even if a fast scroll skipped a card.
      let closest = null;
      let distance = Infinity;
      let visibleCount = 0;
      for (const { number } of steps) {
        const offset = distanceFromCenter(cards.current[number]);
        if (!Number.isFinite(offset)) continue;
        visibleCount++;
        if (offset < distance) {
          closest = number;
          distance = offset;
        }
      }
      multipleVisible = visibleCount > 1;

      // Ignore cards passed on the way to a heading's destination.
      const target = scrollTarget.current;
      if (target && target !== closest) return;
      clearTimeout(scrollTimer);
      scrollTarget.current = null;
      setPlayback((current) => {
        if (!closest) return current.visible ? { ...current, visible: false } : current;
        if (current.number === closest && current.visible) return current;
        if (target === closest) return { ...current, visible: true };
        return startRun(current, closest, true);
      });
    }

    const observer = new IntersectionObserver(syncPlayback, { threshold: [0, visibilityThreshold] });

    function onScroll() {
      // Two fully visible cards can trade places without crossing a threshold.
      if (multipleVisible || scrollTarget.current) syncPlayback();
      if (scrollTarget.current) {
        // Recover if a gesture interrupts smooth scrolling before the target arrives.
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(() => {
          if (!scrollTarget.current) return;
          scrollTarget.current = null;
          syncPlayback();
        }, 150);
      }
    }

    for (const { number } of steps) observer.observe(cards.current[number]);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", syncPlayback);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", syncPlayback);
      clearTimeout(scrollTimer);
      scrollTarget.current = null;
    };
  }, [stacked]);

  function play(number) {
    scrollTarget.current = null;
    setPlayback((current) => startRun(current, number, stacked || current.visible));
  }

  // Only the three-column layout advances when the progress animation ends.
  function advance(next) {
    if (stacked || !next) return;
    setPlayback((current) => {
      if (current.number !== playback.number || current.runs !== playback.runs) return current;
      // An animationend already queued on exit must wait for re-entry.
      if (!current.visible) return { ...current, pending: next.number };
      return { ...current, number: next.number };
    });
  }

  function playFromHeading(number) {
    const card = cards.current[number];
    if (stacked) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const visible = Number.isFinite(distanceFromCenter(card));
      scrollTarget.current = number;
      setPlayback((current) => startRun(current, number, visible));
      card.querySelector("button").focus({ preventScroll: true });
      card.scrollIntoView({ block: "center", behavior: reducedMotion ? "instant" : "smooth" });
      return;
    }
    if (card.getBoundingClientRect().bottom > window.innerHeight) {
      card.querySelector("button").focus({ preventScroll: true });
      card.scrollIntoView({ block: "nearest" });
    }
    play(number);
  }

  return (
    <section ref={sectionRef} className="@container pb-16 text-foreground md:pb-24">
      <h2 className="text-[clamp(1.375rem,8cqi,1.875rem)] leading-[1.2] font-semibold tracking-tight text-foreground/50 @max-xs:text-foreground/60 @3xl:text-[clamp(2rem,3.33cqi,2.5rem)]">
        {steps.map(({ number, statement }) => (
          <button
            key={number}
            type="button"
            aria-pressed={playback.number === number}
            onClick={() => playFromHeading(number)}
            className="group block cursor-pointer rounded-sm text-start hover:text-foreground/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground aria-pressed:text-foreground motion-safe:transition-colors"
          >
            {statement}
            <sup
              aria-hidden="true"
              className="ms-1 font-mono text-[max(0.32em,0.625rem)] font-medium tracking-normal text-muted-foreground group-aria-pressed:text-foreground"
            >
              {number}
            </sup>
          </button>
        ))}
      </h2>

      <ol className="mt-9 grid grid-cols-1 gap-x-4 gap-y-10 @min-[45rem]:mt-12 @min-[45rem]:grid-cols-3">
        {steps.map(({ number, title, description, preview }, index) => {
          const active = playback.number === number;
          const run = `${stacked}-${playback.runs[number] ?? 0}`;
          return (
            <li
              key={number}
              ref={(card) => { cards.current[number] = card; }}
              data-active={active || undefined}
              data-playing={active || undefined}
              className={`group @container relative scroll-mb-4 ${active && !playback.visible ? styles.paused : ""}`}
            >
              <div
                key={run}
                aria-hidden="true"
                className="relative flex h-[clamp(12rem,64cqi,16rem)] items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-muted text-xs font-medium text-card-foreground group-hover:border-border group-data-active:border-border @max-[14rem]:[zoom:0.6] @xs:text-sm dark:bg-background"
              >
                {preview}
              </div>
              <div className="px-1.5">
                <div
                  aria-hidden="true"
                  className="mt-5 flex items-center gap-3 font-mono text-xs text-muted-foreground group-data-active:text-foreground"
                >
                  {number}
                  <span className="h-px flex-1 bg-border">
                    {active && (
                      <span
                        key={run}
                        className={styles.progress}
                        onAnimationEnd={() => advance(steps[index + 1])}
                      />
                    )}
                  </span>
                </div>
                <h3 className="mt-3 font-semibold">
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => play(number)}
                    className="cursor-pointer text-muted-foreground outline-none after:absolute after:inset-0 after:rounded-2xl hover:text-foreground focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-foreground aria-pressed:text-foreground motion-safe:transition-colors"
                  >
                    {title}
                  </button>
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground group-data-active:text-foreground/75 motion-safe:transition-colors">
                  {description}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
