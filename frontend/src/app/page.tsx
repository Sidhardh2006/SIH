"use client";

import Link from "next/link";
import { Zap, FileText, Linkedin, Twitter, Video, BarChart2, Presentation, ChevronRight, Sparkles, Globe, Image as ImageIcon, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";

const FORMAT_ICONS = [
  { icon: Video, label: "Video Script", color: "text-red-400", bg: "bg-red-500/10 border-red-500/20 hover:border-red-500/50 hover:shadow-red-500/10" },
  { icon: Linkedin, label: "LinkedIn Post", color: "text-blue-400", bg: "bg-blue-500/10 border-blue-500/20 hover:border-blue-500/50 hover:shadow-blue-500/10" },
  { icon: Twitter, label: "Twitter/X Thread", color: "text-sky-400", bg: "bg-sky-500/10 border-sky-500/20 hover:border-sky-500/50 hover:shadow-sky-500/10" },
  { icon: FileText, label: "Strategic Advisory", color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20 hover:border-amber-500/50 hover:shadow-amber-500/10" },
  { icon: ImageIcon, label: "Infographic", color: "text-purple-400", bg: "bg-purple-500/10 border-purple-500/20 hover:border-purple-500/50 hover:shadow-purple-500/10" },
  { icon: BarChart2, label: "Executive Summary", color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/50 hover:shadow-emerald-500/10" },
  { icon: Presentation, label: "Presentation Deck", color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20 hover:border-orange-500/50 hover:shadow-orange-500/10" },
];

const FEATURES = [
  {
    icon: Globe,
    title: "Universal Input Support",
    desc: "Paste plain text, upload PDF/Docx, drop high-res images, video files, or paste any web URL. ContentForge ingests and parses everything.",
  },
  {
    icon: Sparkles,
    title: "7 Intelligent Formats in One Shot",
    desc: "One single generation produces LinkedIn posts, Twitter threads, full video scripts, strategic advisories, infographics, and slide decks simultaneously.",
  },
  {
    icon: Zap,
    title: "Calibrated Audience & Tone",
    desc: "Dynamically customize target audience, tone of voice, language, and depth level. The engine tailors vocabulary and framing per channel.",
  },
  {
    icon: BarChart2,
    title: "Live Interactive Refinement",
    desc: "Edit inline, regenerate individual channels, present slide decks in full screen, and export clean formatted assets with instant copy feedback.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col relative overflow-hidden selection:bg-primary/30 selection:text-foreground">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-primary/20 via-primary/5 to-transparent blur-[120px] pointer-events-none -z-10" />
      <div className="absolute top-[20%] right-[-10%] w-[500px] h-[400px] bg-accent/15 blur-[140px] pointer-events-none -z-10" />

      {/* Navigation Header */}
      <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center shadow-sm shadow-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
            </div>
            <span className="font-bold text-foreground tracking-tight text-base">ContentForge</span>
          </div>

          <nav className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                Login
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm">
                Sign Up
              </Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-6 pt-20 pb-16 relative">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-medium mb-8 backdrop-blur-md shadow-sm animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
          <span>SIH 26154 — Next-Gen AI Content Forge</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-foreground max-w-4xl leading-[1.1] mb-6">
          Turn one single idea into{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            every format
          </span>{" "}
          you need
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-10 leading-relaxed">
          Input text, share URLs, or drop media — ContentForge instantly generates video scripts, LinkedIn posts, viral Twitter threads, executive summaries, strategic advisories, and decks.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <Link href="/chat">
            <Button size="lg" className="h-12 px-8 text-base gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/25">
              Launch Studio Free
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="lg" variant="outline" className="h-12 px-8 text-base text-foreground border-border hover:border-primary/40">
              Create Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Interactive Output format strip */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-xs font-semibold text-muted-foreground mb-6 uppercase tracking-widest">
            Seven Synchronized Output Formats from One Source
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {FORMAT_ICONS.map(({ icon: Icon, label, color, bg }) => (
              <Link key={label} href="/chat">
                <div
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border ${bg} text-xs font-semibold transition-all duration-200 hover:-translate-y-1 hover:shadow-lg active:scale-95 cursor-pointer`}
                >
                  <Icon className={`w-4 h-4 ${color}`} />
                  <span className="text-foreground/90">{label}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Feature grid */}
      <section className="px-6 pb-24">
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-border/80 bg-card/70 backdrop-blur-md p-6 flex gap-4 hover:border-primary/40 hover:shadow-lg transition-all duration-200 group"
            >
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-foreground text-sm mb-1.5">{title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 px-6 py-8 bg-card/30 backdrop-blur-sm mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="font-medium text-foreground">ContentForge</span>
            <span>· Built for Smart India Hackathon</span>
          </div>
          <span>Production-Ready GenAI Platform</span>
        </div>
      </footer>
    </div>
  );
}

