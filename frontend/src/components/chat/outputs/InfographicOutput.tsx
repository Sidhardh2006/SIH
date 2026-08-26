"use client";

import { useState } from "react";
import { Copy, Download, Check, Sparkles, Image as ImageIcon, BarChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { InfographicOutput } from "@/types/generation";

interface InfographicOutputCardProps {
  data: InfographicOutput;
}

export function InfographicOutputCard({ data }: InfographicOutputCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `infographic-spec-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-purple-400 animate-ping" />
            <h3 className="text-sm font-bold text-foreground">{data.title}</h3>
          </div>
          <div className="flex gap-2.5 mt-1 text-xs text-muted-foreground">
            <span>Layout: {data.layout}</span>
            <span>·</span>
            <span>Theme: {data.colorScheme}</span>
          </div>
        </div>
      </div>

      {/* Grid of Infographic Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {data.sections.map((section, i) => (
          <div
            key={i}
            className="rounded-2xl border border-purple-500/30 bg-gradient-to-br from-purple-500/15 via-purple-500/5 to-transparent p-5 transition-all duration-200 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/10"
          >
            {section.stat ? (
              <p className="text-3xl font-extrabold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">
                {section.heading}
              </p>
            ) : (
              <p className="text-base font-bold text-foreground mb-1">{section.heading}</p>
            )}
            <p className="text-xs font-semibold text-foreground/90 mb-1.5">{section.stat ?? section.heading}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">{section.body}</p>
          </div>
        ))}
      </div>

      {/* Rendering Engine Card */}
      <div className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-3.5 text-center text-xs text-muted-foreground flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4 text-purple-400 shrink-0" />
        <span>Structured vector infographic representation ready for canvas rendering.</span>
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-border">
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="h-8 gap-1.5 text-xs hover:border-primary/50 text-foreground"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "JSON Copied!" : "Copy Infographic JSON"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExportJSON}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export JSON Spec
        </Button>
      </div>
    </div>
  );
}

