import {
  ArrowUp,
  BriefcaseBusiness,
  CalendarDays,
  Circle,
  CircleCheck,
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

function DescribePreview() {
  const topics = [
    Compass, House, BriefcaseBusiness, GraduationCap, Globe, Heart,
    Laptop, Target, Rocket, Lightbulb, UsersRound, Wallet,
    MapPin, Plane,
  ];

  return (
    <>
      <div className="absolute inset-0 mx-auto grid max-w-md place-content-center mask-[radial-gradient(ellipse_50%_50%,black_27%,transparent)]">
        <div className="grid w-max grid-cols-6 gap-2 text-muted-foreground">
          {topics.map((Icon) => (
            <span
              key={Icon.displayName}
              className="grid size-11 place-items-center rounded-xl border border-border bg-card shadow-xs nth-8:col-start-6 @xs:size-13 @sm:size-15"
            >
              <Icon className="size-5" />
            </span>
          ))}
        </div>
      </div>
      <div className="relative flex w-[calc(100%-2rem)] max-w-64 items-center justify-between gap-2 rounded-xl border border-input bg-card p-2 ps-3 shadow-sm">
        <span>
          Should I switch careers?
          <span className="ms-0.5 border-s border-foreground" />
        </span>
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">
          <ArrowUp className="size-4" />
        </span>
      </div>
    </>
  );
}

function AnalysePreview() {
  return (
    <div className="flex size-full max-w-md justify-center pt-9 mask-[radial-gradient(ellipse_52%_62%_at_41%_35%,black_30%,transparent)] @xs:pt-12">
      <div className="relative w-3/4 max-w-72 @xs:w-2/3">
        <div className="absolute inset-0 -rotate-12 rounded-xl border border-border bg-card" />
        <div className="absolute inset-0 -rotate-6 rounded-xl border border-border bg-card" />
        <div className="relative min-h-full rounded-xl border border-border bg-card p-4 shadow-sm @xs:p-5">
          <div className="flex items-center gap-2 font-semibold">
            <Layers className="size-4 shrink-0" />
            Hidden assumptions
          </div>
          <p className="mt-2 text-card-foreground/75">
            A new career will make you happier.
          </p>
          <div className="mt-4 flex items-center gap-2 border-t border-border pt-3 font-semibold">
            <TriangleAlert className="size-4 shrink-0" />
            Potential risks
          </div>
          <p className="mt-2 text-card-foreground/75">A temporary drop in income.</p>
        </div>
      </div>
    </div>
  );
}

function ReflectPreview() {
  const branch = "flex items-center gap-2 pt-3 before:h-px before:w-3 before:shrink-0 before:bg-foreground/20";

  return (
    <div className="flex size-full max-w-sm items-center justify-center mask-[radial-gradient(ellipse_52%_57%_at_41%_40%,black_24%,transparent)]">
      <div className="w-[calc(100%-2rem)] max-w-56">
        <div className="flex items-center gap-2 font-semibold">
          <span className="grid size-7 place-items-center rounded-full border border-border bg-card">
            <NotebookPen className="size-4" />
          </span>
          My reflection
        </div>
        <div className="ms-3.5 border-s border-foreground/20 [&_svg]:size-4 [&_svg]:shrink-0">
          <div className={branch}>
            <Split />
            <span className="font-semibold">Explore a new field</span>
          </div>
          <div className="ms-7 border-s border-foreground/20">
            <div className={branch}>
              <CircleCheck />
              Talk to a mentor
            </div>
            <div className={branch}>
              <Circle />
              Try a side project
            </div>
          </div>
          <div className={branch}>
            <CalendarDays />
            Revisit in a month
          </div>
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

export default function HowItWorks() {
  return (
    <section className="@container pb-16 text-foreground md:pb-24">
      <h2 className="text-[clamp(1.375rem,8cqi,1.875rem)] leading-[1.2] font-semibold tracking-tight text-foreground/50 @max-xs:text-foreground/60 @3xl:text-[clamp(2rem,3.33cqi,2.5rem)]">
        {steps.map(({ number, statement }) => (
          <span key={number} className="group block first:text-foreground">
            {statement}
            <sup
              aria-hidden="true"
              className="ms-1 font-mono text-[max(0.32em,0.625rem)] font-medium tracking-normal text-muted-foreground group-first:text-foreground"
            >
              {number}
            </sup>
          </span>
        ))}
      </h2>

      <ol className="mt-9 grid grid-cols-1 gap-x-4 gap-y-10 @min-[45rem]:mt-12 @min-[45rem]:grid-cols-3">
        {steps.map(({ number, title, description, preview }) => (
          <li key={number} className="group @container">
            <div
              aria-hidden="true"
              className="relative flex h-[clamp(12rem,64cqi,16rem)] items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-muted text-xs font-medium text-card-foreground group-first:border-border @max-[14rem]:[zoom:0.6] @xs:text-sm dark:bg-background"
            >
              {preview}
            </div>
            <div className="px-1.5">
              <div
                aria-hidden="true"
                className="mt-5 flex items-center gap-3 font-mono text-xs text-muted-foreground group-first:text-foreground"
              >
                {number}
                <span className="h-px flex-1 bg-border">
                  <span className="hidden h-full w-1/4 bg-primary group-first:block" />
                </span>
              </div>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-pretty text-foreground/75">
                {description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
