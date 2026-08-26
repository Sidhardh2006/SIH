"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatInputBar } from "@/components/chat/ChatInputBar";
import { Sparkles, FileText, Linkedin, Twitter, Video, BarChart2, Presentation, Loader2 } from "lucide-react";
import { createSession } from "@/lib/mock-data";
import type { OutputFormat, GenerationParameters } from "@/types/generation";

const SUGGESTIONS = [
  { icon: Linkedin, label: "LinkedIn post about AI in India", format: "linkedin" as OutputFormat, prompt: "India's digital economy is set to hit $1 trillion by 2026 and AI is the engine driving content transformation across tier 2 and tier 3 cities.", color: "text-blue-400" },
  { icon: Twitter, label: "Twitter thread on edtech trends", format: "twitter" as OutputFormat, prompt: "Vernacular EdTech trends in 2026: Why regional language learning is outperforming traditional English-first courses by 3x.", color: "text-sky-400" },
  { icon: Video, label: "Video script for a startup pitch", format: "video" as OutputFormat, prompt: "Startup pitch for ContentForge: Turning one core content asset into video, social, advisory, and presentation formats in seconds.", color: "text-red-400" },
  { icon: FileText, label: "Advisory on climate tech investment", format: "advisory" as OutputFormat, prompt: "Strategic advisory on the booming climate tech investment ecosystem in India, clean energy mandates, and grassroots innovation.", color: "text-amber-400" },
  { icon: BarChart2, label: "Executive summary of a market report", format: "executive_summary" as OutputFormat, prompt: "Executive summary of digital health market growth, NDHM integration, and AI diagnostic tooling across public health sectors.", color: "text-emerald-400" },
  { icon: Presentation, label: "Presentation on fintech inclusion", format: "presentation" as OutputFormat, prompt: "Strategic presentation on financial citizenship, UPI scale, voice-first banking, and closing the rural credit gap.", color: "text-orange-400" },
];

export default function ChatPage() {
  const router = useRouter();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSend = (params: {
    content: string;
    formats: OutputFormat[];
    parameters: GenerationParameters;
  }) => {
    setIsGenerating(true);
    const newSession = createSession({
      content: params.content,
      formats: params.formats,
      parameters: params.parameters,
      sourceType: "text",
    });
    setTimeout(() => {
      router.push(`/chat/${newSession.id}`);
    }, 600);
  };

  const handleSuggestionClick = (item: typeof SUGGESTIONS[0]) => {
    setIsGenerating(true);
    const newSession = createSession({
      content: item.prompt,
      formats: [item.format],
      parameters: {
        targetAudience: "Target Audience",
        tone: "Inspirational & Professional",
        language: "English",
        detailLevel: "standard",
      },
      sourceType: "text",
    });
    setTimeout(() => {
      router.push(`/chat/${newSession.id}`);
    }, 400);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ChatSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((v) => !v)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Empty state */}
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
          <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5">
            {isGenerating ? (
              <Loader2 className="w-7 h-7 text-primary animate-spin" />
            ) : (
              <Sparkles className="w-7 h-7 text-primary" />
            )}
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {isGenerating ? "Synthesizing your content…" : "What would you like to create?"}
          </h1>
          <p className="text-muted-foreground text-sm max-w-sm mb-8">
            {isGenerating
              ? "Adapting into your selected formats and configuring audience tone..."
              : "Paste content below, attach a file or URL, select your output formats, and ContentForge generates everything in one shot."}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-w-lg w-full">
            {SUGGESTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  disabled={isGenerating}
                  onClick={() => handleSuggestionClick(item)}
                  className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-muted/50 transition-all text-left group disabled:opacity-50"
                >
                  <Icon className={`w-4 h-4 shrink-0 ${item.color}`} />
                  <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Input bar */}
        <ChatInputBar onSend={handleSend} disabled={isGenerating} />
      </div>
    </div>
  );
}

