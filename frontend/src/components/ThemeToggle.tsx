"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Sparkles, Flame, Trees, Palette, Check } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

export const THEMES = [
  {
    id: "dark",
    name: "Midnight Slate",
    icon: Moon,
    color: "bg-indigo-500",
    border: "border-indigo-500/30",
    desc: "Default dark studio palette",
  },
  {
    id: "light",
    name: "Daylight Pro",
    icon: Sun,
    color: "bg-amber-400",
    border: "border-amber-400/40",
    desc: "Clean high-contrast light mode",
  },
  {
    id: "cyberpunk",
    name: "Cyber Neon",
    icon: Sparkles,
    color: "bg-cyan-400",
    border: "border-cyan-400/40",
    desc: "Electric cyan & deep violet",
  },
  {
    id: "sunset",
    name: "Sunset Glow",
    icon: Flame,
    color: "bg-orange-500",
    border: "border-orange-500/40",
    desc: "Warm radiant amber & embers",
  },
  {
    id: "aurora",
    name: "Emerald Aurora",
    icon: Trees,
    color: "bg-emerald-400",
    border: "border-emerald-400/40",
    desc: "Luminous mint & oceanic deeps",
  },
];

export function ThemeToggle({
  variant = "button",
  className,
}: {
  variant?: "button" | "dropdown" | "compact";
  className?: string;
}) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className={cn("w-8 h-8 rounded-lg bg-muted/40 animate-pulse", className)} />
    );
  }

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];
  const CurrentIcon = currentTheme.icon;

  if (variant === "compact") {
    const nextIdx = (THEMES.findIndex((t) => t.id === theme) + 1) % THEMES.length;
    const nextTheme = THEMES[nextIdx];
    return (
      <button
        type="button"
        onClick={() => setTheme(nextTheme.id)}
        className={cn(
          "w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 transition-all duration-150 relative group",
          className
        )}
        title={`Theme: ${currentTheme.name} (Click for ${nextTheme.name})`}
      >
        <CurrentIcon className="w-4 h-4 transition-transform group-hover:scale-110 duration-200" />
        <span className={cn("absolute bottom-1 right-1 w-1.5 h-1.5 rounded-full", currentTheme.color)} />
      </button>
    );
  }

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className={cn(
            "flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-border bg-card/80 hover:border-primary/40 hover:bg-muted/60 active:scale-95 transition-all duration-150 text-xs font-medium shadow-sm backdrop-blur-md",
            className
          )}
        >
          <div className="flex items-center gap-1.5">
            <span className={cn("w-2 h-2 rounded-full", currentTheme.color)} />
            <CurrentIcon className="w-3.5 h-3.5 text-foreground" />
          </div>
          <span className="hidden sm:inline text-foreground/85">{currentTheme.name}</span>
          <Palette className="w-3 h-3 text-muted-foreground ml-0.5" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        align="end"
        sideOffset={8}
        className="w-64 p-2 bg-card/95 backdrop-blur-xl border border-border/80 rounded-2xl shadow-xl space-y-1"
      >
        <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground px-2 py-1.5">
          Select Visual Theme
        </p>
        <div className="space-y-1">
          {THEMES.map((t) => {
            const Icon = t.icon;
            const isSelected = theme === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={cn(
                  "w-full flex items-center justify-between px-2.5 py-2 rounded-xl text-left transition-all duration-150 active:scale-[0.98]",
                  isSelected
                    ? "bg-primary/10 border border-primary/30 text-foreground shadow-sm"
                    : "hover:bg-muted/70 text-muted-foreground hover:text-foreground border border-transparent"
                )}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded-lg flex items-center justify-center shrink-0 border",
                      t.border,
                      isSelected ? "bg-primary/20" : "bg-muted"
                    )}
                  >
                    <Icon className={cn("w-3.5 h-3.5", isSelected ? "text-primary" : "text-foreground/80")} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground leading-none">{t.name}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{t.desc}</p>
                  </div>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-primary shrink-0 ml-2" />}
              </button>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
