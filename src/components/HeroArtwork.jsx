export default function HeroArtwork() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -inset-x-4 top-0 -bottom-10 -z-10 hidden overflow-hidden font-medium leading-none whitespace-nowrap text-foreground/11 select-none forced-colors:invisible @min-[62rem]:block *:absolute"
    >
      <span className="top-[13%] -left-1 mask-[linear-gradient(to_right,transparent_2%,black_45%,#0004)] text-[3.1cqi] tracking-tighter blur-[0.5px]">
        Assumptions
      </span>
      <span className="top-[7%] right-[17%] mask-[linear-gradient(115deg,#0002,black_55%,#0006)] text-[2.3cqi] tracking-tighter text-foreground/10 blur-[0.85px]">
        Perspective
      </span>
      <span className="bottom-[32%] left-[6%] mask-[linear-gradient(110deg,#0004,black_45%,#0009_87%,transparent)] pr-[0.3em] font-serif text-[3.2cqi] font-normal text-foreground/12 italic">
        What if<span className="ms-[0.07em]">?</span>
      </span>
      <span className="bottom-[10%] left-[27%] mask-[linear-gradient(125deg,#0006,black,#0007)] text-[1.8cqi] tracking-tighter text-foreground/9 blur-[0.6px]">
        Bias
      </span>
      <span className="-right-2 bottom-[23%] mask-[linear-gradient(to_right,#0005,black_40%,transparent_95%)] text-[2.8cqi] tracking-tighter blur-[0.6px]">
        Uncertainty
      </span>
    </div>
  );
}
