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
- **State Management**: React Context API (`SessionContext`) with `localStorage` persistence
- **Data Fetching**: Native `fetch` API client modules (`src/lib/api/`)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Backend**: [FastAPI](https://fastapi.tiangolo.com/) (Python) with ChromaDB & Ollama (local LLM)

---

## 📁 Repository Structure

```text
SIH/
├── .gitignore
├── README.md
├── backend_integration_guide.md   # FastAPI backend API contract & integration guide
└── frontend/
    ├── .env.local                 # Local environment config (API URL)
    ├── package.json
    ├── tsconfig.json
    ├── tailwind.config.js
    ├── next.config.js
    └── src/
        ├── app/
        │   ├── page.tsx               # Landing page & feature showcase
        │   ├── layout.tsx             # Root layout, theme & SessionProvider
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
        ├── context/
        │   └── SessionContext.tsx     # Global session state, API orchestration & mock fallbacks
        ├── lib/
        │   ├── utils.ts               # Class merging & utility helpers
        │   ├── mock-data.ts           # Demo datasets & offline fallback generator
        │   └── api/
        │       ├── auth.ts            # Login, register & user profile API client
        │       ├── generation.ts      # Content generation & regeneration API client
        │       └── knowledge-bases.ts # Knowledge base creation & listing API client
        └── types/
            ├── generation.ts          # Output format & generation schema
            └── user.ts                # User profile & preferences schema
```

---

## 🚀 Getting Started

### Prerequisites

**Frontend:**
- **Node.js**: `v18.18.0` or later (Node 20+ recommended)
- **Package Manager**: `npm`, `yarn`, `pnpm`, or `bun`

**Backend (for live AI generation):**
- **Python**: `3.10+`
- **Ollama**: Running locally on `http://localhost:11434` with `llama3:latest` and `nomic-embed-text:latest` models pulled
- **Tesseract OCR**: Installed and on system `PATH` (for image/PDF ingestion)
- **Poppler**: `pdftoppm` or `pdfimages` on system `PATH` (for scanned PDF parsing)

> **Note**: The frontend works fully in **offline/mock mode** if the backend is not running. All generation results will be simulated locally.

### Frontend Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Sidhardh2006/SIH.git
   cd SIH/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment** (optional — defaults to `http://localhost:8000`):
   ```bash
   # frontend/.env.local (already included in the repo)
   NEXT_PUBLIC_API_URL=http://localhost:8000
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Open the application:**
   Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

### Backend Setup

Refer to the FastAPI backend repository or ask your backend teammate to start the server:
```bash
# From the backend project directory
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Once the backend is running on port `8000`, the frontend will automatically route all API calls to it and display real AI-generated content.

---

## 🔌 Backend API Integration

The frontend communicates with a local [FastAPI](https://fastapi.tiangolo.com/) backend via REST. All API contracts are documented in [`backend_integration_guide.md`](./backend_integration_guide.md).

| Endpoint | Description |
| :--- | :--- |
| `GET /api/health/` | Backend health check |
| `POST /api/auth/register` | Create a new user account |
| `POST /api/auth/login` | Log in and retrieve a JWT token |
| `GET /api/auth/me` | Fetch the current authenticated user |
| `POST /api/knowledge-bases/` | Upload files and create a new Knowledge Base |
| `GET /api/knowledge-bases/` | List all registered Knowledge Bases |
| `POST /api/generation/` | Run scoped RAG content generation |
| `GET /api/generation/{id}` | Retrieve a past generation result |
| `POST /api/generation/regenerate` | Regenerate a specific output format |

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
