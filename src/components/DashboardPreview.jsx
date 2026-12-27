import { useState } from "react";
import {
  ChevronRight,
  FileText,
  Layers,
  PanelLeft,
  Split,
  TriangleAlert,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { demoDecisions } from "@/data/demoDecisions";

export default function DashboardPreview() {
  const [selectedId, setSelectedId] = useState(demoDecisions[0].id);

  const selectedDecision = demoDecisions.find(
    (decision) => decision.id === selectedId,
  );

  const sections = [
    {
      title: "Hidden assumptions",
      icon: Layers,
      items: selectedDecision.assumptions,
    },
    {
      title: "Potential risks",
      icon: TriangleAlert,
      items: selectedDecision.risks,
    },
    {
      title: "Alternative perspectives",
      icon: Split,
      items: selectedDecision.alternativePerspectives,
    },
  ];

  return (
    <section
      aria-label="Decision analysis preview"
      className="@container mt-6 flex w-full flex-wrap overflow-hidden rounded-2xl border border-border bg-card text-start wrap-anywhere text-card-foreground shadow-lg shadow-foreground/5 md:mt-8 dark:shadow-none mask-[linear-gradient(to_bottom,black_65%,transparent_100%)]"
    >
      <aside className="flex w-full flex-col gap-1.5 border-b border-sidebar-border bg-sidebar p-3 text-sidebar-foreground @max-3xs:px-1 @2xl:w-[max(16.5rem,31%)] @2xl:border-e @2xl:border-b-0 @2xl:py-4 @4xl:px-4">
        <h2 className="flex items-center gap-2.5 px-3 py-2 font-semibold @2xl:mb-3">
          <PanelLeft aria-hidden="true" className="size-4.5 @max-3xs:hidden" />
          Decisions
          <span className="ms-auto rounded-md bg-sidebar-foreground/5 px-1.5 text-xs/5 text-sidebar-foreground/70 @max-3xs:hidden">
            {demoDecisions.length}
          </span>
        </h2>
        {demoDecisions.map((decision) => (
          <Button
            key={decision.id}
            type="button"
            variant="ghost"
            aria-pressed={decision.id === selectedId}
            onClick={() => setSelectedId(decision.id)}
            className="h-auto min-h-11 cursor-pointer gap-2.5 px-3 py-2.5
  text-start whitespace-normal text-sidebar-foreground/75
  transition-none hover:bg-sidebar-accent
  focus-visible:ring-2 focus-visible:ring-sidebar-primary
  focus-visible:ring-offset-2 focus-visible:ring-offset-sidebar
  aria-pressed:bg-sidebar-foreground/8
  aria-pressed:font-medium
  aria-pressed:text-sidebar-foreground
  aria-pressed:hover:bg-sidebar-foreground/8
  @2xl:py-3"
          >
            <FileText
              aria-hidden="true"
              className="mt-0.5 self-start @max-3xs:hidden"
            />
            <span className="flex-1 text-balance">{decision.title}</span>
            <ChevronRight
              aria-hidden="true"
              className="invisible group-aria-pressed/button:visible rtl:rotate-180"
            />
          </Button>
        ))}
      </aside>
      <div className="min-w-0 flex-1 px-5 @max-3xs:px-2 @2xl:px-6 @4xl:px-8">
        <h2
          aria-live="polite"
          className="py-5 text-lg font-bold tracking-tight text-balance @2xl:py-6 @2xl:text-xl @4xl:text-[1.375rem] @4xl:font-semibold"
        >
          {selectedDecision.title}
        </h2>
        {sections.map(({ title, icon: Icon, items }) => (
          <section
            key={title}
            className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 border-t border-border py-5 @max-3xs:grid-cols-1 @lg:items-start @lg:gap-x-4 @2xl:py-6"
          >
            <div className="grid size-8 place-items-center rounded-lg bg-muted @max-3xs:hidden @lg:row-span-2 @lg:size-9">
              <Icon aria-hidden="true" className="size-4.5" />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <ul className="col-span-full list-disc space-y-1.5 ps-4 text-sm font-[450] text-pretty text-card-foreground/75 marker:text-muted-foreground @lg:col-span-1">
              {items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
