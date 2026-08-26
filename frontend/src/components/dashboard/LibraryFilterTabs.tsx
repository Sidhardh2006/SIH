"use client";

import { cn } from "@/lib/utils";
import type { OutputFormat } from "@/types/generation";
import { OUTPUT_FORMAT_LABELS } from "@/types/generation";

type FilterValue = "all" | OutputFormat;

const FILTERS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All" },
  { value: "video", label: "Video" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "twitter", label: "Twitter/X" },
  { value: "advisory", label: "Advisory" },
  { value: "infographic", label: "Infographic" },
  { value: "executive_summary", label: "Exec Summary" },
  { value: "presentation", label: "Presentation" },
];

interface LibraryFilterTabsProps {
  value: FilterValue;
  onChange: (v: FilterValue) => void;
  counts: Partial<Record<FilterValue, number>>;
}

export function LibraryFilterTabs({ value, onChange, counts }: LibraryFilterTabsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {FILTERS.map((f) => (
        <button
          key={f.value}
          onClick={() => onChange(f.value)}
          className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all",
            value === f.value
              ? "bg-primary/10 border-primary/40 text-primary"
              : "bg-muted border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
          )}
        >
          {f.label}
          {counts[f.value] !== undefined && (
            <span className={cn("text-[10px] px-1 py-0.5 rounded-full min-w-[18px] text-center", value === f.value ? "bg-primary/20 text-primary" : "bg-border text-muted-foreground")}>
              {counts[f.value]}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
