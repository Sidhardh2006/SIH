"use client";

import { useState } from "react";
import { Copy, Download, Check, ChevronRight, FileCheck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { AdvisoryOutput } from "@/types/generation";

interface AdvisoryOutputCardProps {
  data: AdvisoryOutput;
}

export function AdvisoryOutputCard({ data }: AdvisoryOutputCardProps) {
  const [copied, setCopied] = useState(false);

  const formattedText = `${data.title}\nTarget Audience: ${data.audience}\n\n[EXECUTIVE SUMMARY]\n${data.executiveSummary}\n\n[KEY FINDINGS]\n${data.keyFindings.map((f, i) => `${i+1}. ${f}`).join("\n")}\n\n[STRATEGIC RECOMMENDATIONS]\n${data.recommendations.map((r, i) => `${i+1}. ${r}`).join("\n")}\n\n[CONCLUSION]\n${data.conclusion}`;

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
    a.download = `strategic-advisory-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-br from-amber-500/15 via-amber-500/5 to-transparent p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider">Executive Advisory Document</span>
        </div>
        <h3 className="text-base sm:text-lg font-bold text-foreground">{data.title}</h3>
        <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
          Audience: <strong className="text-foreground/90 font-medium">{data.audience}</strong>
        </p>
      </div>

      {/* Executive Summary */}
      <section className="space-y-1.5 rounded-2xl border border-border/80 bg-card/60 p-4">
        <p className="text-xs font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1.5">
          <FileCheck className="w-3.5 h-3.5" /> Executive Summary
        </p>
        <p className="text-sm text-foreground/90 leading-relaxed">{data.executiveSummary}</p>
      </section>

      {/* Key Findings */}
      <section className="space-y-2">
        <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Key Findings</p>
        <ul className="space-y-2">
          {data.keyFindings.map((f, i) => (
            <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-foreground/85 bg-muted/30 p-2.5 rounded-xl border border-border/60">
              <ChevronRight className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Recommendations */}
      <section className="space-y-2">
        <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Strategic Recommendations</p>
        <ol className="space-y-2">
          {data.recommendations.map((r, i) => (
            <li key={i} className="flex gap-2.5 text-xs sm:text-sm text-foreground/85 bg-amber-500/5 p-2.5 rounded-xl border border-amber-500/20">
              <span className="text-amber-400 font-bold shrink-0 w-4">{i + 1}.</span>
              <span>{r}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Conclusion */}
      <section className="space-y-1.5 border-l-2 border-amber-400 bg-muted/30 p-4 rounded-r-2xl">
        <p className="text-xs font-bold text-amber-400 uppercase tracking-widest">Strategic Outlook</p>
        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed italic">{data.conclusion}</p>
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
          {copied ? "Advisory Copied!" : "Copy Full Advisory"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export Text Brief
        </Button>
      </div>
    </div>
  );
}

