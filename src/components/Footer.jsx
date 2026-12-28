import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";
import { Monitor, Moon, Sun } from "lucide-react";

const currentYear = new Date().getFullYear();

const themeOptions = [
  { value: "light", label: "Light Theme", icon: Sun },
  { value: "dark", label: "Dark Theme", icon: Moon },
  { value: "system", label: "System Theme", icon: Monitor },
];

export default function Footer() {
  const { theme, setTheme } = useContext(ThemeContext);
  return (
    <footer className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-5 py-8 text-sm text-muted-foreground max-[17rem]:gap-x-2 md:flex md:flex-wrap md:justify-between md:gap-x-8 md:gap-y-3 md:py-10">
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
      <p dir="auto" className="text-balance max-md:col-span-full max-md:row-start-2 max-md:text-center">
        Built to help you think,{" "}
        <em className="font-serif text-base">not to think for you.</em>
      </p>
      <div className="flex justify-self-end gap-1 rounded-full border border-border p-1 max-[17rem]:gap-0">
        {themeOptions.map((option) => {
          const Icon = option.icon;
          return (
            <button
              type="button"
              aria-label={option.label}
              aria-pressed={theme === option.value}
              key={option.value}
              onClick={() => setTheme(option.value)}
              className={`rounded-full p-2 cursor-pointer transition-colors max-[17rem]:p-1.5 ${theme === option.value ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {<Icon size={16} />}
            </button>
          );
        })}
      </div>
    </footer>
  );
}
