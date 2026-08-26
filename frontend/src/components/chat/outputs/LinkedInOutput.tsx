"use client";

import { useState } from "react";
import { Copy, RefreshCw, Edit2, Download, Check, Eye, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { LinkedInOutput } from "@/types/generation";

interface LinkedInOutputCardProps {
  data: LinkedInOutput;
}

export function LinkedInOutputCard({ data }: LinkedInOutputCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [postText, setPostText] = useState(data.post);
  const [copied, setCopied] = useState(false);
  const [regenerating, setRegenerating] = useState(false);

  const charCount = postText.length;
  const charPercentage = Math.min(100, (charCount / 3000) * 100);

  const handleCopy = () => {
    navigator.clipboard.writeText(`${postText}\n\n${data.hashtags.join(" ")}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const blob = new Blob([`${postText}\n\n${data.hashtags.join(" ")}`], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `linkedin-post-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleRegenerate = () => {
    setRegenerating(true);
    setTimeout(() => {
      setPostText(
        `🚀 Revised Perspective:\n\n${data.hook}\n\nHere is what every leader needs to understand about this transformation:\n\n• High-velocity execution beats perfection every time.\n• Multi-channel repurposing drives exponential leverage.\n• AI-assisted generation preserves your voice while doing the heavy lifting.\n\nWhat are you testing this quarter? Join the discussion below! 👇`
      );
      setRegenerating(false);
    }, 600);
  };

  return (
    <div className="space-y-3">
      {/* Content Container */}
      <div className="rounded-2xl border border-blue-500/30 bg-gradient-to-b from-blue-500/10 via-blue-500/5 to-transparent p-5 shadow-sm transition-all duration-200">
        <div className="flex items-center justify-between gap-2 mb-3 pb-2 border-b border-blue-500/20">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">LinkedIn Feed Post</span>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="flex items-center gap-1.5 text-xs text-blue-400 hover:text-blue-300 transition-colors px-2 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 active:scale-95"
          >
            {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
            <span>{isEditing ? "Preview Post" : "Edit In-Place"}</span>
          </button>
        </div>

        {isEditing ? (
          <Textarea
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="min-h-[180px] bg-background/80 border-blue-500/30 text-foreground text-sm leading-relaxed p-3 focus-visible:ring-blue-500"
          />
        ) : (
          <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{postText}</p>
        )}
      </div>

      {/* Hashtags */}
      <div className="flex items-center flex-wrap gap-1.5 pt-1">
        {data.hashtags.map((tag) => (
          <span
            key={tag}
            className="text-xs text-blue-400 bg-blue-500/10 hover:bg-blue-500/20 transition-colors px-2.5 py-1 rounded-lg border border-blue-500/20 cursor-pointer active:scale-95"
            onClick={() => {
              navigator.clipboard.writeText(tag);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Progress Bar & Character Counter */}
      <div className="space-y-1.5 pt-1">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>Character limit</span>
          <span>
            <strong className={charCount > 3000 ? "text-destructive" : "text-foreground font-semibold"}>
              {charCount}
            </strong>{" "}
            / 3,000 max
          </span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className={`h-full transition-all duration-300 ${
              charCount > 3000 ? "bg-destructive" : charCount > 2500 ? "bg-amber-400" : "bg-blue-500"
            }`}
            style={{ width: `${charPercentage}%` }}
          />
        </div>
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
          {copied ? "Copied to Clipboard!" : "Copy Post"}
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={handleRegenerate}
          disabled={regenerating}
          className="h-8 gap-1.5 text-xs hover:border-primary/50 text-foreground"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${regenerating ? "animate-spin text-primary" : ""}`} />
          {regenerating ? "Regenerating…" : "Regenerate Variation"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Download TXT
        </Button>
      </div>
    </div>
  );
}

