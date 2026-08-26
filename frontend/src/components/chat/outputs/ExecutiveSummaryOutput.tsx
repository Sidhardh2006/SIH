"use client";

import { useState } from "react";
import { Copy, Download, Check, ArrowRight, BarChart3, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { ExecutiveSummaryOutput } from "@/types/generation";

interface ExecutiveSummaryOutputCardProps {
  data: ExecutiveSummaryOutput;
}

export function ExecutiveSummaryOutputCard({ data }: ExecutiveSummaryOutputCardProps) {
  const [copied, setCopied] = useState(false);

  const formattedText = `${data.title}\n\n[OVERVIEW]\n${data.summary}\n\n[METRICS]\n${(data.metrics || []).map(m => `${m.label}: ${m.value}`).join("\n")}\n\n[KEY POINTS]\n${data.keyPoints.map(p => `• ${p}`).join("\n")}\n\n[NEXT STEPS]\n${data.nextSteps.map((s, i) => `${i+1}. ${s}`).join("\n")}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(formattedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const blob = new Blob([formattedText], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `executive-summary-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-transparent p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Executive Synthesis</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-foreground">{data.title}</h3>
        <p className="text-sm text-foreground/90 leading-relaxed mt-2">{data.summary}</p>
      </div>

      {/* Metric Callouts */}
      {data.metrics && data.metrics.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {data.metrics.map((m, i) => (
            <div
              key={i}
              className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:shadow-md"
            >
              <p className="text-xl sm:text-2xl font-extrabold text-emerald-400">{m.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5 font-medium">{m.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Key Points */}
      <section className="space-y-2">
        <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" /> Key Takeaways
        </p>
        <ul className="space-y-2">
          {data.keyPoints.map((p, i) => (
            <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-foreground/85 bg-muted/30 p-2.5 rounded-xl border border-border/60">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1.5" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Next Steps */}
      <section className="space-y-2">
        <p className="text-xs font-bold text-emerald-400 uppercase tracking-widest">Actionable Next Steps</p>
        <ol className="space-y-2">
          {data.nextSteps.map((step, i) => (
            <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-foreground/85 bg-emerald-500/5 p-2.5 rounded-xl border border-emerald-500/20">
              <ArrowRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Action Toolbar */}
      <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-border">
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopy}
          className="h-8 gap-1.5 text-xs hover:border-primary/50 text-foreground"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Summary Copied!" : "Copy Summary"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export Executive Brief
        </Button>
      </div>
    </div>
  );
}

