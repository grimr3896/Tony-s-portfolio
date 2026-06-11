import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// In-memory array to store dynamic project leads submitted during preview session
const clientLeads = [
  {
    id: "lead-1",
    name: "Elena Rostova",
    email: "elena@glowskin.luxury",
    message: "Need a full custom Shopify automated workflow to handle personalized product routine generation using AI.",
    projectType: "SaaS Ecosystem",
    status: "Active Discussion",
    date: new Date().toLocaleDateString(),
  },
  {
    id: "lead-2",
    name: "Marcus Aurelius",
    email: "marcus@romeai.tech",
    message: "Looking for an expert to design custom AI performance checking and RLHF evaluation pipeline for our customer service agent.",
    projectType: "AI Operational Quality Assessment",
    status: "Proposal Sent",
    date: new Date().toLocaleDateString(),
  }
];

// Instantiating the GoogleGenAI client (lazy or guarded in case key is missing)
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not defined in environment variables.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Route: Project Estimator utilizing Gemini 3.5 Flash
app.post("/api/analyze-project", async (req, res) => {
  try {
    const { name, email, description, budget } = req.body;
    if (!description || description.trim() === "") {
      return res.status(400).json({ error: "Please provide a valid project description." });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response with beautiful pre-configured estimation if API key is not yet available
      return res.json({
        estimatedComplexity: "Moderate",
        estimatedHours: 45,
        recommendedArchitecture: "Client is in high-performance mode. We recommend an n8n core flow linked to a Node.js/TypeScript backend, backed by custom Python AI agents running FastAPI. We can host this securely on Cloud Run.",
        requiredIntegrations: ["n8n.io", "Gemini API", "Supabase PostgreSQL", "Stripe Checkout"],
        workflowSteps: [
          "1. Receive customer query via API / Webhook trigger.",
          "2. Classify intent via fine-tuned classification model.",
          "3. Perform database vector search on business documentation.",
          "4. Generate personalized output utilizing Gemini 3.5 Flash.",
          "5. Dispatch output via target channel (Email / WhatsApp / Slack) and log stats to your core dashboard."
        ],
        aiPotential: "Extremely High. By integrating RLHF evaluation pipelines, we can monitor output correctness on day-to-day metrics to ensure 99%+ customer satisfaction.",
        tonyNote: "This fits perfectly inside my wheelhouse! This proposal has been mocked because GEMINI_API_KEY is currently inactive on this session, but the logic is ready to act online as soon as you plug in your credentials."
      });
    }

    const prompt = `You are the AI assistant to Tony Kiprono Langat, an Automation Architect & SaaS developer. A potential client wants Tony to build a project.
Client details:
Name: ${name || "Anonymous Guest"}
Budget: ${budget || "To be discussed"}
Project description: "${description}"

Provide a professional, realistic, and highly authoritative analysis of their project as a JSON object matching this schema:
- estimatedComplexity: String ("Simple", "Moderate", or "Complex")
- estimatedHours: Number (e.g. 24, 60, 120 depending on scale)
- recommendedArchitecture: String (A precise 2-3 sentence overview detailing an n8n, FastAPI, or Node.js server system configured on high-performance architecture)
- requiredIntegrations: Array of Strings (such as n8n, python, react, stripe, google sheets, postgres, etc.)
- workflowSteps: Array of Strings (The step-by-step pipeline of nodes or functions to build the exact automation)
- aiPotential: String (How they can leverage Gemini, evaluations, or prompts to augment of automate this further)
- tonyNote: String (A friendly, confident 1-2 sentence closing message from Tony, promising pristine engineering and prompt results)

Make sure the JSON strictly complies with standard JSON formatting, returning no external markdown outside of the JSON block itself.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            estimatedComplexity: { type: Type.STRING },
            estimatedHours: { type: Type.INTEGER },
            recommendedArchitecture: { type: Type.STRING },
            requiredIntegrations: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            workflowSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            aiPotential: { type: Type.STRING },
            tonyNote: { type: Type.STRING }
          },
          required: [
            "estimatedComplexity",
            "estimatedHours",
            "recommendedArchitecture",
            "requiredIntegrations",
            "workflowSteps",
            "aiPotential",
            "tonyNote"
          ]
        }
      }
    });

    if (response && response.text) {
      const parsedData = JSON.parse(response.text.trim());
      return res.json(parsedData);
    } else {
      throw new Error("No response content from Gemini.");
    }
  } catch (err: any) {
    console.error("Gemini Project Estimation Error:", err);
    return res.status(500).json({
      error: "Could not generate analysis. Using static architectural blueprint fallback.",
      details: err.message,
      estimatedComplexity: "Moderate",
      estimatedHours: 40,
      recommendedArchitecture: "n8n Core Workflows mapped with FastAPI Python microservices and standard React frontend dashboards.",
      requiredIntegrations: ["n8n.io", "FastAPI Python", "Gemini 3.5 Flash", "PostgreSQL"],
      workflowSteps: [
        "1. Capture incoming payload via HTTP webhook trigger.",
        "2. Parse inputs using dedicated Python NLP modules.",
        "3. Route to Gemini API to synthesize responsive assets.",
        "4. Output to client platform using unified API endpoints."
      ],
      aiPotential: "High potential for customer conversion using fine-tuned prompt parameters.",
      tonyNote: "Pristine code starting within 24 hours. Connect your GEMINI_API_KEY for online generation!"
    });
  }
});

// API Route: Contact Form submit (stores lead dynamically)
app.post("/api/contact", (req, res) => {
  const { name, email, message, projectType } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ error: "Please fill in all required fields." });
  }

  const newLead = {
    id: `lead-${Date.now()}`,
    name,
    email,
    message,
    projectType: projectType || "Custom Automation",
    status: "New Inquiry",
    date: new Date().toLocaleDateString(),
  };

  clientLeads.unshift(newLead);
  return res.json({ success: true, lead: newLead, leadsList: clientLeads });
});

// API Route: Retrieve current list of leads for the interactive workspace dashboard
app.get("/api/leads", (req, res) => {
  return res.json({ leads: clientLeads });
});

// Start server
async function bootstrap() {
  // Vite integration
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running securely on port ${PORT}`);
  });
}

bootstrap();
