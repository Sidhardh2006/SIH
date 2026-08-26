"use client";

import { useState } from "react";
import Link from "next/link";
import { Sparkles, LayoutDashboard, Plus } from "lucide-react";
import { LibraryFilterTabs } from "@/components/dashboard/LibraryFilterTabs";
import { LibraryGrid } from "@/components/dashboard/LibraryGrid";
import { MOCK_SESSIONS, MOCK_USER } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { OutputFormat } from "@/types/generation";

type FilterValue = "all" | OutputFormat;

// Build counts map
function buildCounts() {
  const counts: Partial<Record<FilterValue, number>> = { all: MOCK_SESSIONS.length };
  for (const s of MOCK_SESSIONS) {
    for (const f of s.requestedFormats) {
      counts[f] = (counts[f] ?? 0) + 1;
    }
  }
  return counts;
}

export default function DashboardPage() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const counts = buildCounts();

  const filtered = filter === "all"
    ? MOCK_SESSIONS
    : MOCK_SESSIONS.filter((s) => s.requestedFormats.includes(filter as OutputFormat));

  // Stats
  const totalFormats = MOCK_SESSIONS.flatMap((s) => s.requestedFormats).length;
  const mostUsedFormat = Object.entries(counts)
    .filter(([k]) => k !== "all")
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0))[0]?.[0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Sparkles className="w-3.5 h-3.5 text-primary" />
              </div>
              <span className="font-semibold text-sm text-foreground">ContentForge</span>
            </Link>
            <span className="text-border mx-2">·</span>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <LayoutDashboard className="w-4 h-4" />
              Library
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <Link href="/chat">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5 h-8 text-xs shadow-sm">
                <Plus className="w-3.5 h-3.5" />
                New Chat
              </Button>
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-6">
        {/* Stats strip */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: "Total generations", value: MOCK_SESSIONS.length.toString() },
            { label: "Output formats generated", value: totalFormats.toString() },
            { label: "Most used format", value: mostUsedFormat ? mostUsedFormat.replace("_", " ") : "—" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-4">
              <p className="text-xl font-bold text-foreground capitalize">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filter tabs */}
        {/* TODO: replace MOCK_SESSIONS with TanStack Query call to GET /api/library */}
        <LibraryFilterTabs value={filter} onChange={setFilter} counts={counts} />

        {/* Grid */}
        <LibraryGrid sessions={filtered} />
      </main>
    </div>
  );
}
