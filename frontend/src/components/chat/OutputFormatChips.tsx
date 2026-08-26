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

const ALL_FORMATS: OutputFormat[] = [
  "video", "linkedin", "twitter", "advisory", "infographic", "executive_summary", "presentation",
];

interface OutputFormatChipsProps {
  selected: OutputFormat[];
  onChange: (v: OutputFormat[]) => void;
}

export function OutputFormatChips({ selected, onChange }: OutputFormatChipsProps) {
  const toggle = (f: OutputFormat) => {
    if (selected.includes(f)) onChange(selected.filter((v) => v !== f));
    else onChange([...selected, f]);
  };

  return (
    <div className="flex flex-wrap gap-1.5">
      {ALL_FORMATS.map((f) => {
        const Icon = FORMAT_ICONS[f];
        const active = selected.includes(f);
        return (
          <button
            key={f}
            type="button"
            onClick={() => toggle(f)}
            className={cn(
              "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all",
              active
                ? "bg-primary/15 border-primary/40 text-primary"
                : "bg-muted border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
            )}
          >
            <Icon className="w-3 h-3" />
            {OUTPUT_FORMAT_LABELS[f]}
          </button>
        );
      })}
    </div>
  );
}
