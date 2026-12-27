export default function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 top-0 -bottom-10 -z-10 hidden overflow-hidden text-[1.3cqi] leading-none font-medium tracking-tight whitespace-nowrap text-foreground/10 select-none forced-colors:invisible @min-[62rem]:block *:absolute"
    >
      {/* Background */}
      <span className="top-[40%] left-[8%] mask-[linear-gradient(130deg,#0006,black,#0009)] blur-[0.75px]">
        Doubt
      </span>
      <span className="top-[79%] left-[21%] text-[1.2cqi] text-foreground/9 blur-[0.6px]">
        Fear
      </span>
      <span className="top-[81%] left-[1%] mask-[linear-gradient(100deg,#0004,black_65%,#000b)] text-foreground/11 blur-[0.65px]">
        Consequences
      </span>
      <span className="top-[39%] right-[1%] mask-[linear-gradient(75deg,#000c,black_33%,#0004)] text-foreground/11 blur-[0.65px]">
        Trade-offs
      </span>
      <span className="top-[85%] right-[27%] mask-[linear-gradient(70deg,#0007,black,#0009)] text-[1.25cqi] blur-[0.7px]">
        Possibilities
      </span>

      {/* Midground */}
      <span className="top-[24%] left-[4%] text-[1.5cqi] text-foreground/12 blur-[0.4px]">
        Bias
      </span>
      <span className="top-[7%] right-[21%] text-[1.7cqi] text-foreground/14 blur-[0.5px]">
        Uncertainty
      </span>
      <span className="top-1/4 right-[10%] text-[1.5cqi] text-foreground/13 blur-[0.3px]">
        Risk
      </span>
      <span className="top-[79%] right-[16%] text-[1.6cqi] text-foreground/12 blur-[0.5px]">
        Alternatives
      </span>

      {/* Foreground */}
      <span className="top-[11%] left-[10%] text-[2.2cqi] tracking-[-0.035em] text-foreground/18">
        Assumptions
      </span>
      <span className="top-[57%] right-[6%] text-[2cqi] tracking-[-0.035em] text-foreground/16">
        Perspective
      </span>
      <span className="top-[63%] left-[8%] font-serif text-[2.5cqi] font-normal tracking-normal text-foreground/20 italic">
        What if<span className="ms-[0.07em]">?</span>
      </span>
    </div>
  );
}
