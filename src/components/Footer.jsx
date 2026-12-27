const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t border-border py-8 text-sm text-muted-foreground md:py-10">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="inline-flex items-center gap-2 text-lg font-[650] tracking-[-0.04em] text-foreground">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="size-5 shrink-0 fill-current"
          >
            <path
              fillRule="evenodd"
              d="M12 0a12 12 0 1 0 0 24 12 12 0 1 0 0-24Zm3 4.5a5 5 0 1 0 0 10 5 5 0 1 0 0-10Z"
            />
          </svg>
          Blindspot
        </span>
        <small className="text-[0.8125rem]">© {currentYear}</small>
      </div>
      <p dir="auto" className="text-balance">
        Built to help you think,{" "}
        <em className="font-serif text-base">not to think for you.</em>
      </p>
    </footer>
  );
}
