export default function Philosophy() {
  return (
    <section className="@container py-16 wrap-anywhere text-foreground md:py-24 lg:py-28">
      <div className="grid gap-8 @4xl:grid-cols-[2fr_minmax(23rem,1fr)]">
        <h2 className="max-w-[24ch] text-3xl leading-[1.1] font-semibold tracking-[-0.04em] text-balance @lg:text-[clamp(2.25rem,4.4cqi,3.25rem)]">
          The biggest risks are often the ones we don't see.
        </h2>
        <div className="max-w-[48ch] space-y-5 leading-relaxed text-pretty @lg:text-lg @4xl:pt-1">
          <p className="text-muted-foreground">
            Our decisions are shaped by assumptions, biases and incomplete
            perspectives.
          </p>
          <p className="font-medium">
            Blindspot doesn't decide for you. It helps you see what you might be
            missing.
          </p>
        </div>
      </div>
    </section>
  );
}
