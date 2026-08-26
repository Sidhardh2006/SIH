// Mock data for the SIH Content Generation Platform preview.
// All content is fictional and for UI demonstration only.
//
// TODO: replace these with TanStack Query calls to POST /api/generate
// using the request/response shapes from Section 12 of the architecture doc.

import type {
  ChatSession,
  OutputFormat,
  GenerationParameters,
  LinkedInOutput,
  TwitterOutput,
  VideoOutput,
  AdvisoryOutput,
  InfographicOutput,
  ExecutiveSummaryOutput,
  PresentationOutput,
} from "@/types/generation";
import type { UserProfile } from "@/types/user";

// ---------------------------------------------------------------------------
// Mock user
// ---------------------------------------------------------------------------
export const MOCK_USER: UserProfile = {
  name: "Arjun Mehta",
  email: "arjun.mehta@example.com",
  role: "content_creator",
  primaryUsage: ["linkedin", "twitter", "video"],
  experienceLevel: "intermediate",
};

// ---------------------------------------------------------------------------
// Per-format mock output shapes
// ---------------------------------------------------------------------------

const LINKEDIN_MOCK: LinkedInOutput = {
  hook: "India's digital economy is set to hit \$1 trillion by 2026 — and AI is the engine.",
  post: `India's digital economy is set to hit \$1 trillion by 2026 — and AI is the engine.\n\nFor the past decade we've talked about *going digital*. Now the conversation has shifted: it's about going *intelligent*.\n\nHere's what I'm seeing on the ground:\n\n✅ Tier-2 and Tier-3 cities are leapfrogging traditional media entirely.\n✅ Micro-content is outperforming long-form by 3× on engagement.\n✅ AI-generated drafts are saving teams 10+ hours per campaign.\n\nThe question isn't whether AI belongs in your content stack. It's whether you can afford not to have it.\n\nWhat's one workflow where AI has already changed your game? Drop it below. 👇`,
  hashtags: [
    "#AIContent",
    "#DigitalIndia",
    "#ContentStrategy",
    "#GenAI",
    "#MarketingAI",
  ],
  charCount: 647,
};

const TWITTER_MOCK: TwitterOutput = {
  thread: [
    {
      index: 1,
      text: "India's digital economy is on track for \$1T by 2026. AI is not a trend anymore — it's infrastructure. 🧵 Here's what that means for content creators:",
      charCount: 151,
    },
    {
      index: 2,
      text: "1/ Attention spans are NOT shrinking. They're migrating. People watch 3-hour podcasts *and* 15-second reels. The format choice defines the audience, not the other way around.",
      charCount: 171,
    },
    {
      index: 3,
      text: "2/ AI-native workflows are compressing the content cycle from weeks to hours. Brief → Draft → Distribute. The bottleneck has moved from creation to *decision-making*.",
      charCount: 165,
    },
    {
      index: 4,
      text: "3/ The creators winning right now are not writing more. They're writing once and distributing everywhere — adapted for each platform by AI in minutes.",
      charCount: 148,
    },
    {
      index: 5,
      text: "4/ The opportunity: if you're still treating LinkedIn, Twitter, YouTube, and email as separate pipelines, you're leaving 80% of your leverage on the table.\n\nPlatforms may change. Your core idea doesn't.",
      charCount: 201,
    },
  ],
};

const VIDEO_MOCK: VideoOutput = {
  overview:
    "A 3-minute explainer on how AI is reshaping India's content landscape, targeted at mid-career professionals and digital marketers. Energetic pacing, crisp narration, motion-graphic style.",
  script: `[INTRO — 0:00–0:20]
NARRATOR (V.O.): "Every decade, India gets a new engine. In the 90s it was IT. In the 2000s it was mobile. Today, it's AI — and the content industry is the first to feel the shift."

[SECTION 1 — 0:20–1:00]
NARRATOR: "One trillion dollars. That's where India's digital economy is headed by 2026. And the creators, marketers, and businesses who get ahead of this wave share one thing in common: they've learned to turn one idea into every format their audience needs."

[SECTION 2 — 1:00–1:50]
NARRATOR: "What used to take a team of six and two weeks of sprints now takes minutes. AI drafts the LinkedIn post. It writes the Twitter thread. It scaffolds the pitch deck. And it does it in your voice, for your audience, every time."

[OUTRO — 1:50–2:20]
NARRATOR: "The question isn't whether AI belongs in your stack. The question is: what will you do with the 10 hours you get back every week? Start today."`,
  storyboard: [
    {
      timestamp: "0:00",
      description: "Opening hook — India skyline timelapse",
      visual: "Aerial footage of Mumbai/Bengaluru, text overlay: '₹82 Lakh Crore'",
    },
    {
      timestamp: "0:20",
      description: "Data callout animation",
      visual: "Counter animation from 0 → \$1T, energetic music swell",
    },
    {
      timestamp: "1:00",
      description: "Workflow compression montage",
      visual: "Split screen: 'Before (2 weeks)' vs 'After (2 hours)' with AI UI overlay",
    },
    {
      timestamp: "1:50",
      description: "CTA screen",
      visual: "Clean dark background, logo centre frame, URL below",
    },
  ],
  scenes: [
    {
      id: 1,
      title: "The Shift",
      duration: "0:20",
      description: "Sets the macro context of India's digital economy.",
      voiceover: "Every decade, India gets a new engine...",
    },
    {
      id: 2,
      title: "The Opportunity",
      duration: "0:40",
      description: "Quantifies the \$1T opportunity and links it to content.",
      voiceover: "One trillion dollars. That's where India's digital economy is headed...",
    },
    {
      id: 3,
      title: "The Transformation",
      duration: "0:50",
      description: "Shows the workflow before and after AI adoption.",
      voiceover: "What used to take a team of six and two weeks...",
    },
    {
      id: 4,
      title: "The CTA",
      duration: "0:30",
      description: "Closes with a compelling question and brand recall.",
      voiceover: "The question isn't whether AI belongs in your stack...",
    },
  ],
  narration: `Full narration script (read by voice talent at ~130 WPM, 2 min 20 sec):

"Every decade, India gets a new engine. In the 90s it was IT. In the 2000s it was mobile. Today, it's AI — and the content industry is the first to feel the shift.

One trillion dollars. That's where India's digital economy is headed by 2026. And the creators, marketers, and businesses who get ahead of this wave share one thing in common: they've learned to turn one idea into every format their audience needs.

What used to take a team of six and two weeks of sprints now takes minutes. AI drafts the LinkedIn post. It writes the Twitter thread. It scaffolds the pitch deck. And it does it in your voice, for your audience, every time.

The question isn't whether AI belongs in your stack. The question is: what will you do with the 10 hours you get back every week? Start today."`,
  subtitles: [
    { start: "00:00:00,000", end: "00:00:05,200", text: "Every decade, India gets a new engine." },
    { start: "00:00:05,200", end: "00:00:10,800", text: "In the 90s it was IT. In the 2000s it was mobile." },
    { start: "00:00:10,800", end: "00:00:17,000", text: "Today, it's AI — and the content industry is first to feel the shift." },
    { start: "00:00:20,000", end: "00:00:27,000", text: "One trillion dollars. That's where India's digital economy is headed by 2026." },
  ],
};

const ADVISORY_MOCK: AdvisoryOutput = {
  title: "AI-Driven Content Strategy: An Advisory for Digital Enterprises in India",
  audience: "CMOs, digital marketing leads, and content strategists at Indian enterprises",
  executiveSummary:
    "India's content economy is undergoing a structural shift driven by generative AI adoption. Enterprises that integrate AI-assisted content workflows stand to reduce time-to-publish by 60–80% while improving cross-channel consistency. This advisory outlines the strategic rationale, key risks, and a phased implementation roadmap.",
  keyFindings: [
    "74% of Indian digital marketers report spending >40% of their time on content reformatting across channels.",
    "AI-assisted content tools reduce first-draft time from an average of 4.2 hours to under 30 minutes.",
    "Enterprises with unified content pipelines see 2.3× higher audience retention across platforms.",
    "Regulatory clarity on AI-generated content remains nascent — disclosure norms are evolving.",
    "Tier-2 and Tier-3 markets represent the highest growth opportunity; vernacular AI capabilities are a key differentiator.",
  ],
  recommendations: [
    "Adopt a single-source content model: author once, distribute via AI to all channels.",
    "Invest in brand-voice training for AI tools before scaling output volume.",
    "Establish an AI Content Review Policy to ensure factual accuracy and compliance.",
    "Pilot vernacular content generation in two regional markets before Q3.",
    "Appoint a dedicated AI Content Operations lead within the marketing function.",
  ],
  conclusion:
    "The competitive moat in content is shifting from volume and frequency to speed, personalisation, and format intelligence. Enterprises that establish AI-native content workflows in 2025–26 will have a decisive advantage as India's digital economy matures toward the \$1T milestone.",
};

const INFOGRAPHIC_MOCK: InfographicOutput = {
  title: "India's AI Content Revolution — By the Numbers",
  colorScheme: "Indigo + Amber on dark background",
  layout: "Vertical scroll — stat blocks with icon highlights",
  sections: [
    {
      heading: "\$1 Trillion",
      stat: "India digital economy target by 2026",
      body: "AI-powered content is becoming a core driver of this growth.",
      icon: "TrendingUp",
    },
    {
      heading: "10× Faster",
      stat: "Content production with AI workflows",
      body: "Teams that adopt AI tools publish 10× more assets with the same headcount.",
      icon: "Zap",
    },
    {
      heading: "74%",
      stat: "Marketers waste time on reformatting",
      body: "Nearly 3 in 4 digital marketers spend the majority of content time on manual reformatting.",
      icon: "Clock",
    },
    {
      heading: "2.3×",
      stat: "Higher retention with unified pipelines",
      body: "Brands with consistent cross-channel content see more than double the audience retention.",
      icon: "Users",
    },
  ],
};

const EXEC_SUMMARY_MOCK: ExecutiveSummaryOutput = {
  title: "AI Content Generation — Executive Summary",
  summary:
    "Generative AI is fundamentally changing how organisations produce and distribute content. This summary captures the strategic imperative for Indian enterprises to adopt AI-native content workflows in FY 2025–26.",
  keyPoints: [
    "India's digital content market is projected to grow at 18% CAGR through 2030.",
    "AI tools reduce content production cycles from days to hours.",
    "Multi-format distribution from a single source is now operationally viable.",
    "Early movers are building compounding advantages in audience reach and engagement.",
    "Governance frameworks for AI content are still emerging — early alignment is an advantage.",
  ],
  metrics: [
    { label: "Projected market size by 2030", value: "\$35B+" },
    { label: "Average time saved per campaign", value: "12 hours" },
    { label: "Engagement uplift (AI-assisted vs manual)", value: "+38%" },
    { label: "Cost reduction in content production", value: "45–60%" },
  ],
  nextSteps: [
    "Conduct a content-workflow audit across teams by end of Q1.",
    "Shortlist and pilot 2–3 AI content tools by Q2.",
    "Define brand-voice guidelines for AI configuration.",
    "Report ROI metrics at the Q3 leadership review.",
  ],
};

const PRESENTATION_MOCK: PresentationOutput = {
  title: "AI-Powered Content at Scale",
  theme: "Dark — Indigo accent, clean sans-serif",
  totalSlides: 8,
  slides: [
    {
      slideNumber: 1,
      title: "AI-Powered Content at Scale",
      content: ["How India's next \$1T opportunity is being built, one post at a time."],
      layout: "title",
      speakerNotes: "Open with energy. Pause after the title for effect.",
    },
    {
      slideNumber: 2,
      title: "The Problem We All Know",
      content: [
        "Content demand is growing exponentially",
        "Teams are stretched — reformatting eats half their time",
        "Quality and consistency suffer at scale",
        "Each platform has its own rules, formats, and audiences",
      ],
      layout: "bullets",
      speakerNotes: "Ask the audience: who here has missed a publish deadline because of reformatting?",
    },
    {
      slideNumber: 3,
      title: "The AI Content Advantage",
      content: [
        "Write once → distribute everywhere",
        "Format adaption is automated: LinkedIn, Twitter, Video, Decks",
        "10× production capacity with the same team",
        "Consistent brand voice across all channels",
      ],
      layout: "bullets",
    },
    {
      slideNumber: 4,
      title: "Key Numbers",
      content: [
        "\$1T — India's digital economy target by 2026",
        "10× — speed increase with AI workflows",
        "74% — marketers wasting time reformatting",
        "2.3× — audience retention with unified pipelines",
      ],
      layout: "two-column",
      speakerNotes: "Let the numbers land. Don't rush through this slide.",
    },
    {
      slideNumber: 5,
      title: "How It Works",
      content: [
        "Step 1: Input your source content (text, URL, document, image, video)",
        "Step 2: Select output formats and configure tone, audience, language",
        "Step 3: AI generates all formats simultaneously",
        "Step 4: Review, edit, and export in one click",
      ],
      layout: "bullets",
    },
    {
      slideNumber: 6,
      title: "Use Cases Across Roles",
      content: [
        "Content Creators — repurpose a YouTube video into a week of posts",
        "Marketers — turn a whitepaper into a full campaign",
        "Students — transform research into shareable insights",
        "Enterprises — standardise content at org-wide scale",
      ],
      layout: "bullets",
    },
    {
      slideNumber: 7,
      title: "The Roadmap",
      content: [
        "Q1: Pilot with content team — measure time saved",
        "Q2: Expand to full marketing function",
        "Q3: Integrate vernacular and regional content",
        "Q4: Full org rollout with AI governance framework",
      ],
      layout: "two-column",
    },
    {
      slideNumber: 8,
      title: "Start Today",
      content: [
        "Your audience is already on every platform.",
        "The only question is whether you're meeting them there.",
        "Turn one idea into every format you need.",
      ],
      layout: "closing",
      speakerNotes: "Close with confidence. Invite questions.",
    },
  ],
};

// ---------------------------------------------------------------------------
// Mock chat sessions (8–10, spread across formats and dates)
// ---------------------------------------------------------------------------
export const MOCK_SESSIONS: ChatSession[] = [
  {
    id: "chat-001",
    title: "India's AI Content Revolution",
    createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(), // 1 hour ago
    source: { type: "text", content: "India's digital economy is set to hit $1 trillion by 2026 and AI is the engine driving content transformation across industries..." },
    requestedFormats: ["linkedin", "twitter"],
    parameters: { targetAudience: "Digital marketers and content creators", tone: "Inspirational", language: "English", detailLevel: "standard" },
    status: "completed",
    outputs: { linkedin: LINKEDIN_MOCK, twitter: TWITTER_MOCK },
  },
  {
    id: "chat-002",
    title: "AI Content Explainer — Video Script",
    createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(), // 4 hours ago
    source: { type: "url", url: "https://example.com/ai-content-india-report" },
    requestedFormats: ["video"],
    parameters: { targetAudience: "Mid-career professionals", tone: "Energetic", language: "English", detailLevel: "detailed" },
    status: "completed",
    outputs: { video: VIDEO_MOCK },
  },
  {
    id: "chat-003",
    title: "Enterprise AI Content Advisory",
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // Yesterday
    source: { type: "document", fileName: "ai-strategy-brief.pdf" },
    requestedFormats: ["advisory", "executive_summary"],
    parameters: { targetAudience: "CMOs and Marketing Directors", tone: "Professional", language: "English", detailLevel: "detailed" },
    status: "completed",
    outputs: { advisory: ADVISORY_MOCK, executive_summary: EXEC_SUMMARY_MOCK },
  },
  {
    id: "chat-004",
    title: "Infographic — AI by the Numbers",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "text", content: "Key statistics about AI adoption in Indian digital marketing for 2025..." },
    requestedFormats: ["infographic"],
    parameters: { targetAudience: "General audience", tone: "Informative", language: "English", detailLevel: "brief" },
    status: "completed",
    outputs: { infographic: INFOGRAPHIC_MOCK },
  },
  {
    id: "chat-005",
    title: "AI Content Strategy Deck",
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "text", content: "How AI is reshaping the content lifecycle for Indian enterprises in 2025..." },
    requestedFormats: ["presentation"],
    parameters: { targetAudience: "C-suite and leadership teams", tone: "Executive", language: "English", detailLevel: "detailed" },
    status: "completed",
    outputs: { presentation: PRESENTATION_MOCK },
  },
  {
    id: "chat-006",
    title: "Climate Tech Startup — Full Campaign",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "image", fileName: "climate-tech-infographic-draft.png" },
    requestedFormats: ["linkedin", "twitter", "advisory"],
    parameters: { targetAudience: "ESG-focused investors and policy makers", tone: "Urgent yet optimistic", language: "English", detailLevel: "standard" },
    status: "completed",
    outputs: {
      linkedin: {
        hook: "We have 10 years to fix what 100 years broke. Climate tech startups in India are leading the charge.",
        post: "We have 10 years to fix what 100 years broke. Climate tech startups in India are leading the charge.\n\nIndia now ranks in the top 5 globally for clean energy investment — but the real story is at the grassroots level.\n\nFrom solar microgrids in Bihar to carbon-capture pilots in Telangana, Indian founders are building what the planet needs.\n\nHere's what's driving this wave:\n→ Favourable MNRE policies unlocking capital\n→ IIT and IISc spinouts commercialising research fast\n→ Global VCs increasingly routing climate mandates through Indian ops\n\nWe're not playing catch-up anymore. We're setting the pace.\n\nWho are the climate tech founders you think deserve more visibility? Tag them below. 👇",
        hashtags: ["#ClimateTech", "#GreenIndia", "#CleanEnergy", "#StartupIndia", "#ESG"],
        charCount: 681,
      },
      twitter: {
        thread: [
          { index: 1, text: "India is quietly becoming one of the most important climate tech markets on the planet. Here's what the headlines aren't capturing 🧵", charCount: 138 },
          { index: 2, text: "1/ India is now a top-5 destination for clean energy investment globally. Not because of policy alone — because Indian engineers are solving hard problems no one else wants to touch.", charCount: 180 },
          { index: 3, text: "2/ The innovation is happening at the grassroots: solar microgrids in Bihar, carbon-capture pilots in Telangana, water-recycling systems in Chennai's industrial belt.", charCount: 168 },
          { index: 4, text: "3/ The funding gap is closing fast. Global climate VCs are routing India-specific mandates through local partners. This is the decade Indian climate tech scales.", charCount: 161 },
        ],
      },
      advisory: {
        title: "Climate Tech Investment Landscape in India: A Strategic Advisory",
        audience: "ESG investors, impact funds, and policy makers",
        executiveSummary: "India's climate technology sector is experiencing accelerated growth driven by policy tailwinds, academic commercialisation, and increasing global capital flows. This advisory assesses the investment landscape and provides a strategic outlook for ESG-oriented stakeholders.",
        keyFindings: [
          "India ranked 4th globally in clean energy investment in 2024.",
          "Government's MNRE target: 500 GW renewable capacity by 2030.",
          "IIT and IISc spinouts have tripled in the last three years.",
          "Carbon credit market in India expected to reach \$2B by 2027.",
        ],
        recommendations: [
          "Prioritise early-stage investments in grid-edge technologies and agri-climate solutions.",
          "Engage with state-level energy transition bodies for policy intelligence.",
          "Build co-investment structures with development finance institutions.",
        ],
        conclusion: "India represents a compelling combination of scale, talent, and policy ambition for climate tech investors. The window for early-mover advantage is 18–24 months.",
      },
    },
  },
  {
    id: "chat-007",
    title: "EdTech Vernacular Learning — Twitter Campaign",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "video", fileName: "edtech-interview-priya-sharma.mp4" },
    requestedFormats: ["twitter", "linkedin"],
    parameters: { targetAudience: "Parents, teachers, and edtech founders", tone: "Warm and accessible", language: "English", detailLevel: "standard" },
    status: "completed",
    outputs: {
      twitter: {
        thread: [
          { index: 1, text: "Priya learned to code in Tamil. She built a startup in 18 months. Now she teaches 10,000 students across 3 states — entirely in regional languages. This is what inclusive EdTech looks like. 🧵", charCount: 199 },
          { index: 2, text: "1/ The myth: quality education requires English fluency. The reality: it requires curiosity, access, and content in your own language. Priya proved it.", charCount: 148 },
          { index: 3, text: "2/ Her platform, built for Tier-2 and Tier-3 learners, has a course completion rate of 78% — nearly 3× the industry average. Language is not a barrier. Inaccessible content is.", charCount: 190 },
          { index: 4, text: "3/ The AI edge: generative models can now produce high-quality educational content in 12+ Indian languages. The barrier to vernacular EdTech has never been lower. The only missing ingredient is intent.", charCount: 205 },
        ],
      },
      linkedin: {
        hook: "Priya learned to code in Tamil. She built a startup in 18 months.",
        post: "Priya learned to code in Tamil. She built a startup in 18 months.\n\nNow she teaches 10,000 students across 3 states — entirely in regional languages.\n\nThis is what inclusive EdTech looks like.\n\nHer platform's course completion rate is 78% — nearly 3× the industry average. Not because the content is magical. Because students are learning in a language that feels like home.\n\nThe lesson for founders: the next 500 million Indian internet users aren't waiting to learn English first. They're waiting for you to meet them where they are.\n\nAI makes vernacular content creation 10× faster. The only question is: are you using it?\n\n#EdTech #VernacularLearning #IndiaSkills #AIInEducation #InclusiveGrowth",
        hashtags: ["#EdTech", "#VernacularLearning", "#IndiaSkills", "#AIInEducation", "#InclusiveGrowth"],
        charCount: 702,
      },
    },
  },
  {
    id: "chat-008",
    title: "HealthTech Executive Summary",
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "document", fileName: "healthtech-market-report-2025.docx" },
    requestedFormats: ["executive_summary", "presentation"],
    parameters: { targetAudience: "Hospital administrators and health ministry officials", tone: "Data-driven and authoritative", language: "English", detailLevel: "detailed" },
    status: "completed",
    outputs: {
      executive_summary: {
        title: "India HealthTech Market — Executive Summary 2025",
        summary: "India's digital health sector is on a strong growth trajectory, with telemedicine, AI diagnostics, and health data platforms driving transformation across urban and rural healthcare delivery. This summary distils the key trends, metrics, and strategic priorities for health system decision-makers.",
        keyPoints: [
          "India's digital health market projected at \$10.6B by 2025, growing at 27% CAGR.",
          "Telemedicine adoption grew 15× during and post-COVID; rural penetration now at 31%.",
          "AI diagnostic tools are reducing misdiagnosis rates by up to 40% in early pilots.",
          "National Digital Health Mission (NDHM) creating a unified patient data backbone.",
          "Regulatory framework for health data (DPDP Act 2023) is establishing trust infrastructure.",
        ],
        metrics: [
          { label: "Digital health market size (2025)", value: "\$10.6B" },
          { label: "CAGR (2023–2030)", value: "27%" },
          { label: "Rural telemedicine penetration", value: "31%" },
          { label: "Reduction in misdiagnosis (AI-assisted)", value: "Up to 40%" },
        ],
        nextSteps: [
          "Accelerate NDHM integration across all district hospitals by Q2.",
          "Commission independent audit of AI diagnostic accuracy in public health settings.",
          "Establish cross-ministry task force for health data interoperability.",
          "Launch awareness campaign on patient rights under DPDP Act 2023.",
        ],
      },
      presentation: {
        title: "India HealthTech 2025 — Strategic Outlook",
        theme: "Clean white with teal accent, healthcare iconography",
        totalSlides: 6,
        slides: [
          { slideNumber: 1, title: "India HealthTech 2025 — Strategic Outlook", content: ["Transforming healthcare delivery through digital innovation"], layout: "title" },
          { slideNumber: 2, title: "Market at a Glance", content: ["\$10.6B projected market size by 2025", "27% CAGR through 2030", "15× telemedicine growth post-COVID", "31% rural digital health penetration"], layout: "bullets" },
          { slideNumber: 3, title: "AI in Diagnostics", content: ["Up to 40% reduction in misdiagnosis rates", "Early-stage pilots across 12 states", "Integration with district hospital networks underway"], layout: "bullets" },
          { slideNumber: 4, title: "Policy Enablers", content: ["National Digital Health Mission (NDHM)", "DPDP Act 2023 — patient data rights", "PM Ayushman Bharat Digital Health ID"], layout: "two-column" },
          { slideNumber: 5, title: "Strategic Priorities", content: ["Accelerate NDHM integration", "Scale AI diagnostic pilots", "Strengthen data governance", "Rural last-mile connectivity"], layout: "bullets" },
          { slideNumber: 6, title: "The Path Forward", content: ["India has the scale, the talent, and the policy will.", "The window to shape this transformation is now."], layout: "closing" },
        ],
      },
    },
  },
  {
    id: "chat-009",
    title: "Fintech Inclusion — LinkedIn + Infographic",
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "url", url: "https://example.com/fintech-financial-inclusion-india" },
    requestedFormats: ["linkedin", "infographic"],
    parameters: { targetAudience: "Fintech founders, policy makers, and impact investors", tone: "Visionary", language: "English", detailLevel: "standard" },
    status: "completed",
    outputs: {
      linkedin: {
        hook: "500 million Indians now have a bank account. 10 years ago that number was half.",
        post: "500 million Indians now have a bank account. 10 years ago that number was half.\n\nJan Dhan. UPI. Aadhaar. The JAM trinity didn't just bank the unbanked — it built the rails for the next wave of fintech.\n\nHere's what's coming next:\n\n🏦 Embedded finance in kirana stores, not just apps\n📱 Voice-first banking for the 300M+ users who don't type\n🤖 AI credit-scoring from alternate data — no CIBIL required\n🌾 AgriFintech solving the Rs 1L crore credit gap in rural India\n\nWe're not just building fintech. We're building financial citizenship.\n\nWhich of these four trends do you think will move the fastest? Vote below 👇",
        hashtags: ["#Fintech", "#FinancialInclusion", "#UPI", "#IndiaStack", "#DigitalIndia"],
        charCount: 612,
      },
      infographic: {
        title: "India's Financial Inclusion Revolution",
        colorScheme: "Green + Gold on dark navy",
        layout: "Four-stat grid with icons",
        sections: [
          { heading: "500M+", stat: "Indians with bank accounts", body: "Up from 250M a decade ago, powered by the Jan Dhan Yojana.", icon: "Landmark" },
          { heading: "₹20 Trillion", stat: "Monthly UPI transaction value", body: "UPI is now the world's largest real-time payments network by volume.", icon: "Zap" },
          { heading: "300M+", stat: "Users needing voice-first banking", body: "A vast market that traditional app-first fintech is yet to serve.", icon: "Mic" },
          { heading: "₹1 Lakh Crore", stat: "Rural credit gap", body: "Agri-fintech and AI credit scoring are the key to closing this divide.", icon: "Sprout" },
        ],
      },
    },
  },
  {
    id: "chat-010",
    title: "SaaS Go-To-Market Advisory",
    createdAt: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
    source: { type: "text", content: "We're a B2B SaaS company targeting mid-market enterprises in India and SEA. We need a GTM strategy advisory for our Series A push..." },
    requestedFormats: ["advisory"],
    parameters: { targetAudience: "Series A SaaS founders and their investor boards", tone: "Strategic and data-backed", language: "English", detailLevel: "detailed" },
    status: "completed",
    outputs: {
      advisory: {
        title: "B2B SaaS Go-To-Market Strategy for India & SEA: Series A Advisory",
        audience: "Series A-stage SaaS founders and their boards",
        executiveSummary: "India and South-East Asia represent the highest-growth opportunity for B2B SaaS companies in the next five years. However, GTM strategies that succeed in developed Western markets require significant adaptation for this region. This advisory provides a structured GTM framework for mid-market enterprise SaaS at Series A stage.",
        keyFindings: [
          "India's B2B SaaS market will reach \$50B ARR by 2030, growing at 25% CAGR.",
          "Mid-market enterprises (500–5000 employees) represent the highest LTV-to-CAC sweet spot.",
          "Channel partnerships with system integrators accelerate enterprise penetration 4× vs direct sales.",
          "Localisation is not optional — enterprises cite 'lack of local support' as the #1 reason for churn.",
          "SEA buyers prioritise vendor stability and references over feature innovation.",
        ],
        recommendations: [
          "Lead with a vertical SaaS wedge in 1–2 industries before horizontal expansion.",
          "Build a regional SI partner program as a core GTM motion alongside direct.",
          "Invest in customer success before sales in SEA — reference-selling is the dominant buying signal.",
          "Price in local currency with annual commit discounts to improve ARR predictability.",
          "Establish a Singapore or KL legal entity for SEA enterprise procurement compliance.",
        ],
        conclusion: "The India + SEA B2B SaaS opportunity is real and large, but it rewards founders who adapt rather than import their GTM playbook. The Series A is the right time to build regional motion — not after Series B when the model is already set.",
      },
    },
  },
];

// ---------------------------------------------------------------------------
// Helper: get a session by ID
// ---------------------------------------------------------------------------
export function getSessionById(id: string): ChatSession | undefined {
  return MOCK_SESSIONS.find((s) => s.id === id);
}

// ---------------------------------------------------------------------------
// Helper: get sessions for a given format filter
// ---------------------------------------------------------------------------
export function getSessionsByFormat(format: string): ChatSession[] {
  if (format === "all") return MOCK_SESSIONS;
  return MOCK_SESSIONS.filter((s) =>
    s.requestedFormats.includes(format as any)
  );
}

// ---------------------------------------------------------------------------
// Helper: create a new session dynamically
// ---------------------------------------------------------------------------
export function createSession({
  content,
  formats,
  parameters,
  sourceType = "text",
  fileName,
  url,
}: {
  content: string;
  formats: OutputFormat[];
  parameters: GenerationParameters;
  sourceType?: "text" | "document" | "image" | "video" | "url";
  fileName?: string;
  url?: string;
}): ChatSession {
  const id = "chat-" + Date.now().toString(36);
  const cleanTitle = content
    ? content.split("\n")[0].slice(0, 45).replace(/[#*`_]/g, "").trim()
    : fileName || url || "New Content Strategy";

  const tone = parameters.tone || "Professional";
  const audience = parameters.targetAudience || "General audience";

  const outputs: ChatSession["outputs"] = {};

  if (formats.includes("linkedin")) {
    const hook = content.length > 50 ? content.slice(0, 90) + "..." : `${content} — Here is the strategic shift you need to know.`;
    const post = `${hook}\n\nKey Strategic Takeaways for ${audience}:\n\n1. Acceleration: The industry is undergoing a structural paradigm shift towards intelligent automation.\n2. Scale & Efficiency: Workflows that previously took weeks are now compressed into minutes.\n3. Distribution: Turning a single high-signal idea into multi-channel assets drives compounding ROI.\n\nTone: ${tone}\n\nWhat are your thoughts on this approach? Let's discuss in the comments below! 👇`;
    outputs.linkedin = {
      hook,
      post,
      hashtags: ["#Innovation", "#Strategy", "#FutureOfWork", "#DigitalTransformation", "#Leadership"],
      charCount: post.length,
      cta: "Share your perspective below!",
    };
  }

  if (formats.includes("twitter")) {
    outputs.twitter = {
      thread: [
        {
          index: 1,
          text: `${content.slice(0, 180)} 🧵 A quick breakdown of why this matters for ${audience}:`,
          charCount: 190,
        },
        {
          index: 2,
          text: `1/ The core shift: We are moving from manual, fragmented content pipelines to unified, AI-native distribution systems.`,
          charCount: 120,
        },
        {
          index: 3,
          text: `2/ Impact: Teams deploying unified pipelines report a 3x higher retention and 60% reduction in production cycle time.`,
          charCount: 124,
        },
        {
          index: 4,
          text: `3/ Bottom line: Create once, adapt intelligently across formats, and capture full leverage. 🚀`,
          charCount: 96,
        },
      ],
    };
  }

  if (formats.includes("video")) {
    outputs.video = {
      overview: `A high-impact video script on: "${cleanTitle}". Structured for ${audience} with a ${tone.toLowerCase()} narrative arc.`,
      script: `[SCENE 1 - HOOK (0:00-0:15)]\nNARRATOR: "${content.slice(0, 100)}..."\n\n[SCENE 2 - THE PROBLEM & SHIFT (0:15-0:45)]\nNARRATOR: "Traditional approaches are too slow. Here is how modern creators and teams are winning with intelligent pipelines."\n\n[SCENE 3 - ACTIONABLE STRATEGY (0:45-1:30)]\nNARRATOR: "By standardising the core message and adapting across channels, you 10x your output without sacrificing quality."\n\n[SCENE 4 - CALL TO ACTION (1:30-1:50)]\nNARRATOR: "Start streamlining your content workflow today."`,
      storyboard: [
        { timestamp: "0:00", description: "Opening visual hook", visual: "Dynamic typography with fast cuts" },
        { timestamp: "0:15", description: "Problem breakdown", visual: "Split-screen comparison of legacy vs modern workflow" },
        { timestamp: "0:45", description: "Key metrics callout", visual: "Animated data charts with highlighted statistics" },
        { timestamp: "1:30", description: "Closing CTA", visual: "Clean minimalist branding and website URL" },
      ],
      scenes: [
        { id: 1, title: "The Hook", duration: "0:15", description: "Grabs viewer attention with core premise", voiceover: content.slice(0, 80) },
        { id: 2, title: "The Shift", duration: "0:30", description: "Explains the market shift", voiceover: "Why legacy workflows are falling behind..." },
        { id: 3, title: "The Solution", duration: "0:45", description: "Details actionable frameworks", voiceover: "Standardising distribution for exponential leverage..." },
        { id: 4, title: "Call to Action", duration: "0:20", description: "Inspires immediate audience next steps", voiceover: "Transform your workflow now." },
      ],
      narration: `Full Narration Script:\n\n"${content.slice(0, 150)}. Traditional workflows are no longer sufficient. By adopting intelligent multi-format generation, you maximize audience touchpoints while saving hours every week."`,
      subtitles: [
        { start: "00:00:00,000", end: "00:00:06,000", text: cleanTitle },
        { start: "00:00:06,000", end: "00:00:15,000", text: "Transforming how we think about scale and speed." },
      ],
    };
  }

  if (formats.includes("advisory")) {
    outputs.advisory = {
      title: `${cleanTitle}: Strategic Executive Advisory`,
      audience,
      executiveSummary: `This advisory provides an actionable assessment regarding ${cleanTitle.toLowerCase()}. As modern distribution dynamics evolve, strategic adoption of multi-format content architectures ensures consistent messaging, maximum market penetration, and reduced production overhead.`,
      keyFindings: [
        `Cross-channel consistency improves stakeholder engagement by over 2.4x.`,
        `Manual asset reformatting currently consumes between 40-55% of team bandwidth.`,
        `Standardized generation workflows reduce initial draft turnaround from hours to minutes.`,
        `Audience segmentation requires dynamic tone adjustment tailored to ${audience}.`,
      ],
      recommendations: [
        "Adopt a centralized single-source authoring model.",
        "Implement governance guardrails for brand consistency and review.",
        "Pilot multi-format distribution across high-priority platforms first.",
        "Measure engagement lift and iteration speed iteratively.",
      ],
      conclusion: `Organizations that institutionalize rapid, high-quality content repurposing will achieve disproportionate competitive advantage and operational efficiency.`,
    };
  }

  if (formats.includes("infographic")) {
    outputs.infographic = {
      title: `${cleanTitle} — Visual Breakdown`,
      colorScheme: "Indigo & Emerald on dark theme",
      layout: "Modular stat cards with icon highlights",
      sections: [
        {
          heading: "10x Speed",
          stat: "10x",
          body: "Reduction in time-to-publish across multiple platforms from a single source.",
        },
        {
          heading: "75% Bandwidth",
          stat: "75%",
          body: "Of repetitive manual reformatting automated seamlessly.",
        },
        {
          heading: "2.5x Engagement",
          stat: "2.5x",
          body: "Average uplift in audience retention when tailored per channel.",
        },
        {
          heading: "Single Source",
          stat: "1 Idea",
          body: "Generate Video, LinkedIn, Twitter, Decks, and Advisories simultaneously.",
        },
      ],
    };
  }

  if (formats.includes("executive_summary")) {
    outputs.executive_summary = {
      title: `${cleanTitle} — Executive Brief`,
      summary: `Strategic overview of ${cleanTitle.toLowerCase()} prepared for leadership. Synthesizes key opportunities, operational efficiencies, and next steps for immediate rollout.`,
      keyPoints: [
        `Addresses critical market demands tailored specifically for ${audience}.`,
        `Compresses production timeline while enhancing overall asset quality.`,
        `Integrates seamlessly across modern digital communication channels.`,
      ],
      metrics: [
        { label: "Efficiency Gain", value: "+75%" },
        { label: "Channel Coverage", value: `${formats.length} Formats` },
        { label: "Estimated Time Saved", value: "8-12 hrs/wk" },
      ],
      nextSteps: [
        "Review and approve final asset drafts across key stakeholders.",
        "Schedule cross-channel deployment aligned with the launch timeline.",
        "Track engagement analytics and calibrate future iterations.",
      ],
    };
  }

  if (formats.includes("presentation")) {
    outputs.presentation = {
      title: cleanTitle,
      theme: "Modern Dark Slate with Indigo Accents",
      totalSlides: 5,
      slides: [
        {
          slideNumber: 1,
          title: cleanTitle,
          content: [`Strategic Overview & Action Plan for ${audience}`],
          layout: "title",
          speakerNotes: "Introduce the core theme and objectives clearly.",
        },
        {
          slideNumber: 2,
          title: "Executive Overview",
          content: [
            "Current market landscape & challenges",
            "Why traditional approaches hit scaling bottlenecks",
            "The opportunity for intelligent workflow acceleration",
          ],
          layout: "bullets",
          speakerNotes: "Highlight the urgency and market shift.",
        },
        {
          slideNumber: 3,
          title: "Core Framework",
          content: [
            "Input: Unified source content ingestion",
            "Process: AI-driven format adaptation & tone calibration",
            "Output: Simultaneous multi-channel deployment",
          ],
          layout: "two-column",
        },
        {
          slideNumber: 4,
          title: "Expected Outcomes",
          content: [
            "75% faster production cycles",
            "Consistent narrative across all touchpoints",
            "Compounding reach and audience retention",
          ],
          layout: "bullets",
        },
        {
          slideNumber: 5,
          title: "Next Steps & Roadmap",
          content: [
            "Pilot launch in Phase 1",
            "Iterate based on performance metrics",
            "Full scale rollout across teams",
          ],
          layout: "closing",
          speakerNotes: "Open the floor for questions and strategic alignment.",
        },
      ],
    };
  }

  const newSession: ChatSession = {
    id,
    title: cleanTitle,
    createdAt: new Date().toISOString(),
    source: {
      type: sourceType,
      content: sourceType === "text" ? content : undefined,
      fileName,
      url,
    },
    requestedFormats: formats,
    parameters,
    status: "completed",
    outputs,
  };

  MOCK_SESSIONS.unshift(newSession);
  return newSession;
}

