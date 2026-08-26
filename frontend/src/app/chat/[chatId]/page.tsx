"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import { notFound } from "next/navigation";
import { ChatSidebar } from "@/components/chat/ChatSidebar";
import { ChatMessageList } from "@/components/chat/ChatMessageList";
import { ChatInputBar } from "@/components/chat/ChatInputBar";
import { getSessionById, createSession } from "@/lib/mock-data";
import type { OutputFormat, GenerationParameters } from "@/types/generation";

interface ChatSessionPageProps {
  params: Promise<{ chatId: string }>;
}

export default function ChatSessionPage({ params }: ChatSessionPageProps) {
  const router = useRouter();
  const { chatId } = use(params);
  const session = getSessionById(chatId);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  if (!session) notFound();

  const handleSend = (newParams: {
    content: string;
    formats: OutputFormat[];
    parameters: GenerationParameters;
  }) => {
    setIsGenerating(true);
    const newSession = createSession({
      content: newParams.content,
      formats: newParams.formats,
      parameters: newParams.parameters,
      sourceType: "text",
    });
    setTimeout(() => {
      setIsGenerating(false);
      router.push(`/chat/${newSession.id}`);
    }, 600);
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <ChatSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed((v) => !v)} />

      <div className="flex-1 flex flex-col min-w-0">
        {/* Session header */}
        <div className="h-14 border-b border-border px-5 flex items-center justify-between shrink-0">
          <h1 className="text-sm font-semibold text-foreground truncate">{session.title}</h1>
          <span className="text-[10px] text-muted-foreground bg-muted border border-border px-2 py-0.5 rounded-full capitalize">
            {session.status}
          </span>
        </div>

        {/* Message list */}
        <ChatMessageList session={session} isGenerating={isGenerating || session.status === "generating"} />

        {/* Input bar for follow-up */}
        <ChatInputBar onSend={handleSend} disabled={isGenerating} />
      </div>
    </div>
  );
}

