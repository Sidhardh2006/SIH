"use client";

import { useState, useEffect } from "react";
import { Copy, RefreshCw, Download, Check, ChevronLeft, ChevronRight, Maximize2, X, Sparkles, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { PresentationOutput, PresentationSlide } from "@/types/generation";

function SlidePreview({ slide, isFullscreen = false }: { slide: PresentationSlide; isFullscreen?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl border transition-all duration-300 flex flex-col justify-between p-6 sm:p-8",
        slide.layout === "title" || slide.layout === "closing"
          ? "border-orange-500/30 bg-gradient-to-br from-orange-500/20 via-primary/10 to-transparent items-center text-center justify-center min-h-[260px]"
          : "border-border/80 bg-gradient-to-b from-card/90 to-card/50 backdrop-blur-md min-h-[260px]",
        isFullscreen ? "min-h-[420px] max-w-4xl w-full mx-auto" : ""
      )}
    >
      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <span className="text-[10px] font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 px-2 py-0.5 rounded-full border border-orange-500/20">
            Slide {slide.slideNumber} · {slide.layout}
          </span>
        </div>
        <h3
          className={cn(
            "font-extrabold text-foreground mb-4 leading-tight",
            slide.layout === "title" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"
          )}
        >
          {slide.title}
        </h3>

        {slide.layout === "bullets" || slide.layout === "two-column" ? (
          <ul className={cn("space-y-2.5", slide.layout === "two-column" ? "grid grid-cols-1 sm:grid-cols-2 gap-3 space-y-0" : "")}>
            {slide.content.map((c, i) => (
              <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-foreground/85 bg-muted/30 p-2 rounded-xl border border-border/50">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0 mt-1.5" />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-2 max-w-xl mx-auto">
            {slide.content.map((c, i) => (
              <p key={i} className="text-sm sm:text-base text-foreground/90 leading-relaxed font-medium">
                {c}
              </p>
            ))}
          </div>
        )}
      </div>

      {slide.speakerNotes && (
        <div className="text-[11px] text-muted-foreground mt-4 italic border-t border-border/60 pt-2.5 flex items-center gap-1.5">
          <FileText className="w-3 h-3 text-orange-400 shrink-0" />
          <span>Speaker note: {slide.speakerNotes}</span>
        </div>
      )}
    </div>
  );
}

interface PresentationOutputCardProps {
  data: PresentationOutput;
}

export function PresentationOutputCard({ data }: PresentationOutputCardProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPresenting, setIsPresenting] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isPresenting) return;
      if (e.key === "ArrowRight" || e.key === " ") {
        setCurrentSlide((s) => Math.min(data.slides.length - 1, s + 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentSlide((s) => Math.max(0, s - 1));
      } else if (e.key === "Escape") {
        setIsPresenting(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isPresenting, data.slides.length]);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      data.slides.map((s) => `Slide ${s.slideNumber}: ${s.title}\n${s.content.join("\n")}`).join("\n\n")
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const content = data.slides
      .map(
        (s) =>
          `===============================\nSLIDE ${s.slideNumber}: ${s.title}\n===============================\n${s.content.join("\n")}\n\n[Speaker Notes]: ${s.speakerNotes || "None"}\n`
      )
      .join("\n\n");
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `deck-${data.title.toLowerCase().replace(/[^a-z0-9]/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Header bar */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-ping" />
            <h3 className="text-sm font-bold text-foreground">{data.title}</h3>
          </div>
          <p className="text-xs text-muted-foreground mt-0.5">{data.totalSlides} slides · {data.theme}</p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => setIsPresenting(true)}
            className="h-8 gap-1.5 text-xs border-orange-500/30 hover:bg-orange-500/10 text-orange-400 active:scale-95"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Present Fullscreen
          </Button>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              disabled={currentSlide === 0}
              className="w-8 h-8 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-semibold text-foreground min-w-[54px] text-center">
              {currentSlide + 1} / {data.slides.length}
            </span>
            <button
              onClick={() => setCurrentSlide((s) => Math.min(data.slides.length - 1, s + 1))}
              disabled={currentSlide === data.slides.length - 1}
              className="w-8 h-8 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Slide Preview */}
      <SlidePreview slide={data.slides[currentSlide]} />

      {/* Slide Navigation Strip */}
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {data.slides.map((slide, i) => (
          <button
            key={i}
            onClick={() => setCurrentSlide(i)}
            className={cn(
              "shrink-0 w-24 h-14 rounded-xl border text-[10px] font-semibold text-left p-2 flex flex-col justify-between transition-all duration-200 active:scale-95",
              i === currentSlide
                ? "border-orange-500 bg-orange-500/15 text-orange-400 shadow-sm ring-1 ring-orange-500/40"
                : "border-border bg-card/60 text-muted-foreground hover:border-orange-500/30 hover:text-foreground"
            )}
          >
            <span className="font-bold">Slide {slide.slideNumber}</span>
            <span className="truncate">{slide.title}</span>
          </button>
        ))}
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
          {copied ? "Deck Copied!" : "Copy Deck Content"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export Deck Outline
        </Button>
      </div>

      {/* Fullscreen Presenter Modal */}
      {isPresenting && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-2xl flex flex-col justify-between p-6 sm:p-12 animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-xs font-semibold text-muted-foreground">Presenter Mode · Press Esc to Exit</span>
            </div>
            <button
              onClick={() => setIsPresenting(false)}
              className="p-2 rounded-xl border border-border text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 flex items-center justify-center my-6">
            <SlidePreview slide={data.slides[currentSlide]} isFullscreen={true} />
          </div>

          <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
            <Button
              variant="outline"
              onClick={() => setCurrentSlide((s) => Math.max(0, s - 1))}
              disabled={currentSlide === 0}
              className="gap-2 text-xs"
            >
              <ChevronLeft className="w-4 h-4" /> Previous
            </Button>
            <span className="text-xs font-bold text-foreground">
              {currentSlide + 1} of {data.slides.length}
            </span>
            <Button
              variant="outline"
              onClick={() => setCurrentSlide((s) => Math.min(data.slides.length - 1, s + 1))}
              disabled={currentSlide === data.slides.length - 1}
              className="gap-2 text-xs"
            >
              Next <ChevronRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

