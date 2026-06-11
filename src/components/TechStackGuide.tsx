import { useState } from "react";
import { SkillCategory } from "../types";

const TECH_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    iconName: "terminal",
    skills: [
      { name: "Python", description: "Data ingestion, FastAPI servers, AI evaluation wrappers.", subtools: ["FastAPI", "Scipy", "Pandas", "Asyncio"] },
      { name: "TypeScript", description: "Full-stack apps, Vite, component safety, and backend API integration.", subtools: ["Vite", "React 19", "ESNext", "Node.js"] },
      { name: "SQL", description: "Robust relational schemas, subqueries, rapid cloud persistence setups.", subtools: ["Postgres", "Supabase", "Drizzle", "JSONB Querying"] },
      { name: "Java", description: "Enterprise services, high reliability APIs, parallel workers.", subtools: ["Spring Boot", "REST APIs", "Concurrent Queues"] }
    ],
    simulatedOutput: `// python_fastapi_agent.py
from fastapi import FastAPI, Depends
from langchain_core import AgentAction

app = FastAPI(title="Tony's AI agent Router")

@app.post("/v1/agent/orchestrate")
async def handle_agent_routing(payload: dict):
    # Analyzing customer webhook payloads securely
    intent = classify_payload(payload.get("text"))
    if intent == "automation_request":
        return {"status": "routing_to_n8n", "priority": "high"}
    return {"status": "agent_answering", "confidence": 0.98}
`
  },
  {
    id: "automation",
    title: "Automation Workflows",
    iconName: "hub",
    skills: [
      { name: "n8n Orchester", description: "Advanced self-hosted multi-branch flows, custom JS processing nodes.", subtools: ["n8n-nodes-base", "Custom Webhooks", "Error Triggers"] },
      { name: "APIs & Webhooks", description: "Stateless JSON payloads processing, asynchronous middleware, polling retry engines.", subtools: ["OAuth Integrations", "Bearer Auth", "Header Injection"] },
      { name: "Zapier & Make", description: "Legacy platforms migration, hybrid multi-platform solutions.", subtools: ["Make Routers", "Zapier Webhook CLI"] },
      { name: "Browser Automation", description: "Headless script crawlers, automated QA workflows.", subtools: ["Puppeteer", "Playwright", "Scheduled Cron"] }
    ],
    simulatedOutput: `┌───────────────┐        ┌──────────────┐
│ Webhook Input │  ───>  │ Agent Router │
└───────────────┘        └──────┬───────┘
                                │
                  ┌─────────────┴─────────────┐
                  ▼                           ▼
        ┌───────────────────┐       ┌───────────────────┐
        │ AI Generate Draft │       │ Sync Workspace DB │
        └───────────────────┘       └───────────────────┘
                  │                           │
                  └─────────────┬─────────────┘
                                ▼
                        ┌────────────────┐
                        │ Publish Output │
                        └────────────────┘`
  },
  {
    id: "ai_systems",
    title: "AI & Prompt Systems",
    iconName: "deployed_code",
    skills: [
      { name: "Prompt Architecture", description: "Structured instruction blocks, XML-tag framing, context injection templates.", subtools: ["System Instructions", "Few-shot Prompts", "Structured JSON Schema"] },
      { name: "RLHF & QA", description: "Output confidence validation, red-teaming outputs, training benchmarks.", subtools: ["Model Alignment", "Response Grading", "Safety Guardrails"] },
      { name: "AI Performance QA", description: "Benchmarked scoring pipelines on custom business datasets.", subtools: ["Context Recall Evaluators", "Latency Checks"] },
      { name: "Vector Databases", description: "Dense text embeddings retention for lightning-fast retrieval.", subtools: ["pgvector", "Pinecone", "Chroma DB"] }
    ],
    simulatedOutput: `[AI OPERATIONAL LOGS - AUTO-EVALUATION]
--------------------------------------------------
[2026-06-11 12:35:05] TRACE - Input payload captured.
[2026-06-11 12:35:06] MODEL - Calling gemini-3.5-flash with structured constraints.
[2026-06-11 12:35:07] EVAL  - Context similarity score: 0.942 -> [PASS]
[2026-06-11 12:35:07] EVAL  - Output format valid JSON: Yes -> [PASS]
[2026-06-11 12:35:08] SYSTEM- Dispatching payload to active n8n instance. Done.`
  },
  {
    id: "fullstack",
    title: "Frontend/Backend",
    iconName: "layers",
    skills: [
      { name: "React / Vite", description: "Ultra fluid web layout structures, local persistence caching, atomic interfaces.", subtools: ["React 19", "Vite 6", "Tailwind CSS", "Motion"] },
      { name: "Node.js / Express", description: "Proxy pipelines, secure third-party keys wrappers, stream handlers.", subtools: ["TypeScript Server", "esbuild compilation", "tsx loaders"] },
      { name: "Tailwind CSS", description: "Mobile responsiveness, pristine display styles, dark mode native setups.", subtools: ["Fluid margins", "Bento alignments", "Transitions"] },
      { name: "Cloud Architecture", description: "Scalable hosting, continuous CI/CD setups, secure variables routing.", subtools: ["Cloud Run", "Docker containers", "GitHub Actions"] }
    ],
    simulatedOutput: `// server.ts - Secure Key Wrapping Proxy
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/action', async (req, res) => {
  // Safe from browser snooping!
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash',
    contents: req.body.prompt,
  });
  res.json({ text: response.text });
});`
  }
];

export default function TechStackGuide() {
  const [selectedCat, setSelectedCat] = useState<string>("languages");

  const currentCategory = TECH_CATEGORIES.find((cat) => cat.id === selectedCat) || TECH_CATEGORIES[0];

  return (
    <div id="skills-section-panel" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      {/* Sidebar selection & lists */}
      <div className="lg:col-span-8 flex flex-col justify-between">
        <div>
          {/* Header pill navigator */}
          <div className="flex flex-wrap gap-2 mb-8 bg-black/40 p-1.5 rounded-xl border border-white/5 max-w-fit">
            {TECH_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCat(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                  selectedCat === cat.id
                    ? "bg-primary text-on-primary shadow-lg scale-[1.02]"
                    : "text-on-surface-variant hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="material-symbols-outlined text-[18px]">{cat.iconName}</span>
                {cat.title}
              </button>
            ))}
          </div>

          {/* Subskills cards bento panel */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentCategory.skills.map((skill, index) => (
              <div
                key={skill.name}
                className="relative glass-card hover:bg-neutral-900/40 p-5 rounded-xl border border-white/5 group hover:border-primary/20 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="font-headline font-bold text-lg text-[#e5e2e1] group-hover:text-primary transition-colors">
                      {skill.name}
                    </h4>
                    <span className="font-mono text-[10px] text-primary/40">0{index + 1}</span>
                  </div>
                  <p className="text-sm text-on-surface-variant/85 leading-relaxed mb-4">
                    {skill.description}
                  </p>
                </div>

                {/* Sub-tools chips */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
                  {skill.subtools.map((sub) => (
                    <span
                      key={sub}
                      className="px-2 py-0.5 bg-white/5 hover:bg-primary/15 hover:text-primary rounded text-[11px] font-mono text-on-surface-variant/70 transition-colors"
                    >
                      {sub}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dynamic status quote */}
        <div className="mt-8 flex items-center gap-3 p-4 bg-primary/5 rounded-xl border border-primary/10 max-w-xl">
          <span className="material-symbols-outlined text-primary text-lg animate-pulse">
            check_circle
          </span>
          <p className="text-xs text-on-surface-variant/90 leading-relaxed font-mono">
            Every pipeline listed above is kept updated, clean, and optimized for maximum speed and security.
          </p>
        </div>
      </div>

      {/* Code Editor and Terminal preview simulation */}
      <div className="lg:col-span-4 flex flex-col">
        <div className="w-full h-full glass-card rounded-xl border border-white/5 flex flex-col overflow-hidden min-h-[350px]">
          {/* Editor Header tabs */}
          <div className="bg-neutral-950/80 px-4 py-3 border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80"></span>
              <span className="w-2.5 h-2.5 rounded-full bg-green-500/80"></span>
              <span className="text-xs font-mono text-on-surface-variant/60 ml-2">tony-workspace-terminal</span>
            </div>
            <span className="text-[10px] font-mono bg-white/5 px-2 py-0.5 rounded text-primary">
              LIVE SIMULATION
            </span>
          </div>

          {/* Editor body display */}
          <div className="bg-[#0a0a0d] p-5 flex-1 font-mono text-xs text-on-surface-variant/95 leading-relaxed overflow-x-auto whitespace-pre">
            <code className="text-on-surface-variant">{currentCategory.simulatedOutput}</code>
          </div>

          {/* Console footer stats */}
          <div className="bg-neutral-950/65 px-4 py-3 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-on-surface-variant/50">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              <span>Workspace connected</span>
            </div>
            <span>Line: 1, Columns: 78</span>
          </div>
        </div>
      </div>
    </div>
  );
}
