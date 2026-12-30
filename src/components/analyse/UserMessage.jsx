import { cn } from "@/lib/utils";

export default function UserMessage({ children, className }) {
  return (
    <div className="flex justify-end">
      <div
        className={cn(
          "min-w-0 max-w-[92%] rounded-2xl rounded-ee-md bg-secondary px-4 py-3 leading-relaxed whitespace-pre-wrap text-secondary-foreground wrap-anywhere sm:max-w-[85%] sm:px-5",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
