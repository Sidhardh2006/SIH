"use client";

import { useState, useEffect } from "react";
import { Copy, RefreshCw, Download, Check, Play, Pause, RotateCcw, Clapperboard, Sparkles, Volume2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { VideoOutput } from "@/types/generation";

interface VideoOutputCardProps {
  data: VideoOutput;
}

export function VideoOutputCard({ data }: VideoOutputCardProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSceneIdx, setActiveSceneIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false);
            return 0;
          }
          const next = prev + 2;
          const sceneIndex = Math.min(
            data.scenes.length - 1,
            Math.floor((next / 100) * data.scenes.length)
          );
          setActiveSceneIdx(sceneIndex);
          return next;
        });
      }, 200);
    }
    return () => clearInterval(interval);
  }, [isPlaying, data.scenes.length]);

  const handleTogglePlay = () => {
    if (progress >= 100) {
      setProgress(0);
      setActiveSceneIdx(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const fullContent = `=========================================================\n${data.overview}\n=========================================================\n\n[FULL SCRIPT]\n${data.script}\n\n[STORYBOARD]\n${data.storyboard.map(s => `${s.timestamp} - ${s.description}\nVisual: ${s.visual}`).join("\n\n")}\n\n[SCENES]\n${data.scenes.map(s => `Scene ${s.id} (${s.duration}): ${s.title}\nVO: ${s.voiceover}`).join("\n\n")}\n\n[SUBTITLES (SRT Format)]\n${data.subtitles.map((s, i) => `${i+1}\n${s.start} --> ${s.end}\n${s.text}`).join("\n\n")}`;
    const blob = new Blob([fullContent], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `video-production-package-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const currentScene = data.scenes[activeSceneIdx] || data.scenes[0];

  return (
    <div className="space-y-4">
      {/* Interactive Simulation Header */}
      <div className="rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-500/15 via-red-500/5 to-transparent p-5 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center">
              <Clapperboard className="w-4 h-4 text-red-400" />
            </div>
            <div>
              <p className="text-xs font-bold text-red-400 uppercase tracking-wider">Scene Playback Simulator</p>
              <p className="text-sm font-semibold text-foreground">{currentScene.title}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              onClick={handleTogglePlay}
              className="h-8 px-3 gap-1.5 text-xs bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/20 active:scale-95"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? "Pause Scene" : "Preview Playback"}</span>
            </Button>
            <button
              onClick={() => { setProgress(0); setActiveSceneIdx(0); setIsPlaying(false); }}
              className="w-8 h-8 rounded-xl border border-border flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted active:scale-95 transition-all"
              title="Restart"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Live Voiceover Box */}
        <div className="rounded-xl border border-border/80 bg-background/80 backdrop-blur-md p-4 space-y-2">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5 text-red-400 font-medium">
              <Volume2 className="w-3.5 h-3.5" />
              Voiceover ({currentScene.duration})
            </span>
            <span className="font-mono">{Math.round(progress)}% timeline</span>
          </div>
          <p className="text-sm text-foreground/95 italic leading-relaxed">
            "{currentScene.voiceover}"
          </p>
          <p className="text-xs text-muted-foreground pt-1 border-t border-border/40">
            🎬 Visual Cue: {currentScene.description}
          </p>
        </div>

        {/* Progress scrub line */}
        <div className="w-full h-2 rounded-full bg-muted/80 overflow-hidden relative cursor-pointer" onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const clickPos = (e.clientX - rect.left) / rect.width;
          setProgress(clickPos * 100);
          setActiveSceneIdx(Math.min(data.scenes.length - 1, Math.floor(clickPos * data.scenes.length)));
        }}>
          <div
            className="h-full bg-gradient-to-r from-red-500 to-orange-400 transition-all duration-150 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="overview">
        <TabsList className="bg-muted/70 h-9 p-1 rounded-xl flex-wrap">
          {["overview", "script", "storyboard", "scenes", "narration", "subtitles"].map((t) => (
            <TabsTrigger key={t} value={t} className="text-xs capitalize h-7 px-3 rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-sm">
              {t}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="overview" className="mt-3">
          <div className="rounded-2xl border border-border bg-card/60 p-4">
            <p className="text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">{data.overview}</p>
          </div>
        </TabsContent>

        <TabsContent value="script" className="mt-3">
          <pre className="text-xs sm:text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap font-mono bg-muted/40 border border-border p-4 rounded-2xl overflow-auto max-h-72">
            {data.script}
          </pre>
        </TabsContent>

        <TabsContent value="storyboard" className="mt-3 space-y-2.5">
          {data.storyboard.map((beat, i) => (
            <div key={i} className="flex gap-3 rounded-2xl border border-border bg-card/60 p-3.5 hover:border-red-500/30 transition-colors">
              <div className="text-xs font-mono font-bold text-red-400 shrink-0 pt-0.5 bg-red-500/10 px-2 py-1 rounded-lg border border-red-500/20 h-fit">
                {beat.timestamp}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{beat.description}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{beat.visual}</p>
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="scenes" className="mt-3 space-y-2.5">
          {data.scenes.map((scene, idx) => (
            <div
              key={scene.id}
              onClick={() => { setActiveSceneIdx(idx); setProgress((idx / data.scenes.length) * 100); }}
              className={cn(
                "rounded-2xl border p-4 cursor-pointer transition-all duration-200 active:scale-[0.99]",
                activeSceneIdx === idx
                  ? "border-red-500 bg-red-500/10 shadow-sm ring-1 ring-red-500/30"
                  : "border-border bg-card/60 hover:border-red-500/30"
              )}
            >
              <div className="flex items-center justify-between mb-1.5">
                <p className="text-sm font-bold text-foreground">Scene {scene.id}: {scene.title}</p>
                <span className="text-xs text-red-400 bg-red-500/15 border border-red-500/30 px-2 py-0.5 rounded-full font-medium">
                  {scene.duration}
                </span>
              </div>
              <p className="text-xs text-muted-foreground mb-1">{scene.description}</p>
              <p className="text-xs text-foreground/90 italic">"{scene.voiceover}"</p>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="narration" className="mt-3">
          <pre className="text-xs sm:text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap bg-muted/40 border border-border p-4 rounded-2xl overflow-auto max-h-72">
            {data.narration}
          </pre>
        </TabsContent>

        <TabsContent value="subtitles" className="mt-3">
          <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {data.subtitles.map((s, i) => (
              <div key={i} className="flex items-start gap-3 text-xs font-mono bg-muted/30 border border-border/50 p-2 rounded-xl">
                <span className="text-red-400 shrink-0 font-bold">{s.start} → {s.end}</span>
                <span className="text-foreground/90">{s.text}</span>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* Action Toolbar */}
      <div className="flex items-center flex-wrap gap-2 pt-2 border-t border-border">
        <Button
          size="sm"
          variant="outline"
          onClick={() => handleCopy(data.script)}
          className="h-8 gap-1.5 text-xs hover:border-primary/50 text-foreground"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          {copied ? "Script Copied!" : "Copy Production Script"}
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={handleExport}
          className="h-8 gap-1.5 text-xs text-muted-foreground hover:text-foreground"
        >
          <Download className="w-3.5 h-3.5" />
          Export Production Bundle
        </Button>
      </div>
    </div>
  );
}

