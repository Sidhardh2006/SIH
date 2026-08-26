"use client";

import { useState } from "react";
import { Copy, RefreshCw, Edit2, Download, Check, Plus, Trash2, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { TwitterOutput, TweetCard } from "@/types/generation";

interface TwitterOutputCardProps {
  data: TwitterOutput;
}

export function TwitterOutputCard({ data }: TwitterOutputCardProps) {
  const [thread, setThread] = useState<TweetCard[]>(data.thread);
  const [isEditing, setIsEditing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  const handleTweetChange = (idx: number, newText: string) => {
    const updated = [...thread];
    updated[idx] = {
      ...updated[idx],
      text: newText,
      charCount: newText.length,
    };
    setThread(updated);
  };

  const handleCopyThread = () => {
    navigator.clipboard.writeText(thread.map((t) => t.text).join("\n\n---\n\n"));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopySingle = (text: string, idx: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  const handleExport = () => {
    const blob = new Blob([thread.map((t, i) => `[Tweet ${i + 1}]\n${t.text}`).join("\n\n")], {
      type: "text/plain;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `twitter-thread-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-border">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
          <span className="text-xs font-bold text-sky-400 uppercase tracking-wider">
            Twitter / X Thread ({thread.length} Tweets)
          </span>
        </div>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="flex items-center gap-1.5 text-xs text-sky-400 hover:text-sky-300 transition-colors px-2 py-1 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 active:scale-95"
        >
          {isEditing ? <Eye className="w-3.5 h-3.5" /> : <Edit2 className="w-3.5 h-3.5" />}
          <span>{isEditing ? "Preview Thread" : "Edit Thread"}</span>
        </button>
      </div>

      {/* Tweets List */}
      <div className="space-y-3">
        {thread.map((tweet, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-sky-500/30 bg-gradient-to-b from-sky-500/10 via-sky-500/5 to-transparent p-4 transition-all duration-200"
          >
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-xs font-bold text-sky-400 shrink-0 mt-0.5">
                {idx + 1}
              </div>
              <div className="flex-1 min-w-0 space-y-2">
                {isEditing ? (
                  <Textarea
                    value={tweet.text}
                    onChange={(e) => handleTweetChange(idx, e.target.value)}
                    className="min-h-[80px] bg-background/80 border-sky-500/30 text-sm leading-relaxed p-2.5 focus-visible:ring-sky-500"
                  />
                ) : (
                  <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{tweet.text}</p>
                )}

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                  <span className={tweet.text.length > 280 ? "text-destructive font-bold" : "text-foreground/70"}>
                    {tweet.text.length} / 280 chars
                  </span>
                  <button
                    onClick={() => handleCopySingle(tweet.text, idx)}
                    className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 transition-colors"
                  >
                    {copiedIdx === idx ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedIdx === idx ? "Copied" : "Copy Tweet"}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Action Toolbar */}
      <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-border">
        <Button
          size="sm"
          variant="outline"
          onClick={handleCopyThread}
          className="h-8 gap-1.5 text-xs hover:border-primary/50 text-foreground"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Full Thread Copied!" : "Copy Full Thread"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export Thread TXT
        </Button>
      </div>
    </div>
  );
}

