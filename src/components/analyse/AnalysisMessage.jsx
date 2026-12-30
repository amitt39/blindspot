import {
  CircleHelp,
  Compass,
  Layers,
  Split,
  TriangleAlert,
} from "lucide-react";

const sections = [
  { key: "assumptions", title: "Hidden assumptions", icon: Layers },
  { key: "risks", title: "Potential risks", icon: TriangleAlert },
  { key: "perspectives", title: "Alternative perspectives", icon: Split },
  { key: "questions", title: "Questions to consider", icon: CircleHelp },
  { key: "assessment", title: "Overall assessment", icon: Compass },
];

export default function AnalysisMessage({ result }) {
  return (
    <article aria-label="Decision analysis" className="divide-y divide-border">
      {sections.map(({ key, title, icon: Icon }) => (
        <section
          key={key}
          className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 py-6 first:pt-0 last:pb-0 sm:items-start sm:gap-x-4 sm:gap-y-2 sm:py-8"
        >
          <span className="grid size-9 place-items-center rounded-lg bg-muted sm:row-span-2 sm:size-10">
            <Icon aria-hidden="true" className="size-5" />
          </span>
          <h2 className="text-lg leading-snug font-semibold tracking-tight sm:pt-1 sm:text-xl">
            {title}
          </h2>
          {key === "assessment" ? (
            <p className="col-span-full leading-relaxed text-pretty sm:col-span-1 sm:text-lg">
              {result[key]}
            </p>
          ) : (
            <ul className="col-span-full list-disc space-y-2 ps-5 leading-relaxed text-pretty text-foreground/80 marker:text-muted-foreground sm:col-span-1">
              {result[key].map((item) => (
                <li key={item} className="ps-1">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </article>
  );
}
