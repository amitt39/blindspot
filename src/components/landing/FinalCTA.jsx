import { useNavigate } from "react-router";
import { useState } from "react";
import styles from "./FinalCTA.module.css";
import useRotatingPhrases from "@/hooks/useRotatingPhrases";

export default function FinalCTA() {
  const navigate = useNavigate();

  const { index, sectionRef, updateIdle, rotating, phrases } =
    useRotatingPhrases();

  const [decision, setDecision] = useState("");

  function handleChange(e) {
    setDecision(e.target.value);
  }

  function handleSubmit(e) {
    e.preventDefault();
    navigate("/analyse", { state: { decision: decision.trim() } });
  }

  return (
    <section
      ref={sectionRef}
      className="@container pb-24 wrap-anywhere text-foreground md:pb-36"
    >
      <h2 className="font-[550] tracking-tight text-balance @2xl:text-xl">
        <label htmlFor="final-decision" dir="auto" className="cursor-text">
          Write the question you keep coming back to.
        </label>
      </h2>
      <form
        onSubmit={handleSubmit}
        className="mt-4 flex flex-wrap items-center gap-3 border-b border-foreground/50 pb-3 focus-within:border-foreground focus-within:shadow-[0_1px_currentColor] hover:border-foreground motion-safe:transition-[border-color,box-shadow] @2xl:mt-6 @2xl:gap-8 @2xl:pb-5"
      >
        <div className="grid min-w-0 grow basis-40 grid-cols-1 text-[clamp(1.25rem,3.8cqi,3rem)] leading-[1.4]">
          <textarea
            id="final-decision"
            name="decision"
            dir="auto"
            maxLength={500}
            rows={2}
            placeholder=" "
            aria-describedby="decision-example"
            onFocus={updateIdle}
            onInput={updateIdle}
            onBlur={updateIdle}
            className="col-start-1 row-start-1 field-sizing-content max-h-[6lh] w-full min-w-0 resize-none overflow-y-auto bg-transparent py-[0.4em] font-medium tracking-tight wrap-anywhere caret-foreground focus:outline-hidden"
            value={decision}
            onChange={handleChange}
          />
          <span
            aria-hidden="true"
            data-rotating={rotating || undefined}
            className={`${styles.example} pointer-events-none col-start-1 row-start-1 grid min-w-0 grid-cols-[auto_1fr] items-baseline self-center font-semibold tracking-[-0.05em] text-balance`}
          >
            <bdi className="whitespace-pre">Should I </bdi>
            <em className="grid min-w-0 grid-cols-1 font-serif font-normal tracking-tight text-muted-foreground">
              {phrases.map((phrase, i) => (
                <span
                  key={phrase}
                  data-current={i === index || undefined}
                  data-previous={
                    (i + 1) % phrases.length === index || undefined
                  }
                  className={`${styles.phrase} col-start-1 row-start-1`}
                >
                  {phrase}
                </span>
              ))}
            </em>
          </span>
          <span id="decision-example" hidden>
            For example, Should I {phrases[index]}
          </span>
        </div>
        <button
          type="submit"
          aria-label="Analyse decision"
          className="group ms-auto size-[clamp(2.25rem,5.4cqi,4.125rem)] shrink-0 rounded-full bg-primary text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 88 88"
            className="size-full rtl:-scale-x-100"
          >
            <circle cx="56" cy="32" r="21" fill="currentColor" />
            <g
              className="origin-[42px_46px] motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out motion-safe:group-hover:scale-120"
              fill="none"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M25 63 56 32" stroke="currentColor" />
              <path d="M42 46 63 25M48 25H63V40" className="stroke-primary" />
            </g>
          </svg>
        </button>
      </form>
    </section>
  );
}
