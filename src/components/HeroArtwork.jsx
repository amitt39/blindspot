export default function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 top-0 -bottom-10 -z-10 overflow-hidden text-[1.3cqi] leading-none font-medium tracking-tight whitespace-nowrap text-foreground/10 select-none forced-colors:invisible *:absolute"
    >
      {/* Background */}
      <span className="mask-[linear-gradient(130deg,#0006,black,#0009)] blur-[0.75px] @max-[62rem]:right-[5%] @max-[62rem]:bottom-32 @max-[62rem]:text-[clamp(0.6875rem,3cqi,0.8125rem)] @max-[46rem]:bottom-8 @max-[18rem]:bottom-4 @min-[62rem]:top-[40%] @min-[62rem]:left-[8%]">
        Doubt
      </span>
      <span className="top-[79%] left-[21%] text-[1.2cqi] text-foreground/9 blur-[0.6px] @max-[62rem]:hidden">
        Fear
      </span>
      <span className="top-[81%] left-[1%] mask-[linear-gradient(100deg,#0004,black_65%,#000b)] text-foreground/11 blur-[0.65px] @max-[62rem]:hidden">
        Consequences
      </span>
      <span className="top-[39%] right-[1%] mask-[linear-gradient(75deg,#000c,black_33%,#0004)] text-foreground/11 blur-[0.65px] @max-[62rem]:hidden">
        Trade-offs
      </span>
      <span className="top-[85%] right-[27%] mask-[linear-gradient(70deg,#0007,black,#0009)] text-[1.25cqi] blur-[0.7px] @max-[62rem]:hidden">
        Possibilities
      </span>

      {/* Midground */}
      <span className="left-[7%] text-[clamp(0.75rem,3.4cqi,0.875rem)] text-foreground/12 blur-[0.4px] @max-[62rem]:bottom-24 @max-[46rem]:bottom-18 @max-[18rem]:hidden @min-[62rem]:top-[24%] @min-[62rem]:left-[4%] @min-[62rem]:text-[1.5cqi]">
        Bias
      </span>
      <span className="top-3 right-[16%] text-[clamp(0.8125rem,3.6cqi,1rem)] text-foreground/14 blur-[0.5px] md:top-5 @min-[62rem]:top-[7%] @min-[62rem]:right-[21%] @min-[62rem]:text-[1.7cqi]">
        Uncertainty
      </span>
      <span className="top-1/4 right-[10%] text-[1.5cqi] text-foreground/13 blur-[0.3px] @max-[62rem]:hidden">
        Risk
      </span>
      <span className="top-[79%] right-[16%] text-[1.6cqi] text-foreground/12 blur-[0.5px] @max-[62rem]:hidden">
        Alternatives
      </span>

      {/* Foreground */}
      <span className="top-[11%] left-[10%] text-[2.2cqi] tracking-[-0.035em] text-foreground/18 @max-[62rem]:hidden">
        Assumptions
      </span>
      <span className="right-[12%] text-[max(1rem,2cqi)] tracking-[-0.035em] text-foreground/16 @max-lg:hidden @max-[62rem]:bottom-16 @min-[62rem]:top-[57%] @min-[62rem]:right-[6%]">
        Perspective
      </span>
      <span className="top-6 left-[11%] font-serif text-[clamp(1rem,5cqi,1.375rem)] font-normal tracking-normal text-foreground/20 italic md:top-10 @min-[62rem]:top-[63%] @min-[62rem]:left-[8%] @min-[62rem]:text-[2.5cqi]">
        What if<span className="ms-[0.07em]">?</span>
      </span>
    </div>
  );
}
