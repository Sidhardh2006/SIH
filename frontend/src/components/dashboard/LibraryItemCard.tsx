"use client";

import Link from "next/link";
import { Video, Linkedin, Twitter, FileText, Image, BarChart2, Presentation, FileIcon, Globe, ImageIcon, Video as VideoIcon } from "lucide-react";
import { cn, formatRelativeDate, truncate } from "@/lib/utils";
import type { ChatSession, OutputFormat } from "@/types/generation";
import { OUTPUT_FORMAT_LABELS, OUTPUT_FORMAT_COLORS } from "@/types/generation";

const FORMAT_ICON: Record<OutputFormat, React.ElementType> = {
  video: Video,
  linkedin: Linkedin,
  twitter: Twitter,
  advisory: FileText,
  infographic: Image,
  executive_summary: BarChart2,
  presentation: Presentation,
};

const SOURCE_ICON: Record<string, React.ElementType> = {
  text: FileText,
  document: FileIcon,
  image: ImageIcon,
  video: VideoIcon,
  url: Globe,
};

interface LibraryItemCardProps {
  session: ChatSession;
}

export function LibraryItemCard({ session }: LibraryItemCardProps) {
  const primaryFormat = session.requestedFormats[0];
  const PrimaryIcon = FORMAT_ICON[primaryFormat];
  const SourceIcon = SOURCE_ICON[session.source.type];

  return (
    <Link href={`/chat/${session.id}`}>
      <div className="rounded-2xl border border-border bg-card p-4 hover:border-primary/30 hover:bg-muted/30 transition-all cursor-pointer group h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border", OUTPUT_FORMAT_COLORS[primaryFormat].replace("text-", "border-").replace("/30", "/20"), "bg-card")}>
            <PrimaryIcon className={cn("w-4 h-4", OUTPUT_FORMAT_COLORS[primaryFormat].split(" ")[1])} />
          </div>
          <span className="text-[10px] text-muted-foreground">{formatRelativeDate(session.createdAt)}</span>
        </div>

        {/* Title */}
        <p className="text-sm font-semibold text-foreground mb-1 group-hover:text-primary transition-colors leading-snug">
          {truncate(session.title, 60)}
        </p>

        {/* Source type */}
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground mb-3">
          <SourceIcon className="w-3 h-3" />
          <span className="capitalize">{session.source.type}</span>
        </div>

        {/* Format badges */}
        <div className="flex flex-wrap gap-1 mt-auto">
          {session.requestedFormats.map((f) => (
            <span
              key={f}
              className={cn("text-[10px] font-medium px-1.5 py-0.5 rounded-full border", OUTPUT_FORMAT_COLORS[f])}
            >
              {OUTPUT_FORMAT_LABELS[f]}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
