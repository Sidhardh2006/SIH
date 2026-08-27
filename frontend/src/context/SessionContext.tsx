"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { ChatSession, OutputFormat, GenerationParameters } from "@/types/generation";
import { createSession as createMockSession, MOCK_SESSIONS } from "@/lib/mock-data";
import { generateContent, regenerateDeliverable as apiRegenerateDeliverable, GenerationResponse, DeliverableOut } from "@/lib/api/generation";
import { createKnowledgeBase, listKnowledgeBases, KnowledgeBaseOut } from "@/lib/api/knowledge-bases";

interface SessionContextType {
  sessions: ChatSession[];
  knowledgeBases: KnowledgeBaseOut[];
  isGenerating: boolean;
  createSession: (params: {
    content: string;
    formats: OutputFormat[];
    parameters: GenerationParameters;
    files?: File[];
  }) => Promise<ChatSession>;
  regenerateDeliverable: (sessionId: string, format: OutputFormat) => Promise<void>;
  refreshKnowledgeBases: () => Promise<void>;
}

const SessionContext = createContext<SessionContextType | undefined>(undefined);

// Helper function to parse plain text/markdown deliverables into structured objects for the UI cards
function parseContentToFormat(type: OutputFormat, title: string, content: string): any {
  // If the content is valid JSON, we parse it directly.
  try {
    const trimmed = content.trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      const parsed = JSON.parse(trimmed);
      if (parsed && typeof parsed === "object") {
        return parsed;
      }
    }
  } catch (e) {
    // Fall back to heuristic parsing if it's not valid JSON
  }

  switch (type) {
    case "linkedin": {
      const hashtags = (content.match(/#\w+/g) || []).map((t) => t.trim());
      const firstLine = content.split("\n")[0] || "LinkedIn Post";
      return {
        post: content,
        hashtags,
        charCount: content.length,
        hook: firstLine,
      };
    }
    case "twitter": {
      let tweets: string[] = [];
      if (content.includes("---")) {
        tweets = content.split(/---+/).map((t) => t.trim()).filter(Boolean);
      } else {
        const segments = content.split(/\n\n+/);
        let currentTweet = "";
        for (const segment of segments) {
          const trimmed = segment.trim();
          if (/^(?:\d+[\/\.]|\[\d+\])/.test(trimmed)) {
            if (currentTweet) tweets.push(currentTweet.trim());
            currentTweet = trimmed;
          } else {
            if (currentTweet) currentTweet += "\n\n" + trimmed;
            else currentTweet = trimmed;
          }
        }
        if (currentTweet) tweets.push(currentTweet.trim());
      }
      if (tweets.length === 0) {
        tweets = [content.trim()];
      }
      return {
        thread: tweets.map((t, idx) => ({
          index: idx + 1,
          text: t,
          charCount: t.length,
        })),
      };
    }
    case "video": {
      const paragraphs = content.split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
      const script = content;
      const overview = paragraphs[0] || "Video Script Overview";
      const scenes = paragraphs.map((p, idx) => ({
        id: idx + 1,
        title: `Scene ${idx + 1}`,
        duration: "0:15",
        description: `Visual illustration for scene ${idx + 1}`,
        voiceover: p,
      }));
      const storyboard = paragraphs.map((p, idx) => ({
        timestamp: `0:${idx * 15}`,
        description: `Storyboard action ${idx + 1}`,
        visual: p.slice(0, 100) + "...",
      }));
      const subtitles = paragraphs.map((p, idx) => ({
        start: `00:00:${idx * 15},000`,
        end: `00:00:${(idx + 1) * 15},000`,
        text: p.slice(0, 80),
      }));
      return {
        overview,
        script,
        storyboard,
        scenes,
        narration: content,
        subtitles,
      };
    }
    case "advisory": {
      const lines = content.split("\n");
      let execSummary = "";
      const keyFindings: string[] = [];
      const recommendations: string[] = [];
      let conclusion = "";
      let currentSection = "summary";

      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        if (/summary|overview/i.test(trimmed) && trimmed.length < 30) {
          currentSection = "summary";
        } else if (/finding/i.test(trimmed) && trimmed.length < 30) {
          currentSection = "findings";
        } else if (/recommendation/i.test(trimmed) && trimmed.length < 30) {
          currentSection = "recommendations";
        } else if (/conclusion|outlook/i.test(trimmed) && trimmed.length < 30) {
          currentSection = "conclusion";
        } else {
          if (currentSection === "summary") {
            execSummary += (execSummary ? "\n" : "") + trimmed;
          } else if (currentSection === "findings") {
            keyFindings.push(trimmed.replace(/^[-*•\d\.\s]+/, ""));
          } else if (currentSection === "recommendations") {
            recommendations.push(trimmed.replace(/^[-*•\d\.\s]+/, ""));
          } else if (currentSection === "conclusion") {
            conclusion += (conclusion ? "\n" : "") + trimmed;
          }
        }
      }
      if (!execSummary) execSummary = content.slice(0, 200) + "...";
      if (keyFindings.length === 0) keyFindings.push("Key strategic finding from the text content.");
      if (recommendations.length === 0) recommendations.push("Take proactive measures to integrate processes.");
      if (!conclusion) conclusion = "Evaluation complete.";

      return {
        title,
        audience: "Stakeholders",
        executiveSummary: execSummary,
        keyFindings,
        recommendations,
        conclusion,
      };
    }
    case "infographic": {
      const sections: any[] = [];
      const lines = content.split("\n");
      let currentSection = { heading: "", stat: "", body: "" };
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        if (trimmed.startsWith("###") || trimmed.startsWith("##") || (trimmed.length < 40 && /^\d+\.\s+\w+/.test(trimmed))) {
          if (currentSection.heading) sections.push(currentSection);
          currentSection = { heading: trimmed.replace(/^[#\d\.\s]+/, ""), stat: "", body: "" };
        } else if (/^(?:\d+%\s+|\d+x\s+)/.test(trimmed)) {
          const match = trimmed.match(/^(\d+%\s+|\d+x\s+)/);
          currentSection.stat = match ? match[0].trim() : "";
          currentSection.body = trimmed.replace(/^(\d+%\s+|\d+x\s+)/, "");
        } else {
          if (currentSection.heading) {
            currentSection.body += (currentSection.body ? " " : "") + trimmed;
          }
        }
      }
      if (currentSection.heading) sections.push(currentSection);
      if (sections.length === 0) {
        sections.push({
          heading: "Overview Summary",
          stat: "100%",
          body: content.slice(0, 150),
        });
      }
      return {
        title,
        sections,
        colorScheme: "Indigo Theme",
        layout: "Standard Grid",
      };
    }
    case "executive_summary": {
      const lines = content.split("\n");
      let summary = "";
      const keyPoints: string[] = [];
      const nextSteps: string[] = [];
      let section = "summary";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed) continue;
        if (/point|takeaway|finding/i.test(trimmed) && trimmed.length < 30) {
          section = "points";
        } else if (/step|action|roadmap/i.test(trimmed) && trimmed.length < 30) {
          section = "steps";
        } else {
          if (section === "summary") summary += (summary ? "\n" : "") + trimmed;
          else if (section === "points") keyPoints.push(trimmed.replace(/^[-*•\d\.\s]+/, ""));
          else if (section === "steps") nextSteps.push(trimmed.replace(/^[-*•\d\.\s]+/, ""));
        }
      }
      if (!summary) summary = content.slice(0, 200);
      if (keyPoints.length === 0) keyPoints.push("Key takeaway synthesized from content inputs.");
      if (nextSteps.length === 0) nextSteps.push("Perform validation of generated formats.");
      return {
        title,
        summary,
        keyPoints,
        metrics: [
          { label: "Completion", value: "100%" },
          { label: "Format", value: "Synthesis" },
        ],
        nextSteps,
      };
    }
    case "presentation": {
      let slideTexts: string[] = [];
      if (content.includes("---")) {
        slideTexts = content.split(/---+/).map((t) => t.trim()).filter(Boolean);
      } else {
        const lines = content.split("\n");
        let currentSlide = "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (/^slide\s+\d+/i.test(trimmed)) {
            if (currentSlide) slideTexts.push(currentSlide.trim());
            currentSlide = trimmed;
          } else {
            currentSlide += "\n" + line;
          }
        }
        if (currentSlide) slideTexts.push(currentSlide.trim());
      }
      if (slideTexts.length === 0) {
        slideTexts = [content];
      }
      const slides = slideTexts.map((sText, index) => {
        const sLines = sText.split("\n").map((l) => l.trim()).filter(Boolean);
        const sTitle = sLines[0] ? sLines[0].replace(/^[#\s\d\.\-:]+/, "") : `Slide ${index + 1}`;
        const sContent = sLines.slice(1).filter((l) => l.startsWith("-") || l.startsWith("*") || l.length > 10).map((l) => l.replace(/^[-*•\s\d\.]+/, ""));
        return {
          slideNumber: index + 1,
          title: sTitle,
          content: sContent.length > 0 ? sContent : [sText.slice(0, 150)],
          layout: (index === 0 ? "title" : index === slideTexts.length - 1 ? "closing" : "bullets") as any,
          speakerNotes: `Speaker guide notes for slide ${index + 1}`,
        };
      });
      return {
        title,
        slides,
        theme: "Modern Dark Theme",
        totalSlides: slides.length,
      };
    }
  }
  return content;
}

// Maps backend GenerationResponse to frontend ChatSession structure
function mapResponseToSession(res: GenerationResponse, formats: OutputFormat[], parameters: GenerationParameters): ChatSession {
  const outputs: ChatSession["outputs"] = {};
  
  res.deliverables.forEach((d) => {
    // Map backend 'twitter_x' output type to frontend 'twitter'
    const frontendFormat = d.type === "twitter_x" ? "twitter" : (d.type as OutputFormat);
    outputs[frontendFormat] = parseContentToFormat(frontendFormat, d.title, d.content);
  });

  return {
    id: res.generation_id,
    title: res.query.slice(0, 45) + (res.query.length > 45 ? "..." : ""),
    createdAt: new Date().toISOString(),
    source: {
      type: res.source_chunks.length > 0 ? "document" : "text",
      content: res.query,
      fileName: res.source_chunks[0]?.file_name || undefined,
    },
    requestedFormats: formats,
    parameters,
    status: "completed",
    outputs,
  };
}

export const SessionProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [knowledgeBases, setKnowledgeBases] = useState<KnowledgeBaseOut[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  // Load sessions from localStorage or fallback to MOCK_SESSIONS
  useEffect(() => {
    const saved = localStorage.getItem("forge_sessions");
    if (saved) {
      try {
        setSessions(JSON.parse(saved));
      } catch (e) {
        setSessions(MOCK_SESSIONS);
      }
    } else {
      setSessions(MOCK_SESSIONS);
      localStorage.setItem("forge_sessions", JSON.stringify(MOCK_SESSIONS));
    }
    refreshKnowledgeBases();
  }, []);

  const refreshKnowledgeBases = async () => {
    try {
      const list = await listKnowledgeBases();
      setKnowledgeBases(list);
    } catch (e) {
      console.warn("FastAPI backend offline. Using mock knowledge bases.");
      setKnowledgeBases([
        {
          id: "default",
          name: "Default Knowledge Base",
          description: "ChromaDB vector space default collection",
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
          file_count: 0,
          chunk_count: 0,
        },
      ]);
    }
  };

  const createSession = async (params: {
    content: string;
    formats: OutputFormat[];
    parameters: GenerationParameters;
    files?: File[];
  }): Promise<ChatSession> => {
    setIsGenerating(true);
    let kbId = params.parameters.knowledgeBaseId || "default";

    try {
      // 1. Ingestion Workflow
      if (params.files && params.files.length > 0) {
        const kbName = `KB_${Date.now().toString(36)}`;
        const kb = await createKnowledgeBase(kbName, params.files);
        kbId = kb.knowledge_base_id;
        await refreshKnowledgeBases();
      } else if (params.content && kbId === "default") {
        // If they only put text, upload a virtual txt file to ensure RAG contexts
        const virtualFile = new File([params.content], "source_text.txt", { type: "text/plain" });
        const kbName = `KB_Text_${Date.now().toString(36)}`;
        const kb = await createKnowledgeBase(kbName, [virtualFile]);
        kbId = kb.knowledge_base_id;
        await refreshKnowledgeBases();
      }

      // 2. Generation Workflow
      // Map frontend 'twitter' to backend 'twitter_x'
      const backendOutputs = params.formats.map((f) => (f === "twitter" ? "twitter_x" : f)) as any[];

      const response = await generateContent({
        knowledge_base_id: kbId,
        outputs: backendOutputs,
        query: params.content || "Summarize the key information.",
        category: params.parameters.objective || "General",
        tone: params.parameters.tone || "Professional",
        audience: params.parameters.targetAudience || "General audience",
        additional_instructions: params.parameters.contentStyle || "",
      });

      const newSession = mapResponseToSession(response, params.formats, params.parameters);
      setSessions((prev) => {
        const updated = [newSession, ...prev];
        localStorage.setItem("forge_sessions", JSON.stringify(updated));
        return updated;
      });

      setIsGenerating(false);
      return newSession;
    } catch (e) {
      console.error("Backend generation request failed, reverting to mock data. Error:", e);
      
      // Fallback: Generate mock session
      const mockSession = createMockSession({
        content: params.content,
        formats: params.formats,
        parameters: params.parameters,
        sourceType: params.files && params.files.length > 0 ? "document" : "text",
        fileName: params.files?.[0]?.name,
      });

      setSessions((prev) => {
        const updated = [mockSession, ...prev.filter((s) => s.id !== mockSession.id)];
        localStorage.setItem("forge_sessions", JSON.stringify(updated));
        return updated;
      });

      setIsGenerating(false);
      return mockSession;
    }
  };

  const regenerateDeliverable = async (sessionId: string, format: OutputFormat) => {
    setIsGenerating(true);
    const session = sessions.find((s) => s.id === sessionId);
    if (!session) {
      setIsGenerating(false);
      return;
    }

    try {
      const backendFormat = format === "twitter" ? "twitter_x" : format;
      const res = await apiRegenerateDeliverable(sessionId, backendFormat as any);
      
      const newDeliverable = res.deliverables.find(
        (d) => d.type === backendFormat
      );

      if (newDeliverable) {
        const parsedContent = parseContentToFormat(format, newDeliverable.title, newDeliverable.content);
        
        setSessions((prev) => {
          const updated = prev.map((s) => {
            if (s.id === sessionId) {
              return {
                ...s,
                outputs: {
                  ...s.outputs,
                  [format]: parsedContent,
                },
              };
            }
            return s;
          });
          localStorage.setItem("forge_sessions", JSON.stringify(updated));
          return updated;
        });
      }
    } catch (e) {
      console.error("Backend regeneration failed, falling back to mock variation. Error:", e);
      
      // Re-trigger static mock value variation
      setSessions((prev) => {
        const updated = prev.map((s) => {
          if (s.id === sessionId) {
            // Apply a simple text modification for the mock variation
            let updatedOutput = { ...s.outputs[format] };
            if (format === "linkedin" && updatedOutput && "post" in updatedOutput) {
              updatedOutput.post = `🚀 Revised Perspective (Mock):\n\n${updatedOutput.post}`;
            } else if (format === "twitter" && updatedOutput && "thread" in updatedOutput) {
              updatedOutput.thread = (updatedOutput.thread as any[]).map((t, idx) => ({
                ...t,
                text: idx === 0 ? `✨ Revised thread: ${t.text}` : t.text,
              }));
            }
            return {
              ...s,
              outputs: {
                ...s.outputs,
                [format]: updatedOutput,
              },
            };
          }
          return s;
        });
        localStorage.setItem("forge_sessions", JSON.stringify(updated));
        return updated;
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <SessionContext.Provider
      value={{
        sessions,
        knowledgeBases,
        isGenerating,
        createSession,
        regenerateDeliverable,
        refreshKnowledgeBases,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
};

export const useSession = () => {
  const context = useContext(SessionContext);
  if (!context) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
};
