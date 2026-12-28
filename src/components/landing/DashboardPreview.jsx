import { useEffect, useRef, useState } from "react";
import { Select } from "@base-ui/react/select";
import {
  Check,
  ChevronDown,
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
  const triggerRef = useRef(null);
  const selectActions = useRef(null);

  useEffect(() => {
    // The portaled menu can outlive its trigger when the sidebar becomes visible.
    const observer = new ResizeObserver(([entry]) => {
      if (entry.contentRect.width === 0) selectActions.current?.close();
    });
    observer.observe(triggerRef.current);
    return () => observer.disconnect();
  }, []);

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
      className="@container mt-6 flex w-full flex-wrap overflow-hidden rounded-2xl border border-border bg-card text-start wrap-anywhere text-card-foreground shadow-lg shadow-foreground/5 md:mt-8 dark:shadow-none
        mask-[linear-gradient(to_bottom,black_62%,#000e_72%,#0008_83%,#0002_94%,transparent_100%)]
        md:mask-[linear-gradient(to_bottom,black_56%,#000e_67%,#0008_80%,#0002_92%,transparent_100%)]
        lg:mask-[linear-gradient(to_bottom,black_65%,transparent_100%)]"
    >
      <Select.Root
        value={selectedId}
        onValueChange={setSelectedId}
        actionsRef={selectActions}
      >
        <Select.Trigger
          ref={triggerRef}
          aria-label="Select a decision"
          className="flex w-full cursor-pointer items-center gap-3 rounded-t-2xl border-b border-sidebar-border bg-sidebar px-5 py-3 text-start leading-snug font-semibold tracking-tight text-sidebar-foreground hover:bg-sidebar-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-sidebar-primary @max-3xs:px-2 @2xl:hidden"
        >
          <FileText
            aria-hidden="true"
            className="size-4.5 shrink-0 @max-3xs:hidden"
          />
          <Select.Value className="min-w-0 flex-1 text-balance">
            {selectedDecision.title}
          </Select.Value>
          <Select.Icon className="grid size-7 shrink-0 place-items-center rounded-md bg-sidebar-foreground/5">
            <ChevronDown className="size-4" />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner
            alignItemWithTrigger={false}
            sideOffset={4}
            className="z-50"
          >
            <Select.Popup
              aria-label="Decisions"
              className="max-h-(--available-height) w-(--anchor-width) overflow-y-auto rounded-xl border border-border bg-popover p-1 text-sm text-popover-foreground shadow-md outline-none"
            >
              {demoDecisions.map((decision) => (
                <Select.Item
                  key={decision.id}
                  value={decision.id}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 py-2 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring data-highlighted:bg-accent data-highlighted:text-accent-foreground data-selected:font-semibold"
                >
                  <Select.ItemText className="wrap-anywhere text-pretty">
                    {decision.title}
                  </Select.ItemText>
                  <Select.ItemIndicator>
                    <Check aria-hidden="true" className="size-4" />
                  </Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
      <aside className="hidden w-[max(16.5rem,31%)] flex-col gap-1.5 border-e border-sidebar-border bg-sidebar px-3 py-4 text-sidebar-foreground @2xl:flex @4xl:px-4">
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
          className="tracking-tight text-balance @max-2xl:sr-only @2xl:py-6 @2xl:text-xl @2xl:font-bold @4xl:text-[1.375rem] @4xl:font-semibold"
        >
          {selectedDecision.title}
        </h2>
        {sections.map(({ title, icon: Icon, items }) => (
          <section
            key={title}
            className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 border-t border-border py-5 @max-2xl:first-of-type:border-t-0 @max-3xs:grid-cols-1 @lg:items-start @lg:gap-x-4 @2xl:py-6"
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
