"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, User, Video, Linkedin, Twitter, FileText, Image, BarChart2, Presentation } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import type { ChatSession, OutputFormat } from "@/types/generation";
import { OUTPUT_FORMAT_LABELS, OUTPUT_FORMAT_COLORS } from "@/types/generation";
import { VideoOutputCard } from "./outputs/VideoOutput";
import { LinkedInOutputCard } from "./outputs/LinkedInOutput";
import { TwitterOutputCard } from "./outputs/TwitterOutput";
import { AdvisoryOutputCard } from "./outputs/AdvisoryOutput";
import { InfographicOutputCard } from "./outputs/InfographicOutput";
import { ExecutiveSummaryOutputCard } from "./outputs/ExecutiveSummaryOutput";
import { PresentationOutputCard } from "./outputs/PresentationOutput";

const FORMAT_ICON: Record<OutputFormat, React.ElementType> = {
  video: Video,
  linkedin: Linkedin,
  twitter: Twitter,
  advisory: FileText,
  infographic: Image,
  executive_summary: BarChart2,
  presentation: Presentation,
};

function OutputRouter({ format, outputs }: { format: OutputFormat; outputs: ChatSession["outputs"] }) {
  const data = outputs[format];
  if (!data) return <p className="text-xs text-muted-foreground">No output available.</p>;
  switch (format) {
    case "video": return <VideoOutputCard data={data as any} />;
    case "linkedin": return <LinkedInOutputCard data={data as any} />;
    case "twitter": return <TwitterOutputCard data={data as any} />;
    case "advisory": return <AdvisoryOutputCard data={data as any} />;
    case "infographic": return <InfographicOutputCard data={data as any} />;
    case "executive_summary": return <ExecutiveSummaryOutputCard data={data as any} />;
    case "presentation": return <PresentationOutputCard data={data as any} />;
    default: return null;
  }
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
      <div className="flex items-center gap-2">
        <div className="w-5 h-5 rounded-full shimmer" />
        <div className="h-3 w-24 rounded shimmer" />
      </div>
      <div className="space-y-2">
        <div className="h-3 w-full rounded shimmer" />
        <div className="h-3 w-5/6 rounded shimmer" />
        <div className="h-3 w-4/6 rounded shimmer" />
      </div>
      <div className="h-3 w-2/3 rounded shimmer" />
    </div>
  );
}

interface ChatMessageListProps {
  session: ChatSession;
  isGenerating?: boolean;
}

export function ChatMessageList({ session, isGenerating }: ChatMessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [session, isGenerating]);

  const sourceLabel = session.source.type === "text"
    ? session.source.content?.slice(0, 100) + (session.source.content && session.source.content.length > 100 ? "…" : "")
    : session.source.type === "url"
    ? session.source.url
    : session.source.fileName;

  const completedFormats = session.requestedFormats.filter(
    (f) => session.outputs[f] !== undefined
  );

  return (
    <div className="flex-1 overflow-y-auto px-4 py-6">
      <div className="max-w-3xl mx-auto space-y-8">
        {/* User turn */}
        <div className="flex gap-3 justify-end">
          <div className="max-w-[85%]">
            <div className="rounded-2xl rounded-tr-sm bg-primary/10 border border-primary/20 p-4">
              {session.source.type !== "text" && (
                <div className="flex items-center gap-2 mb-2.5 px-2.5 py-1.5 rounded-lg bg-muted border border-border text-xs text-foreground w-fit">
                  <span>
                    {session.source.type === "url" ? "🔗" :
                     session.source.type === "image" ? "🖼️" :
                     session.source.type === "video" ? "🎬" : "📄"}
                  </span>
                  <span className="truncate max-w-[200px]">{sourceLabel}</span>
                </div>
              )}
              {session.source.type === "text" && (
                <p className="text-sm text-foreground/90 leading-relaxed">{sourceLabel}</p>
              )}
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {session.requestedFormats.map((f) => {
                  const Icon = FORMAT_ICON[f];
                  return (
                    <span
                      key={f}
                      className={cn("flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded-full border", OUTPUT_FORMAT_COLORS[f])}
                    >
                      <Icon className="w-2.5 h-2.5" />
                      {OUTPUT_FORMAT_LABELS[f]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
          <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0 mt-1">
            <User className="w-4 h-4 text-primary" />
          </div>
        </div>

        {/* Assistant turn */}
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-muted border border-border flex items-center justify-center shrink-0 mt-1">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>

          <div className="flex-1 min-w-0 space-y-4">
            {isGenerating && session.status === "generating" ? (
              <>
                <p className="text-sm text-muted-foreground animate-pulse">Generating outputs…</p>
                {session.requestedFormats.map((f) => (
                  <div key={f}>
                    <p className="text-xs text-muted-foreground mb-2">Generating {OUTPUT_FORMAT_LABELS[f]}…</p>
                    <SkeletonCard />
                  </div>
                ))}
              </>
            ) : (
              <>
                {completedFormats.length > 1 ? (
                  <Tabs defaultValue={completedFormats[0]}>
                    <TabsList className="bg-muted h-8 mb-4 flex-wrap gap-0.5 h-auto py-1">
                      {completedFormats.map((f) => {
                        const Icon = FORMAT_ICON[f];
                        return (
                          <TabsTrigger key={f} value={f} className="text-xs h-7 gap-1.5 px-3">
                            <Icon className="w-3 h-3" />
                            {OUTPUT_FORMAT_LABELS[f]}
                          </TabsTrigger>
                        );
                      })}
                    </TabsList>
                    {completedFormats.map((f) => (
                      <TabsContent key={f} value={f}>
                        <div className="rounded-2xl border border-border bg-card p-5">
                          <OutputRouter format={f} outputs={session.outputs} />
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                ) : (
                  completedFormats.map((f) => (
                    <div key={f} className="rounded-2xl border border-border bg-card p-5">
                      <div className="flex items-center gap-2 mb-4">
                        {(() => { const Icon = FORMAT_ICON[f]; return <Icon className="w-4 h-4 text-primary" />; })()}
                        <p className="text-sm font-semibold text-foreground">{OUTPUT_FORMAT_LABELS[f]}</p>
                      </div>
                      <OutputRouter format={f} outputs={session.outputs} />
                    </div>
                  ))
                )}
              </>
            )}
          </div>
        </div>

        <div ref={bottomRef} />
      </div>
    </div>
  );
}
