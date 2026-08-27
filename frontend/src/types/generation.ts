// Output format types matching the backend contract
export type OutputFormat =
  | "video"
  | "linkedin"
  | "twitter"
  | "advisory"
  | "infographic"
  | "executive_summary"
  | "presentation";

export type SourceContentType = "text" | "document" | "image" | "video" | "url";

export type GenerationParameters = {
  targetAudience?: string;
  tone?: string;
  language?: string;
  detailLevel?: "brief" | "standard" | "detailed";
  objective?: string;
  contentStyle?: string;
  knowledgeBaseId?: string;
};

// --- Per-format output shapes (Section 12 of architecture doc) ---

export type VideoOutput = {
  overview: string;
  script: string;
  storyboard: StoryboardBeat[];
  scenes: Scene[];
  narration: string;
  subtitles: SubtitleEntry[];
};

export type StoryboardBeat = {
  timestamp: string;
  description: string;
  visual: string;
};

export type Scene = {
  id: number;
  title: string;
  duration: string;
  description: string;
  voiceover: string;
};

export type SubtitleEntry = {
  start: string;
  end: string;
  text: string;
};

export type LinkedInOutput = {
  post: string;
  hashtags: string[];
  charCount: number;
  hook: string;
  cta?: string;
};

export type TwitterOutput = {
  thread: TweetCard[];
};

export type TweetCard = {
  index: number;
  text: string;
  charCount: number;
};

export type AdvisoryOutput = {
  title: string;
  executiveSummary: string;
  keyFindings: string[];
  recommendations: string[];
  conclusion: string;
  audience: string;
};

export type InfographicOutput = {
  title: string;
  sections: InfographicSection[];
  colorScheme: string;
  layout: string;
};

export type InfographicSection = {
  heading: string;
  stat?: string;
  body: string;
  icon?: string;
};

export type ExecutiveSummaryOutput = {
  title: string;
  summary: string;
  keyPoints: string[];
  metrics?: { label: string; value: string }[];
  nextSteps: string[];
};

export type PresentationOutput = {
  title: string;
  slides: PresentationSlide[];
  theme: string;
  totalSlides: number;
};

export type PresentationSlide = {
  slideNumber: number;
  title: string;
  content: string[];
  speakerNotes?: string;
  layout: "title" | "bullets" | "two-column" | "image-text" | "closing";
};

// --- Chat session types ---

export type ChatTurnSource = {
  type: SourceContentType;
  content?: string;
  fileName?: string;
  url?: string;
};

export type ChatSession = {
  id: string;
  title: string;
  createdAt: string;
  source: ChatTurnSource;
  requestedFormats: OutputFormat[];
  parameters: GenerationParameters;
  status: "generating" | "completed" | "error";
  outputs: Partial<{
    video: VideoOutput;
    linkedin: LinkedInOutput;
    twitter: TwitterOutput;
    advisory: AdvisoryOutput;
    infographic: InfographicOutput;
    executive_summary: ExecutiveSummaryOutput;
    presentation: PresentationOutput;
  }>;
};

export const OUTPUT_FORMAT_LABELS: Record<OutputFormat, string> = {
  video: "Video Script",
  linkedin: "LinkedIn Post",
  twitter: "Twitter/X Thread",
  advisory: "Advisory",
  infographic: "Infographic",
  executive_summary: "Executive Summary",
  presentation: "Presentation",
};

export const OUTPUT_FORMAT_COLORS: Record<OutputFormat, string> = {
  video: "bg-red-500/20 text-red-400 border-red-500/30",
  linkedin: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  twitter: "bg-sky-500/20 text-sky-400 border-sky-500/30",
  advisory: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  infographic: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  executive_summary: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  presentation: "bg-orange-500/20 text-orange-400 border-orange-500/30",
};
