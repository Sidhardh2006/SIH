"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Plus, MessageSquare, LayoutDashboard, Settings, Sparkles,
  Video, Linkedin, Twitter, FileText, Image, BarChart2, Presentation,
  ChevronLeft, ChevronRight, User,
} from "lucide-react";
import { cn, formatRelativeDate, truncate } from "@/lib/utils";
import { MOCK_USER } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { OutputFormat, ChatSession } from "@/types/generation";
import { useSession } from "@/context/SessionContext";

const FORMAT_ICON: Record<OutputFormat, React.ElementType> = {
  video: Video,
  linkedin: Linkedin,
  twitter: Twitter,
  advisory: FileText,
  infographic: Image,
  executive_summary: BarChart2,
  presentation: Presentation,
};

interface ChatSidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
}

// Group sessions by relative date
function groupByDate(sessions: ChatSession[]) {
  const groups: { label: string; items: ChatSession[] }[] = [];
  const labels: string[] = [];
  for (const s of sessions) {
    const label = formatRelativeDate(s.createdAt);
    if (!labels.includes(label)) {
      labels.push(label);
      groups.push({ label, items: [] });
    }
    groups[labels.indexOf(label)].items.push(s);
  }
  return groups;
}

export function ChatSidebar({ collapsed = false, onToggle }: ChatSidebarProps) {
  const pathname = usePathname();
  const { sessions } = useSession();
  const groups = groupByDate(sessions);

  return (
    <aside
      className={cn(
        "flex flex-col h-full border-r border-border bg-card transition-all duration-200 shrink-0",
        collapsed ? "w-14" : "w-64"
      )}
    >
      {/* Header */}
      <div className={cn("flex items-center h-14 px-3 border-b border-border gap-2 shrink-0", collapsed ? "justify-center" : "justify-between")}>
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5 text-primary" />
            </div>
            <span className="font-semibold text-sm text-foreground truncate">ContentForge</span>
          </div>
        )}
        <button
          onClick={onToggle}
          className="w-7 h-7 rounded-md flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted transition-colors shrink-0"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>

      {/* New Chat */}
      <div className={cn("px-2 pt-3 pb-2 shrink-0", collapsed && "flex justify-center")}>
        <Link href="/chat" className={collapsed ? "" : "block"}>
          <Button
            size="sm"
            className={cn(
              "bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 gap-2",
              collapsed ? "w-9 h-9 p-0" : "w-full"
            )}
            variant="ghost"
          >
            <Plus className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="text-xs font-medium">New Chat</span>}
          </Button>
        </Link>
      </div>

      {/* Sessions list */}
      {!collapsed && (
        <div className="flex-1 overflow-y-auto px-2 pb-2 space-y-4">
          {groups.map(({ label, items }) => (
            <div key={label}>
              <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-2 mb-1.5">{label}</p>
              <div className="space-y-0.5">
                {items.map((session) => {
                  const primaryFormat = session.requestedFormats[0];
                  const Icon = FORMAT_ICON[primaryFormat];
                  const active = pathname === `/chat/${session.id}`;
                  return (
                    <Link
                      key={session.id}
                      href={`/chat/${session.id}`}
                      className={cn(
                        "flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left w-full transition-colors group",
                        active
                          ? "bg-primary/10 text-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <Icon className={cn("w-3.5 h-3.5 shrink-0", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                      <span className="text-xs truncate">{truncate(session.title, 30)}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}

        {/* Bottom nav */}
      <div className={cn("border-t border-border p-2 space-y-1 shrink-0")}>
        <div className={cn("flex items-center justify-between px-1", collapsed && "justify-center")}>
          {!collapsed && <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Theme</span>}
          <ThemeToggle variant={collapsed ? "compact" : "dropdown"} className={collapsed ? "" : "w-full justify-between"} />
        </div>

        {[
          { href: "/dashboard", Icon: LayoutDashboard, label: "Library" },
          { href: "/settings", Icon: Settings, label: "Settings" },
        ].map(({ href, Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-2.5 py-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 transition-all duration-150",
              collapsed && "justify-center px-0"
            )}
          >
            <Icon className="w-4 h-4 shrink-0" />
            {!collapsed && <span className="text-xs font-medium">{label}</span>}
          </Link>
        ))}

        {/* User avatar */}
        <div className={cn("flex items-center gap-2.5 px-2.5 py-2 rounded-xl bg-muted/40 border border-border/60", collapsed && "justify-center px-0 bg-transparent border-0")}>
          <div className="w-7 h-7 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center shrink-0">
            <User className="w-3.5 h-3.5 text-primary" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-medium text-foreground truncate">{MOCK_USER.name}</p>
              <p className="text-[10px] text-muted-foreground truncate">{MOCK_USER.email}</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
