"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import type { GenerationParameters } from "@/types/generation";
import { cn } from "@/lib/utils";
import { useSession } from "@/context/SessionContext";

interface GenerationSettingsPopoverProps {
  value: GenerationParameters;
  onChange: (v: GenerationParameters) => void;
}

const DETAIL_LEVELS = [
  { value: "brief", label: "Brief" },
  { value: "standard", label: "Standard" },
  { value: "detailed", label: "Detailed" },
] as const;

export function GenerationSettingsPopover({ value, onChange }: GenerationSettingsPopoverProps) {
  const { knowledgeBases } = useSession();

  const set = (key: keyof GenerationParameters, val: string) =>
    onChange({ ...value, [key]: val });

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground transition-colors bg-muted"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          Settings
          <ChevronDown className="w-3 h-3" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="w-80 p-4 bg-card border-border rounded-xl max-h-[400px] overflow-y-auto"
        align="end"
        sideOffset={8}
      >
        <p className="text-sm font-semibold text-foreground mb-3">Generation Settings</p>
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Knowledge Base Source</Label>
            <select
              value={value.knowledgeBaseId || "default"}
              onChange={(e) => set("knowledgeBaseId", e.target.value)}
              className="w-full h-8 text-xs bg-background border border-border rounded-md px-2 text-foreground focus:ring-1 focus:ring-primary focus:outline-none"
            >
              <option value="default">Default Collection</option>
              {knowledgeBases.filter((kb) => kb.id !== "default").map((kb) => (
                <option key={kb.id} value={kb.id}>
                  {kb.name} ({kb.file_count} {kb.file_count === 1 ? "file" : "files"})
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Target Audience</Label>
            <Input
              value={value.targetAudience || ""}
              onChange={(e) => set("targetAudience", e.target.value)}
              placeholder="e.g. Marketing professionals"
              className="h-8 text-xs bg-background border-border focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Tone</Label>
            <Input
              value={value.tone || ""}
              onChange={(e) => set("tone", e.target.value)}
              placeholder="e.g. Inspirational, Professional"
              className="h-8 text-xs bg-background border-border focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Language</Label>
            <Input
              value={value.language || ""}
              onChange={(e) => set("language", e.target.value)}
              placeholder="English"
              className="h-8 text-xs bg-background border-border focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Detail Level</Label>
            <div className="flex gap-1.5">
              {DETAIL_LEVELS.map((d) => (
                <button
                  key={d.value}
                  type="button"
                  onClick={() => set("detailLevel", d.value)}
                  className={cn(
                    "flex-1 py-1.5 rounded-lg text-xs font-medium border transition-all",
                    value.detailLevel === d.value
                      ? "bg-primary/10 border-primary/40 text-primary"
                      : "bg-muted border-border text-muted-foreground hover:border-primary/30"
                  )}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Objective</Label>
            <Input
              value={value.objective || ""}
              onChange={(e) => set("objective", e.target.value)}
              placeholder="e.g. Drive sign-ups, Educate"
              className="h-8 text-xs bg-background border-border focus-visible:ring-primary"
            />
          </div>
          <div className="space-y-1.5">
            <Label className="text-xs text-muted-foreground">Content Style</Label>
            <Input
              value={value.contentStyle || ""}
              onChange={(e) => set("contentStyle", e.target.value)}
              placeholder="e.g. Storytelling, Data-driven"
              className="h-8 text-xs bg-background border-border focus-visible:ring-primary"
            />
          </div>
        </div>
      </PopoverContent>
    </Popover>
  );
}
