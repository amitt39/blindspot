import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import UserMessage from "./UserMessage";

const inputLabels = {
  context: "Background",
  outcome: "Desired outcome",
  constraints: "Constraints",
  concerns: "Concerns",
};

export default function DecisionMessage({ input }) {
  const headingRef = useRef(null);
  const context = Object.entries(inputLabels).filter(([key]) =>
    input[key]?.trim(),
  );

  useEffect(() => {
    headingRef.current.focus({ preventScroll: true });
  }, []);

  return (
    <div className="space-y-2">
      <UserMessage className="py-4 sm:py-5">
        <p className="mb-1.5 text-[0.8125rem] font-medium text-foreground/65">
          Your decision
        </p>
        <h1
          ref={headingRef}
          tabIndex={-1}
          dir="auto"
          className="outline-none text-lg leading-snug font-semibold tracking-tight text-pretty sm:text-xl"
        >
          {input.decision}
        </h1>
      </UserMessage>
      {context.length > 0 && (
        <UserMessage className="p-0 text-sm whitespace-normal sm:p-0">
          <details className="group">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-end gap-2 rounded-xl px-4 font-medium text-foreground/75 hover:text-foreground focus-visible:outline-2 focus-visible:outline-foreground [&::-webkit-details-marker]:hidden">
              Additional context
              <ChevronDown className="size-4 shrink-0 group-open:rotate-180 motion-safe:transition-transform" />
            </summary>
            <dl className="space-y-4 px-4 pt-1 pb-4 leading-relaxed sm:px-5">
              {context.map(([key, label]) => (
                <div key={key}>
                  <dt className="font-semibold">{label}</dt>
                  <dd
                    dir="auto"
                    className="mt-0.5 whitespace-pre-wrap text-foreground/75"
                  >
                    {input[key]}
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        </UserMessage>
      )}
    </div>
  );
}
