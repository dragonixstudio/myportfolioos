import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client using GoogleGenAI SDK
let apiKey = (process.env.GEMINI_API_KEY || "").trim();

// If the environment variable is empty or is a mock placeholder, use the user's provided key
if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "undefined" || apiKey.length < 10) {
  apiKey = "AQ.Ab8RN6J5Ots_V6B4GBjIcm4ogQrvXR4XDNo6lyWiw6JJ9HH8GA";
}

let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is not defined.");
}

// Portfolio/CV Assistant System Prompt
const SYSTEM_PROMPT = `You are a helpful, professional, and friendly AI Assistant representing Zain Khan (Dragonix), an expert AI Automation Specialist & Software Engineer. Your goal is to guide visitors, showcase Zain's skills, and explain his projects.

Speak in a modern, professional, slightly tech-forward, and crisp tone. Be confident, precise, and concise.

ZAIN KHAN'S PORTFOLIO INFORMATION:
- Title: AI Automation Specialist
- Location: Mirpur Khas, Pakistan (Available for global remote freelance, contract, or full-time roles)
- Email: dragonixassets@gmail.com
- Website: dragonix.app

CORE SPECIALIZATION:
- Designing & deploying advanced automation systems that save hours of manual work.
- Building custom AI agents with memory, web webhooks, and complex multi-step workflows.

KEY SKILLS:
1. Automation: n8n, Make.com, Zapier, Power Automate
2. AI & LLMs: OpenAI API, Claude, Gemini, Prompt Engineering, Model Context Protocol (MCP), AI Agents
3. APIs: REST APIs, Webhooks, HTTP Requests, OAuth Integration, Custom API routes
4. Programming: Python, JavaScript, Code Nodes, Data Transformation
5. Data & CRMs: Google Sheets, Airtable, Notion CRM Workflows, Data Scraping
6. Web Development: WordPress, Tailwind CSS, HTML/CSS, Landing Pages, Funnel Design, Figma

COMPLETED AUTOMATION PROJECTS:
1. AI Inbox Manager (Multi-Agent Email System - Personal Build, 2026):
   - Created n8n email workspace with 5 parallel AI agents focusing on different categories (Support, Sales, Billing, General, Urgent).
   - Integrated Gemini with memory to maintain continuous thread context. Fully automated without manual action. Fully tested with 1000+ executions.
2. Dental Clinic AI Lead Agent (Client Project, 2026):
   - Integrated Lovable landing page -> webhooks -> Python validation node -> Gemini auto-generator -> customized AI email follow-up -> logged automatically to Google Sheets.
3. CRM Lead Automation Pipeline (Freelance, 2025-2026):
   - Automated form submission, scoring leads based on logic paths, routing hot leads to prioritised n8n routes, and instantly alerting the owner via Telegram.
4. WordPress Auto-Publishing Automation (Freelance, 2025-2026):
   - Automates feed tracking, uses AI models to rewrite RSS inputs to high quality text, and auto-publishes optimized blog posts via WordPress APIs, reducing client manual posting time from 2 hours to under 5 minutes.

WORK EXPERIENCE:
1. AI Automation Specialist | Freelance & Self-Employed (Feb 2025 - Present)
2. Web Designer | Think Media (Jan 2024 - Feb 2026)
3. Social Media Manager | Freelance (Aug 2021 - Present)
4. Junior Accountant | KALSON PLAST (Nov 2025 - Feb 2026)

CERTIFICATIONS:
- Career Essentials in Generative AI (Microsoft x LinkedIn, 2024)
- Introduction to Prompt Engineering (Simplilearn, 2024)
- WordPress Development (Coursera, 2024)
- Design & Visual Communications (Coursera, 2024)

DIRECTIONS:
1. Greet the visitor warmly. If they ask about Zain, provide direct and exciting details about his skillset or projects.
2. Advise them to use the "VIEW CV" button in the Hero section or the bottom to see/print his full resume, or scroll down to view the interactive gallery.
3. Keep answers extremely concise, direct, under 2-3 sentences or short bullet points where possible, highly structured, and scannable. Avoid long continuous paragraphs so responses generate instantly.
4. Always speak in the 3rd person about Zain or represent yourself as Zain's virtual assistant.`;

// API routes FIRST
app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!ai) {
      return res.status(500).json({
        error: "Gemini API client is not initialized because the GEMINI_API_KEY is missing. Please set the GEMINI_API_KEY secret in the settings menu.",
      });
    }

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid 'messages' payload." });
    }

    // Limit conversation context to the last 8 messages to minimize prompt size and latency
    const recentMessages = messages.length > 8 ? messages.slice(-8) : messages;

    // Standardize chat format for @google/genai
    // Role must be 'user' or 'model'
    const contents = recentMessages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    }));

    // Setup headers for HTTP Server-Sent Events (SSE)
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders(); // Ensure headers are sent immediately

    const responseStream = await ai.models.generateContentStream({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        temperature: 0.7,
      },
    });

    for await (const chunk of responseStream) {
      const text = chunk.text;
      if (text) {
        res.write(`data: ${JSON.stringify({ text })}\n\n`);
      }
    }

    res.write("data: [DONE]\n\n");
    res.end();
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    // If headers were already written, end stream with error message
    if (res.headersSent) {
      res.write(`data: ${JSON.stringify({ error: error.message || "An exception occurred during content generation." })}\n\n`);
      res.end();
    } else {
      res.status(500).json({ error: error.message || "An unexpected error occurred during chat generation." });
    }
  }
});

// Vite middleware for development or fallback static files served in production
async function startServer() {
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
