"use client";

import { cn } from "@/lib/utils";
import { type OutputFormat, OUTPUT_FORMAT_LABELS } from "@/types/generation";
import { Video, Linkedin, Twitter, FileText, Image, BarChart2, Presentation } from "lucide-react";

const FORMAT_ICONS: Record<OutputFormat, React.ElementType> = {
  video: Video,
  linkedin: Linkedin,
  twitter: Twitter,
  advisory: FileText,
  infographic: Image,
  executive_summary: BarChart2,
  presentation: Presentation,
};

const FORMATS: OutputFormat[] = ["video", "linkedin", "twitter", "advisory", "infographic", "executive_summary", "presentation"];

interface UsageStepProps {
  value: OutputFormat[];
  onChange: (v: OutputFormat[]) => void;
}

export function UsageStep({ value, onChange }: UsageStepProps) {
  const toggle = (f: OutputFormat) => {
    if (value.includes(f)) onChange(value.filter((v) => v !== f));
    else onChange([...value, f]);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">What will you use this for most?</h2>
      <p className="text-muted-foreground text-sm mb-6">Select all that apply — you can change this later.</p>
      <div className="grid grid-cols-2 gap-3">
        {FORMATS.map((f) => {
          const Icon = FORMAT_ICONS[f];
          const selected = value.includes(f);
          return (
            <button
              key={f}
              type="button"
              onClick={() => toggle(f)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all",
                selected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
              <Icon className={cn("w-5 h-5", selected ? "text-primary" : "text-muted-foreground")} />
              <span className={cn("text-xs font-medium leading-snug", selected ? "text-foreground" : "text-muted-foreground")}>
                {OUTPUT_FORMAT_LABELS[f]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
