"use client";

import { useState, useRef, useCallback } from "react";
import { Send, Paperclip, ImageIcon, Video, Link2, X } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { OutputFormatChips } from "./OutputFormatChips";
import { GenerationSettingsPopover } from "./GenerationSettingsPopover";
import type { OutputFormat, GenerationParameters } from "@/types/generation";
import { cn } from "@/lib/utils";

interface ChatInputBarProps {
  onSend?: (params: {
    content: string;
    formats: OutputFormat[];
    parameters: GenerationParameters;
  }) => void;
  disabled?: boolean;
}

const DEFAULT_PARAMS: GenerationParameters = {
  targetAudience: "General audience",
  tone: "Professional",
  language: "English",
  detailLevel: "standard",
  objective: "",
  contentStyle: "",
};

type Attachment = { type: "document" | "image" | "video" | "url"; label: string };

export function ChatInputBar({ onSend, disabled }: ChatInputBarProps) {
  const [text, setText] = useState("");
  const [formats, setFormats] = useState<OutputFormat[]>(["linkedin"]);
  const [params, setParams] = useState<GenerationParameters>(DEFAULT_PARAMS);
  const [attachments, setAttachments] = useState<Attachment[]>([]);
  const [urlInput, setUrlInput] = useState("");
  const [showUrlInput, setShowUrlInput] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const canSend = (text.trim().length > 0 || attachments.length > 0) && formats.length > 0 && !disabled;

  const handleSend = () => {
    if (!canSend) return;
    // TODO: replace with TanStack Query call to POST /api/generate
    onSend?.({ content: text.trim(), formats, parameters: params });
    setText("");
    setAttachments([]);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  const addAttachment = (type: Attachment["type"], label: string) => {
    setAttachments((a) => [...a, { type, label }]);
  };

  const removeAttachment = (i: number) =>
    setAttachments((a) => a.filter((_, idx) => idx !== i));

  const handleUrlAdd = () => {
    if (urlInput.trim()) {
      addAttachment("url", urlInput.trim());
      setUrlInput("");
      setShowUrlInput(false);
    }
  };

  return (
    <div className="px-4 pb-4 pt-2 border-t border-border bg-background shrink-0">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-2xl border border-border bg-card focus-within:border-primary/40 transition-colors overflow-hidden">
          {/* Attachments */}
          {attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 p-3 pb-0">
              {attachments.map((att, i) => (
                <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-muted border border-border text-xs text-foreground">
                  <span className="text-muted-foreground">{att.type === "url" ? "🔗" : att.type === "image" ? "🖼️" : att.type === "video" ? "🎬" : "📄"}</span>
                  <span className="truncate max-w-[120px]">{att.label}</span>
                  <button onClick={() => removeAttachment(i)} className="text-muted-foreground hover:text-foreground ml-0.5">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* URL input (when shown) */}
          {showUrlInput && (
            <div className="flex items-center gap-2 px-3 pt-3">
              <input
                className="flex-1 text-sm bg-muted rounded-lg px-3 py-1.5 border border-border focus:outline-none focus:border-primary/40 text-foreground placeholder:text-muted-foreground"
                placeholder="Paste a URL..."
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleUrlAdd()}
                autoFocus
              />
              <button onClick={handleUrlAdd} className="text-xs text-primary font-medium px-2 py-1 rounded-md hover:bg-primary/10">Add</button>
              <button onClick={() => setShowUrlInput(false)} className="text-muted-foreground hover:text-foreground"><X className="w-4 h-4" /></button>
            </div>
          )}

          {/* Textarea */}
          <Textarea
            ref={textareaRef}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Paste your content, describe an idea, or ask anything…"
            className="min-h-[80px] max-h-[200px] resize-none bg-transparent border-0 focus-visible:ring-0 text-foreground placeholder:text-muted-foreground text-sm leading-relaxed px-4 pt-3 pb-2"
          />

          {/* Bottom toolbar */}
          <div className="px-3 pb-3 space-y-2.5">
            {/* Attachment icons */}
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => addAttachment("document", "document.pdf")}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Attach document"
              >
                <Paperclip className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => addAttachment("image", "image.png")}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Attach image"
              >
                <ImageIcon className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => addAttachment("video", "video.mp4")}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Attach video"
              >
                <Video className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowUrlInput(!showUrlInput)}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Add URL"
              >
                <Link2 className="w-4 h-4" />
              </button>
            </div>

            {/* Format chips + settings + send */}
            <div className="flex items-end gap-2 flex-wrap">
              <div className="flex-1 min-w-0">
                <OutputFormatChips selected={formats} onChange={setFormats} />
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <GenerationSettingsPopover value={params} onChange={setParams} />
                <Button
                  size="sm"
                  onClick={handleSend}
                  disabled={!canSend}
                  className={cn(
                    "h-8 w-8 p-0 rounded-lg transition-all",
                    canSend ? "bg-primary hover:bg-primary/90 text-primary-foreground" : "bg-muted text-muted-foreground cursor-not-allowed"
                  )}
                >
                  <Send className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        <p className="text-center text-[10px] text-muted-foreground mt-1.5">⌘+Enter to send · Select at least one format</p>
      </div>
    </div>
  );
}
