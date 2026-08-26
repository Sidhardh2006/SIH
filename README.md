# 🚀 ContentForge — AI Multi-Format Content Platform

> **Smart India Hackathon (SIH)** — Transforming a single idea, document, or media into 7 production-grade, audience-tailored content formats in seconds.

---

## 🌟 Overview

**ContentForge** is an intelligent AI-powered content generation and repurposing platform designed to solve cross-platform distribution bottlenecks. Instead of manually tailoring raw research, reports, or articles for each marketing and executive channel, ContentForge ingests universal inputs (text, documents, links, media) and simultaneously produces synchronized, high-impact outputs tailored for diverse audiences and platforms.

---

## ✨ Key Features

- **🌐 Universal Input Support**: Ingest raw prompts, long-form articles, PDFs/DOCX, high-res images, video files, or web URLs.
- **⚡ 7 Synchronized Output Formats**:
  1. 🎬 **Video Script**: Scene-by-scene visual cues, narration timestamps, and production notes.
  2. 💼 **LinkedIn Post**: Professional hook, structured insights, call-to-action, and optimized hashtags.
  3. 🐦 **Twitter/X Thread**: Viral multi-tweet sequence with engagement hooks and numbered breakdowns.
  4. 📑 **Strategic Advisory**: Executive recommendations, risk matrices, and actionable timelines.
  5. 📊 **Executive Summary**: High-level key takeaways, metrics overview, and bottom-line impact.
  6. 🖼️ **Infographic Blueprint**: Structured visual data points, section dividers, and stat callouts.
  7. 📽️ **Presentation Deck**: Multi-slide decks with speaker notes and an interactive full-screen presentation mode.
- **🎛️ Dynamic Audience & Tone Calibration**: Fine-tune target demographic, formality/tone of voice, language, and technical depth per generation.
- **🛠️ Interactive Studio & Library**:
  - Live inline editing and single-format regeneration.
  - One-click copy, formatted markdown export, and fullscreen presentation viewer.
  - Personal library dashboard with tag filtering, search, and history tracking.
- **🌓 Theme & Accessibility**: Dark and light mode support with fluid responsive layouts and accessible Radix UI primitives.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router, Turbopack)
- **UI Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) & [Tailwind Animate](https://github.com/jamiebuilds/tailwindcss-animate)
- **Components**: [shadcn/ui](https://ui.shadcn.com/) / [Radix UI](https://www.radix-ui.com/) Primitives
- **Icons**: [Lucide React](https://lucide.dev/)
- **State & Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) & React Hooks
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

---

## 📁 Repository Structure

```text
SIH/
├── .gitignore
├── README.md
└── frontend/
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── next.config.js
    └── src/
        ├── app/
        │   ├── page.tsx               # Landing page & feature showcase
        │   ├── layout.tsx             # Root layout & theme provider
        │   ├── globals.css            # Tailwind theme tokens & base styles
        │   ├── chat/                  # AI Studio & interactive generation
        │   │   ├── page.tsx           # Studio workspace
        │   │   └── [chatId]/page.tsx  # Dynamic conversation session
        │   ├── dashboard/             # Generation history & library
        │   ├── login/                 # Authentication portal
        │   ├── signup/                # User onboarding & role configuration
        │   └── settings/              # User preferences & API configurations
        ├── components/
        │   ├── chat/                  # Chat bar, format chips, & live outputs
        │   │   └── outputs/           # Dedicated format renderers (Video, LinkedIn, Slides, etc.)
        │   ├── dashboard/             # Library cards, grids, and filters
        │   ├── onboarding/            # Stepper workflows for user profiling
        │   ├── ui/                    # Reusable shadcn/ui components
        │   └── ThemeToggle.tsx        # Dark/Light mode switcher
        ├── lib/
        │   ├── utils.ts               # Class merging & utility helpers
        │   └── mock-data.ts           # Demo datasets & sample generations
        └── types/
            ├── generation.ts          # Output format & generation schema
            └── user.ts                # User profile & preferences schema
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v18.18.0` or later (Node 20+ recommended)
- **Package Manager**: `npm`, `yarn`, `pnpm`, or `bun`

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sidhardh2006/SIH.git
   cd SIH/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available Scripts

Inside the `frontend/` directory:

| Command | Description |
| :--- | :--- |
| `npm run dev` | Runs the Next.js development server with hot-reloading |
| `npm run build` | Compiles the production build |
| `npm run start` | Starts the production server |
| `npm run lint` | Checks code formatting and ESLint rules |

---

## 👥 Authors & Acknowledgments

- **Team**: SIH Innovation Team
- Developed for **Smart India Hackathon (SIH)**
