"use client";

import { cn } from "@/lib/utils";
import { type ExperienceLevel } from "@/types/user";
import { Leaf, Star, Zap } from "lucide-react";

const LEVELS: { value: ExperienceLevel; label: string; desc: string; Icon: React.ElementType }[] = [
  {
    value: "beginner",
    label: "Beginner",
    desc: "I'm new to AI content tools and want guided, simple outputs.",
    Icon: Leaf,
  },
  {
    value: "intermediate",
    label: "Intermediate",
    desc: "I've used AI tools before and want more control over outputs.",
    Icon: Star,
  },
  {
    value: "advanced",
    label: "Advanced",
    desc: "I know what I'm doing — give me full configurability and raw outputs.",
    Icon: Zap,
  },
];

interface ExperienceStepProps {
  value: ExperienceLevel | null;
  onChange: (v: ExperienceLevel) => void;
}

export function ExperienceStep({ value, onChange }: ExperienceStepProps) {
  return (
    <div>
      <h2 className="text-2xl font-bold text-foreground mb-1">What&apos;s your experience level?</h2>
      <p className="text-muted-foreground text-sm mb-6">This helps us calibrate the defaults. You can always change it in settings.</p>
      <div className="space-y-3">
        {LEVELS.map(({ value: v, label, desc, Icon }) => {
          const selected = value === v;
          return (
            <button
              key={v}
              type="button"
              onClick={() => onChange(v)}
              className={cn(
                "w-full flex items-center gap-4 rounded-xl border p-4 text-left transition-all",
                selected
                  ? "border-primary bg-primary/10"
                  : "border-border bg-card hover:border-primary/40"
              )}
            >
              <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center shrink-0", selected ? "bg-primary/20" : "bg-muted")}>
                <Icon className={cn("w-5 h-5", selected ? "text-primary" : "text-muted-foreground")} />
              </div>
              <div>
                <p className={cn("font-medium text-sm", selected ? "text-foreground" : "text-foreground/80")}>{label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
