import styles from "./FinalCTA.module.css";

export default function FinalCTA() {
  return (
    <section className="@container pb-24 wrap-anywhere text-foreground md:pb-36">
      <h2 className="font-[550] tracking-tight text-balance @2xl:text-xl">
        <label htmlFor="final-decision" dir="auto" className="cursor-text">
          Write the question you keep coming back to.
        </label>
      </h2>
      <div className="mt-4 flex flex-wrap items-center gap-3 border-b border-foreground/50 pb-3 focus-within:border-foreground focus-within:shadow-[0_1px_currentColor] hover:border-foreground motion-safe:transition-[border-color,box-shadow] @2xl:mt-6 @2xl:gap-8 @2xl:pb-5">
        <div className="grid min-w-0 grow basis-40 grid-cols-1 text-[clamp(1.25rem,3.8cqi,3rem)] leading-[1.4]">
          <textarea
            id="final-decision"
            name="decision"
            dir="auto"
            rows={2}
            placeholder=" "
            aria-describedby="decision-example"
            className="col-start-1 row-start-1 field-sizing-content max-h-[6lh] w-full min-w-0 resize-none overflow-y-auto bg-transparent py-[0.4em] font-medium tracking-tight wrap-anywhere caret-foreground focus:outline-hidden"
          />
          <span
            id="decision-example"
            aria-hidden="true"
            className={`${styles.example} pointer-events-none col-start-1 row-start-1 self-center font-semibold tracking-[-0.05em] text-balance`}
          >
            <span className="sr-only">For example, </span>
            <bdi>
              Should I{" "}
              <em className="font-serif font-normal tracking-tight text-muted-foreground">
                take the offer?
              </em>
            </bdi>
          </span>
        </div>
        <button
          type="button"
          disabled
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
      </div>
    </section>
  );
}
