import { useContext } from "react";
import { ThemeContext } from "@/context/ThemeContext";
import { Monitor, Moon, Sun } from "lucide-react";

const themeOptions = [
  { value: "light", label: "Light Theme", icon: Sun },
  { value: "dark", label: "Dark Theme", icon: Moon },
  { value: "system", label: "System Theme", icon: Monitor },
];

export default function ThemeSwitcher() {
  const { theme, setTheme } = useContext(ThemeContext);

  return (
    <div
      role="group"
      aria-label="Theme"
      className="flex justify-self-end gap-1 rounded-full border border-border p-1 max-[17rem]:gap-0"
    >
      {themeOptions.map((option) => {
        const Icon = option.icon;
        return (
          <button
            type="button"
            aria-label={option.label}
            aria-pressed={theme === option.value}
            key={option.value}
            onClick={() => setTheme(option.value)}
            className={`rounded-full p-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-foreground motion-safe:transition-colors max-[17rem]:p-1.5 ${theme === option.value ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground"}`}
          >
            <Icon aria-hidden="true" size={16} />
          </button>
        );
      })}
    </div>
  );
}
