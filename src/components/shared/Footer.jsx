import BlindspotMark from "./BlindspotMark";
import ThemeSwitcher from "./ThemeSwitcher";

const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-5 py-8 text-sm text-muted-foreground max-[17rem]:gap-x-2 md:flex md:flex-wrap md:justify-between md:gap-x-8 md:gap-y-3 md:py-6">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2 text-lg font-[650] tracking-[-0.04em] text-foreground">
          <BlindspotMark className="size-5 shrink-0" />
          Blindspot
        </span>
        <small className="text-[0.8125rem]">© {currentYear}</small>
      </div>
      <p dir="auto" className="text-balance max-md:col-span-full max-md:row-start-2 max-md:text-center">
        Built to help you think,{" "}
        <em className="font-serif text-base">not to think for you.</em>
      </p>
      <ThemeSwitcher />
    </footer>
  );
}
