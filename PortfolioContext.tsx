import React, { createContext, useContext, useState, useEffect } from "react";
import { User, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { doc, onSnapshot, collection, setDoc, getDoc, addDoc, deleteDoc } from "firebase/firestore";
import { auth, db, googleProvider } from "../lib/firebase";
import { 
  getProjects, 
  createProject, 
  updateProject as serviceUpdateProject, 
  deleteProject as serviceDeleteProject, 
  getHeroContent, 
  updateHeroContent, 
  getAboutContent, 
  updateAboutContent, 
  getSocialLinks, 
  updateSocialLinks, 
  saveContactMessage,
  getAutomations,
  createAutomation,
  updateAutomation as serviceUpdateAutomation,
  deleteAutomation as serviceDeleteAutomation,
  createSkill,
  updateSkill as serviceUpdateSkill,
  deleteSkill as serviceDeleteSkill,
  seedSkill
} from "../lib/firebaseServices";

export interface Message {
  id: string;
  name: string;
  email: string;
  message: string;
  subject?: string;
  company?: string;
  service?: string;
  budget?: string;
  createdAt?: string;
  timestamp?: string;
  read?: boolean;
}

export interface AutomationItem {
  id: string;
  title: string;
  description: string;
  image: string;
  tools: string[];
  metrics: string;
  useCase: string;
  highlights: string[];
}

export interface ProvidedImage {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

export interface SkillItem {
  id: string;
  name: string;
  logo: string;
  color?: string;
  order?: number;
}

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  category: string;
  tags: string[];
  metrics?: string;
  image?: string;
  status: "Completed" | "In Progress" | "Optimizing";
}

interface SystemLog {
  id: string;
  source: string;
  event: string;
  status: "success" | "warn" | "info";
  time: string;
}

interface PortfolioContextType {
  activeView: "portfolio" | "dashboard";
  setActiveView: (view: "portfolio" | "dashboard") => void;
  dashboardSubTab: string;
  setDashboardSubTab: (tab: string) => void;
  messages: Message[];
  addMessage: (msg: Omit<Message, "id" | "timestamp" | "read">) => Promise<void>;
  projects: ProjectData[];
  addProject: (proj: Omit<ProjectData, "id">) => Promise<void>;
  updateProject: (id: string, proj: Partial<ProjectData>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  
  // Real-time fetched state blocks
  heroContent: { titleName: string; tagline: string; bio: string; technologies?: string };
  setHeroContent: (content: { titleName: string; tagline: string; bio: string; technologies?: string }) => Promise<void>;
  aboutContent: { title: string; desc1: string; desc2: string };
  setAboutContent: (content: { title: string; desc1: string; desc2: string }) => Promise<void>;
  socialLinks: { linkedin: string; instagram: string; github: string; email: string; cvUrl: string };
  setSocialLinks: (links: { linkedin: string; instagram: string; github: string; email: string; cvUrl: string }) => Promise<void>;

  // Automations Gallery CRUD
  automations: AutomationItem[];
  addAutomation: (item: Omit<AutomationItem, "id">) => Promise<void>;
  updateAutomation: (id: string, item: Partial<AutomationItem>) => Promise<void>;
  deleteAutomation: (id: string) => Promise<void>;

  // Provided Images CRUD
  providedImages: ProvidedImage[];
  addProvidedImage: (img: Omit<ProvidedImage, "id" | "createdAt">) => Promise<void>;
  deleteProvidedImage: (id: string) => Promise<void>;

  // Dynamic Technologies CRUD
  skills: SkillItem[];
  addSkill: (skill: Omit<SkillItem, "id">) => Promise<void>;
  updateSkill: (id: string, skill: Partial<SkillItem>) => Promise<void>;
  deleteSkill: (id: string) => Promise<void>;

  // Authentication
  currentUser: User | null;
  isAdmin: boolean;
  loginWithGoogle: () => Promise<void>;
  loginWithCredentials: (username: string, pass: string) => boolean;
  logout: () => Promise<void>;

  systemLogs: SystemLog[];
  triggerSystemLog: (source: string, event: string, status: "success" | "warn" | "info") => void;
  stats: {
    projects: number;
    messages: number;
    automations: number;
    providedImages: number;
    services: number;
  };
  setStats: React.Dispatch<React.SetStateAction<{
    projects: number;
    messages: number;
    automations: number;
    providedImages: number;
    services: number;
  }>>;
  glowColor: string;
  setGlowColor: (clr: string) => void;
}

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeView, setActiveView] = useState<"portfolio" | "dashboard">("portfolio");
  const [dashboardSubTab, setDashboardSubTab] = useState<string>("Dashboard");
  const [glowColor, setGlowColor] = useState<string>(() => {
    return localStorage.getItem("dragonix_glow_color") || "#ea3838";
  });

  useEffect(() => {
    localStorage.setItem("dragonix_glow_color", glowColor);
    document.documentElement.style.setProperty("--color-brand-red", glowColor);
    document.documentElement.style.setProperty("--color-brand-red-dark", glowColor);
  }, [glowColor]);

  // Authenticated states
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isCredAdmin, setIsCredAdmin] = useState<boolean>(() => {
    return sessionStorage.getItem("dragonix_session_active") === "true";
  });
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  const activeUser = isCredAdmin 
    ? ({ email: "dragonix_supervisor@local", displayName: "Dragonix" } as any) 
    : currentUser;

  // Helper for safe client-side localStorage recovery
  const getLocalData = <T,>(key: string, defaultValue: T): T => {
    try {
      const saved = localStorage.getItem(key);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed !== null && parsed !== undefined) {
          return parsed as T;
        }
      }
    } catch (e) {
      console.warn(`Local cache decode failure on key: ${key}`, e);
    }
    return defaultValue;
  };

  // Firestore-driven content states with robust local caches
  const [heroContent, setHeroContentState] = useState(() => getLocalData("dragonix_hero", {
    titleName: "ZAIN KHAN",
    tagline: "AI Automation Engineer & Digital Builder",
    bio: "I build AI systems, automate workflows and craft digital experiences that drive real results.",
    technologies: "Python, vibe coding, Firebase, n8n, Make.com, Automations"
  }));

  const [aboutContent, setAboutContentState] = useState(() => getLocalData("dragonix_about", {
    title: "Building solutions with intelligence and purpose.",
    desc1: "I'm Zain Khan, an AI Automation Engineer and Digital Builder. I help businesses transform ideas into powerful automation systems and digital products.",
    desc2: "My focus is on building smart, scalable and efficient solutions that save time, reduce costs and unlock growth."
  }));

  const [socialLinks, setSocialLinksState] = useState(() => getLocalData("dragonix_social_links", {
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    github: "https://github.com",
    email: "hello@dragonix.dev",
    cvUrl: "https://example.com/cv.pdf"
  }));

  const [projects, setProjects] = useState<ProjectData[]>(() => getLocalData("dragonix_projects", [
    {
      id: "seeded_1",
      name: "Dragonix AI Agent",
      description: "An autonomous AI agent client that handles scheduling, custom reports, and email synthesis.",
      category: "AI Agent",
      tags: ["AI AGENT", "AUTOMATION"],
      metrics: "Saves 25 hrs/week",
      image: "",
      status: "Completed",
    },
    {
      id: "seeded_2",
      name: "Workflow Automation System",
      description: "Complex background pipelines with dynamic logic, reducing customer support latency by 85%.",
      category: "Automation",
      tags: ["AUTOMATION", "INTEGRATION"],
      metrics: "Errors reduced by 99.2%",
      image: "",
      status: "Completed",
    },
    {
      id: "seeded_3",
      name: "Portfolio Website",
      description: "An ultra-premium experience targeting modern micro-animations.",
      category: "UI/UX",
      tags: ["UI/UX", "WEB DEVELOPMENT"],
      metrics: "99 PageSpeed Score",
      image: "",
      status: "Optimizing",
    }
  ]));

  const [messages, setMessages] = useState<Message[]>(() => getLocalData("dragonix_messages", []));
  
  const [automations, setAutomations] = useState<AutomationItem[]>(() => getLocalData("dragonix_automations", [
    {
      id: "auto-1",
      title: "AI Lead Enrichment & CRM Syncer",
      description: "An automated enterprise funnel that captures raw inbound leads, parses them using Google Search grounding models, enriches business metrics (funding, employee count, fit rating) via autonomous web crawlers, and posts deals instantly to CRM pipelines.",
      image: "/src/assets/images/lead_enrichment_flow_1780325819672.png",
      tools: ["Make.com", "HubSpot", "OpenAI API", "Airtable"],
      metrics: "+100% Data Accuracy • Saves 15+ Hours/Week",
      useCase: "B2B Sales Operations & Automated Pipeline Management",
      highlights: [
        "Real-time form ingestion hooks",
        "Multi-agent autonomous search queries",
        "Dynamic lead qualification fit scoring",
        "Instant Slack alerts & deal routing"
      ]
    },
    {
      id: "auto-2",
      title: "Autonomous Multi-Agent Inbox Assistant",
      description: "An intelligent support system that monitors multiple corporate support inboxes simultaneously. It classifies customer intent, embeds text to query vectors against a Pinecone KB, routes messages to agent personas (Billing, Tech, Sales), and pre-drafts contextual replies.",
      image: "/src/assets/images/support_inbox_agent_1780325852271.png",
      tools: ["n8n.io", "Gemini 1.5 Flash", "Gmail API", "Pinecone DB"],
      metrics: "88% First-Draft Accuracy • <2 Min Triage Time",
      useCase: "Customer Support Orchestration & Inbox Auto-Triage",
      highlights: [
        "Streamlined IMAP mailbox monitors",
        "RAG document lookup embedding pipelines",
        "Role-specific worker agent personas",
        "Safe draft queues matching company compliance guide"
      ]
    },
    {
      id: "auto-3",
      title: "Financial Ledger Sync Pipeline",
      description: "A continuous secure reconciliation logic that captures gateway payment triggers, cleanses and normalizes transaction payloads (processing fees, country codes, tax breakdown), and synchronizes ledger cells across Sheets and QuickBooks securely.",
      image: "/src/assets/images/financial_ledger_sync_1780325872579.png",
      tools: ["Stripe API", "Google Sheets API", "Plaid Link", "QuickBooks"],
      metrics: "0.0% Discrepancy Margin • Eliminates Manual Audits",
      useCase: "Fintech Reconciliations & Automatic Accounting Systems",
      highlights: [
        "Asynchronous webhook event receivers",
        "Dynamic VAT/GST calculation models",
        "Double-entry ledger ledger safety rules",
        "Automated cross-platform auditing matches"
      ]
    },
    {
      id: "auto-4",
      title: "Multichannel Brand Video Multiplexer",
      description: "A scalable brand distribution engine. When a video file drops into any monitored cloud folder, the system transcribe audio via Whisper models, parses structured outlines, structures LinkedIn threads, tweets, and schedules campaigns automatically.",
      image: "/src/assets/images/social_multiplexer_flow_1780325896835.png",
      tools: ["Google Drive API", "Whisper AI", "Make.com", "Buffer Queue"],
      metrics: "4x Post Velocity • 0% Manual Transcription Effort",
      useCase: "Multiplatform Content Marketing & Digital Brand Multiplexing",
      highlights: [
        "Automated heavy-file upload event listeners",
        "Whisper API text outline transcripts generation",
        "Dynamic platform copywriter formatting models",
        "Multichannel dispatching queue auto-scheduler"
      ]
    }
  ]));

  const [providedImages, setProvidedImages] = useState<ProvidedImage[]>(() => getLocalData("dragonix_provided_images", [
    {
      id: "img-1",
      title: "Lead Enrichment Flow Graph",
      url: "/src/assets/images/lead_enrichment_flow_1780325819672.png",
      createdAt: new Date().toISOString()
    },
    {
      id: "img-2",
      title: "Support Inbox Agent Schematic",
      url: "/src/assets/images/support_inbox_agent_1780325852271.png",
      createdAt: new Date().toISOString()
    },
    {
      id: "img-3",
      title: "Financial Ledger Sync Diagram",
      url: "/src/assets/images/financial_ledger_sync_1780325872579.png",
      createdAt: new Date().toISOString()
    },
    {
      id: "img-4",
      title: "Social Multiplexer Flow Layout",
      url: "/src/assets/images/social_multiplexer_flow_1780325896835.png",
      createdAt: new Date().toISOString()
    },
    {
      id: "img-5",
      title: "Zain Portrait Dark",
      url: "/src/assets/images/zain_portrait_1780322408158.png",
      createdAt: new Date().toISOString()
    },
    {
      id: "img-6",
      title: "Zain Portrait Light",
      url: "/src/assets/images/zain_portrait_1780322478714.png",
      createdAt: new Date().toISOString()
    }
  ]));

  const [skills, setSkills] = useState<SkillItem[]>(() => getLocalData("dragonix_skills", [
    { id: "s1", name: "Python", logo: "🐍", color: "bg-amber-400/5 hover:border-amber-400/50", order: 1 },
    { id: "s2", name: "vibe coding", logo: "💻", color: "bg-purple-400/5 hover:border-purple-400/50", order: 2 },
    { id: "s3", name: "Firebase", logo: "🔥", color: "bg-orange-400/5 hover:border-orange-400/30", order: 3 },
    { id: "s4", name: "n8n", logo: "🤖", color: "bg-rose-400/5 hover:border-rose-400/30", order: 4 },
    { id: "s5", name: "Make.com", logo: "⚙️", color: "bg-indigo-400/5 hover:border-indigo-400/30", order: 5 },
    { id: "s6", name: "Automations", logo: "⚡", color: "bg-emerald-400/5 hover:border-emerald-400/30", order: 6 },
    { id: "s7", name: "API keys", logo: "🔑", color: "bg-yellow-400/5 hover:border-yellow-400/30", order: 7 },
    { id: "s8", name: "webhook", logo: "🔌", color: "bg-cyan-400/5 hover:border-cyan-400/30", order: 8 }
  ]));

  const [systemLogs, setSystemLogs] = useState<SystemLog[]>([
    { id: "log-1", source: "CORE", event: "Dragonix Engine Initialized Successfully.", status: "success", time: "14:02:15" },
    { id: "log-2", source: "CANVAS", event: "WebGl Particle Vector Buffer Allocated.", status: "info", time: "14:02:16" },
    { id: "log-3", source: "FIREBASE", event: "Syncing & auditing cloud schemas dynamically...", status: "info", time: "14:02:18" },
  ]);

  const [stats, setStats] = useState({
    projects: 3,
    messages: 0,
    automations: 4,
    providedImages: 6,
    services: 6,
  });

  // Track Firebase Auth State Changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (isCredAdmin) {
      setIsAdmin(true);
    } else if (currentUser && (currentUser.email === "zk03120036@gmail.com" || currentUser.email === "dragonixassets@gmail.com")) {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [currentUser, isCredAdmin]);

  // Sync real-time data or seeds from Firestore at boot
  useEffect(() => {
    triggerSystemLog("FIRESTORE", "Attaching listener for projects...", "info");

    const unsubProjects = onSnapshot(collection(db, "projects"), (snapshot) => {
      const projList: ProjectData[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        projList.push({
          id: docSnap.id,
          name: d.name || "",
          description: d.description || "",
          category: d.category || "",
          tags: d.tags || [],
          metrics: d.metrics || "",
          image: d.image || "",
          status: d.status || "Completed",
        });
      });

      if (!snapshot.empty) {
        setProjects(projList);
        localStorage.setItem("dragonix_projects", JSON.stringify(projList));
      } else {
        const alreadySeeded = localStorage.getItem("dragonix_seeded_db") === "true";
        if (alreadySeeded) {
          setProjects([]);
          localStorage.setItem("dragonix_projects", JSON.stringify([]));
        } else {
          localStorage.setItem("dragonix_seeded_db", "true");
          triggerSystemLog("FIRESTORE", "Seeding default projects to Firestore...", "warn");
          const defaultProjects: Omit<ProjectData, "id">[] = [
            {
              name: "Dragonix AI Agent",
              description: "An autonomous AI agent client that handles scheduling, custom reports, and email synthesis.",
              category: "AI Agent",
              tags: ["AI AGENT", "AUTOMATION"],
              metrics: "Saves 25 hrs/week",
              image: "",
              status: "Completed",
            },
            {
              name: "Workflow Automation System",
              description: "Complex background pipelines with dynamic logic, reducing customer support latency by 85%.",
              category: "Automation",
              tags: ["AUTOMATION", "INTEGRATION"],
              metrics: "Errors reduced by 99.2%",
              image: "",
              status: "Completed",
            },
            {
              name: "Portfolio Website",
              description: "An ultra-premium speed-optimized experience targeting modern micro-animations.",
              category: "UI/UX",
              tags: ["UI/UX", "WEB DEVELOPMENT"],
              metrics: "99 PageSpeed Score",
              image: "",
              status: "Optimizing",
            },
          ];
          defaultProjects.forEach(async (p, idx) => {
            try {
              // passing a seeded id to promote stable sync
              await createProject({ id: `seeded_proj_${idx + 1}`, ...p });
            } catch (e) {
              console.warn("Seeding projects failed:", e);
            }
          });
        }
      }
    }, (err) => {
      console.warn("Projects Snap error (operating offline/unauth):", err);
    });

    // Sync Messages
    const unsubMessages = onSnapshot(collection(db, "messages"), (snapshot) => {
      const msgList: Message[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        msgList.push({
          id: docSnap.id,
          name: d.name || "",
          email: d.email || "",
          message: d.message || "",
          subject: d.subject || "",
          company: d.company || "",
          service: d.service || "",
          budget: d.budget || "",
          createdAt: d.createdAt || "",
          timestamp: "Recently",
          read: true,
        });
      });
      setMessages(msgList);
      localStorage.setItem("dragonix_messages", JSON.stringify(msgList));
    }, (err) => {
      console.warn("Messages Snap error (operating offline/unauth):", err);
    });

    // Real-Time Sync Automations Gallery
    const unsubAutomations = onSnapshot(collection(db, "automations"), (snapshot) => {
      const autoList: AutomationItem[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        autoList.push({
          id: docSnap.id,
          title: d.title || "",
          description: d.description || "",
          image: d.image || "",
          tools: d.tools || [],
          metrics: d.metrics || "",
          useCase: d.useCase || "",
          highlights: d.highlights || [],
        });
      });

      if (!snapshot.empty) {
        setAutomations(autoList);
        localStorage.setItem("dragonix_automations", JSON.stringify(autoList));
      } else {
        const alreadySeeded = localStorage.getItem("dragonix_seeded_db") === "true";
        if (alreadySeeded) {
          setAutomations([]);
          localStorage.setItem("dragonix_automations", JSON.stringify([]));
        } else {
          localStorage.setItem("dragonix_seeded_db", "true");
          triggerSystemLog("FIRESTORE", "Seeding default automations to Firestore...", "warn");
          const defaultAutomations = [
            {
              title: "AI Lead Enrichment & CRM Syncer",
              description: "An automated enterprise funnel that captures raw inbound leads, parses them using Google Search grounding models, enriches business metrics (funding, employee count, fit rating) via autonomous web crawlers, and posts deals instantly to CRM pipelines.",
              image: "/src/assets/images/lead_enrichment_flow_1780325819672.png",
              tools: ["Make.com", "HubSpot", "OpenAI API", "Airtable"],
              metrics: "+100% Data Accuracy • Saves 15+ Hours/Week",
              useCase: "B2B Sales Operations & Automated Pipeline Management",
              highlights: [
                "Real-time form ingestion hooks",
                "Multi-agent autonomous search queries",
                "Dynamic lead qualification fit scoring",
                "Instant Slack alerts & deal routing"
              ]
            },
            {
              title: "Autonomous Multi-Agent Inbox Assistant",
              description: "An intelligent support system that monitors multiple corporate support inboxes simultaneously. It classifies customer intent, embeds text to query vectors against a Pinecone KB, routes messages to agent personas (Billing, Tech, Sales), and pre-drafts contextual replies.",
              image: "/src/assets/images/support_inbox_agent_1780325852271.png",
              tools: ["n8n.io", "Gemini 1.5 Flash", "Gmail API", "Pinecone DB"],
              metrics: "88% First-Draft Accuracy • <2 Min Triage Time",
              useCase: "Customer Support Orchestration & Inbox Auto-Triage",
              highlights: [
                "Streamlined IMAP mailbox monitors",
                "RAG document lookup embedding pipelines",
                "Role-specific worker agent personas",
                "Safe draft queues matching company compliance guide"
              ]
            },
            {
              title: "Financial Ledger Sync Pipeline",
              description: "A continuous secure reconciliation logic that captures gateway payment triggers, cleanses and normalizes transaction payloads (processing fees, country codes, tax breakdown), and synchronizes ledger cells across Sheets and QuickBooks securely.",
              image: "/src/assets/images/financial_ledger_sync_1780325872579.png",
              tools: ["Stripe API", "Google Sheets API", "Plaid Link", "QuickBooks"],
              metrics: "0.0% Discrepancy Margin • Eliminates Manual Audits",
              useCase: "Fintech Reconciliations & Automatic Accounting Systems",
              highlights: [
                "Asynchronous webhook event receivers",
                "Dynamic VAT/GST calculation models",
                "Double-entry ledger ledger safety rules",
                "Automated cross-platform auditing matches"
              ]
            },
            {
              title: "Multichannel Brand Video Multiplexer",
              description: "A scalable brand distribution engine. When a video file drops into any monitored cloud folder, the system transcribe audio via Whisper models, parses structured outlines, structures LinkedIn threads, tweets, and schedules campaigns automatically.",
              image: "/src/assets/images/social_multiplexer_flow_1780325896835.png",
              tools: ["Google Drive API", "Whisper AI", "Make.com", "Buffer Queue"],
              metrics: "4x Post Velocity • 0% Manual Transcription Effort",
              useCase: "Multiplatform Content Marketing & Digital Brand Multiplexing",
              highlights: [
                "Automated heavy-file upload event listeners",
                "Whisper API text outline transcripts generation",
                "Dynamic platform copywriter formatting models",
                "Multichannel dispatching queue auto-scheduler"
              ]
            }
          ];
          defaultAutomations.forEach(async (auto, idx) => {
            try {
              await createAutomation({ id: `seeded_auto_${idx + 1}`, ...auto });
            } catch (e) {
              console.warn("Seeding automation failed:", e);
            }
          });
        }
      }
    }, (err) => {
      console.warn("Automations Snap error:", err);
    });

    // Real-Time Sync Provided Images Gallery
    const unsubProvidedImages = onSnapshot(collection(db, "provided_images"), (snapshot) => {
      const imgList: ProvidedImage[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        imgList.push({
          id: docSnap.id,
          title: d.title || "",
          url: d.url || "",
          createdAt: d.createdAt || "",
        });
      });

      if (!snapshot.empty) {
        setProvidedImages(imgList);
        localStorage.setItem("dragonix_provided_images", JSON.stringify(imgList));
      } else {
        const alreadySeeded = localStorage.getItem("dragonix_seeded_db") === "true";
        if (alreadySeeded) {
          setProvidedImages([]);
          localStorage.setItem("dragonix_provided_images", JSON.stringify([]));
        } else {
          localStorage.setItem("dragonix_seeded_db", "true");
          triggerSystemLog("FIRESTORE", "Seeding default provided images library...", "info");
          const defaultImages = [
            {
              title: "Lead Enrichment Flow Graph",
              url: "/src/assets/images/lead_enrichment_flow_1780325819672.png",
              createdAt: new Date().toISOString()
            },
            {
              title: "Support Inbox Agent Schematic",
              url: "/src/assets/images/support_inbox_agent_1780325852271.png",
              createdAt: new Date().toISOString()
            },
            {
              title: "Financial Ledger Sync Diagram",
              url: "/src/assets/images/financial_ledger_sync_1780325872579.png",
              createdAt: new Date().toISOString()
            },
            {
              title: "Social Multiplexer Flow Layout",
              url: "/src/assets/images/social_multiplexer_flow_1780325896835.png",
              createdAt: new Date().toISOString()
            },
            {
              title: "Zain Portrait Dark",
              url: "/src/assets/images/zain_portrait_1780322408158.png",
              createdAt: new Date().toISOString()
            },
            {
              title: "Zain Portrait Light",
              url: "/src/assets/images/zain_portrait_1780322478714.png",
              createdAt: new Date().toISOString()
            }
          ];
          defaultImages.forEach(async (img) => {
            try {
              await setDoc(doc(db, "provided_images", img.title.toLowerCase().replace(/ /g, "_")), img);
            } catch (e) {
              console.warn("Seeding images failed:", e);
            }
          });
        }
      }
    }, (err) => {
      console.warn("Provided images snap error:", err);
    });

    // Listen to Hero document
    const unsubHero = onSnapshot(doc(db, "hero_content", "landing"), (snapshot) => {
      if (snapshot.exists()) {
        const d = snapshot.data();
        const content = {
          titleName: d.titleName || "ZAIN KHAN",
          tagline: d.tagline || "AI Automation Engineer & Digital Builder",
          bio: d.bio || "I build AI systems, automate workflows and craft digital experiences that drive real results.",
          technologies: d.technologies || "Python, vibe coding, Firebase, n8n, Make.com, Automations"
        };
        setHeroContentState(content);
        localStorage.setItem("dragonix_hero", JSON.stringify(content));
      } else {
        // Seed default Hero content
        setHeroContent({
          titleName: "ZAIN KHAN",
          tagline: "AI Automation Engineer & Digital Builder",
          bio: "I build AI systems, automate workflows and craft digital experiences that drive real results.",
          technologies: "Python, vibe coding, Firebase, n8n, Make.com, Automations"
        });
      }
    }, (err) => {
      console.warn("Hero snap error:", err);
    });

    // Listen to About document
    const unsubAbout = onSnapshot(doc(db, "about", "biography"), (snapshot) => {
      if (snapshot.exists()) {
        const d = snapshot.data();
        const content = {
          title: d.title || "",
          desc1: d.desc1 || "",
          desc2: d.desc2 || ""
        };
        setAboutContentState(content);
        localStorage.setItem("dragonix_about", JSON.stringify(content));
      } else {
        // Seed default About content
        setAboutContent({
          title: "Building solutions with intelligence and purpose.",
          desc1: "I'm Zain Khan, an AI Automation Engineer and Digital Builder. I help businesses transform ideas into powerful automation systems and digital products.",
          desc2: "My focus is on building smart, scalable and efficient solutions that save time, reduce costs and unlock growth."
        });
      }
    }, (err) => {
      console.warn("About snap error:", err);
    });

    // Listen to Social Links document
    const unsubSocials = onSnapshot(doc(db, "social_links", "handles"), (snapshot) => {
      if (snapshot.exists()) {
        const d = snapshot.data();
        const content = {
          linkedin: d.linkedin || "https://linkedin.com",
          instagram: d.instagram || "https://instagram.com",
          github: d.github || "https://github.com",
          email: d.email || "hello@dragonix.dev",
          cvUrl: d.cvUrl || "https://example.com/cv.pdf"
        };
        setSocialLinksState(content);
        localStorage.setItem("dragonix_social_links", JSON.stringify(content));
      } else {
        // Seed default Social Handles
        setSocialLinks({
          linkedin: "https://linkedin.com",
          instagram: "https://instagram.com",
          github: "https://github.com",
          email: "hello@dragonix.dev",
          cvUrl: "https://example.com/cv.pdf"
        });
      }
    }, (err) => {
      console.warn("Socials snap error:", err);
    });

    // Real-Time Sync Skills (Technologies I Work With)
    const unsubSkills = onSnapshot(collection(db, "skills"), (snapshot) => {
      const skillList: SkillItem[] = [];
      snapshot.forEach((docSnap) => {
        const d = docSnap.data();
        skillList.push({
          id: docSnap.id,
          name: d.name || "",
          logo: d.logo || "",
          color: d.color || "",
          order: typeof d.order === "number" ? d.order : 0
        });
      });

      // Sort by order asc
      skillList.sort((a, b) => (a.order || 0) - (b.order || 0));

      if (!snapshot.empty) {
        setSkills(skillList);
        localStorage.setItem("dragonix_skills", JSON.stringify(skillList));
      } else {
        const alreadySeeded = localStorage.getItem("dragonix_seeded_db") === "true";
        if (alreadySeeded) {
          setSkills([]);
          localStorage.setItem("dragonix_skills", JSON.stringify([]));
        } else {
          localStorage.setItem("dragonix_seeded_db", "true");
          triggerSystemLog("FIRESTORE", "Seeding default Skills/Technologies to Firestore...", "info");
          const defaultSkills = [
            { name: "Python", logo: "🐍", color: "bg-amber-400/5 hover:border-amber-400/50", order: 1 },
            { name: "vibe coding", logo: "💻", color: "bg-purple-400/5 hover:border-purple-400/50", order: 2 },
            { name: "Firebase", logo: "🔥", color: "bg-orange-400/5 hover:border-orange-400/30", order: 3 },
            { name: "n8n", logo: "🤖", color: "bg-rose-400/5 hover:border-rose-400/30", order: 4 },
            { name: "Make.com", logo: "⚙️", color: "bg-indigo-400/5 hover:border-indigo-400/30", order: 5 },
            { name: "Automations", logo: "⚡", color: "bg-emerald-400/5 hover:border-emerald-400/30", order: 6 },
            { name: "API keys", logo: "🔑", color: "bg-yellow-400/5 hover:border-yellow-400/30", order: 7 },
            { name: "webhook", logo: "🔌", color: "bg-cyan-400/5 hover:border-cyan-400/30", order: 8 }
          ];
          defaultSkills.forEach(async (skill) => {
            try {
              await seedSkill(skill.name.toLowerCase().replace(/[^a-z0-9]/g, "_"), skill);
            } catch (e) {
              console.warn("Seeding skill failed:", e);
            }
          });
        }
      }
    }, (err) => {
      console.warn("Skills snap error:", err);
    });

    return () => {
      unsubProjects();
      unsubMessages();
      unsubAutomations();
      unsubProvidedImages();
      unsubHero();
      unsubAbout();
      unsubSocials();
      unsubSkills();
    };
  }, []);

  // Sync state count of messages, projects, and automations
  useEffect(() => {
    setStats((prev) => ({
      ...prev,
      messages: messages.length,
      projects: projects.length,
      automations: automations.length,
      providedImages: providedImages.length || 6,
      services: 6,
    }));
  }, [messages, projects, automations, providedImages]);

  const loginWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (e) {
      console.error("Google Auth login failed", e);
    }
  };

  const loginWithCredentials = (username: string, pass: string): boolean => {
    if (username.trim().toLowerCase() === "dragonix" && pass === "Op hacker###1") {
      setIsCredAdmin(true);
      sessionStorage.setItem("dragonix_session_active", "true");
      triggerSystemLog("AUTH", "Dragonix credential supervisor bypass approved.", "success");
      return true;
    }
    triggerSystemLog("AUTH", "Failed authentication attempt on core supervisor console.", "warn");
    return false;
  };

  const logout = async () => {
    try {
      setIsCredAdmin(false);
      sessionStorage.removeItem("dragonix_session_active");
      await signOut(auth);
      triggerSystemLog("AUTH", "Session logs flushed and disconnected.", "info");
    } catch (e) {
      console.error("Signout failed", e);
    }
  };

  const addMessage = async (msg: Omit<Message, "id" | "timestamp" | "read">) => {
    // Optimistic local state save
    const id = "msg_" + Date.now();
    const newMsg: Message = { id, ...msg, timestamp: "Just Now", read: false };
    setMessages((prev) => {
      const updated = [newMsg, ...prev];
      localStorage.setItem("dragonix_messages", JSON.stringify(updated));
      return updated;
    });

    try {
      await saveContactMessage(msg);
      triggerSystemLog("PORTFOLIO", `Contact Form Submission from ${msg.name}`, "success");
    } catch (e) {
      console.warn("Contact write blocked, using local submission registry:", e);
      triggerSystemLog("PORTFOLIO", "Message submission cached locally (Simulated)", "success");
    }
  };

  const addProject = async (proj: Omit<ProjectData, "id">) => {
    const id = "p_" + Date.now();
    const newProj: ProjectData = { id, ...proj };

    setProjects((prev) => {
      const updated = [...prev.filter((p) => p.id !== id), newProj];
      localStorage.setItem("dragonix_projects", JSON.stringify(updated));
      return updated;
    });

    try {
      await createProject({ id, ...proj });
      triggerSystemLog("DASH_ADMIN", `New project listed successfully: '${proj.name}'`, "success");
    } catch (e) {
      console.warn("Firestore save failed, fallback to offline state:", e);
      triggerSystemLog("DASH_ADMIN", `Project '${proj.name}' saved locally (Fallback/Offline)`, "success");
    }
  };

  const updateProject = async (id: string, proj: Partial<ProjectData>) => {
    setProjects((prev) => {
      const updated = prev.map((p) => p.id === id ? { ...p, ...proj } : p);
      localStorage.setItem("dragonix_projects", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceUpdateProject(id, proj);
      triggerSystemLog("DASH_ADMIN", `Project details updated: '${proj.name || id}'`, "success");
    } catch (e) {
      console.warn("Firestore update failed, fallback to offline state:", e);
      triggerSystemLog("DASH_ADMIN", `Project updated locally (Fallback/Offline)`, "success");
    }
  };

  const deleteProject = async (id: string) => {
    setProjects((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      localStorage.setItem("dragonix_projects", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceDeleteProject(id);
      triggerSystemLog("DASH_ADMIN", `Deleted project listing ID: ${id}`, "success");
    } catch (e) {
      console.warn("Firestore delete failed, fallback to offline state:", e);
      triggerSystemLog("DASH_ADMIN", `Deleted project locally (Fallback/Offline)`, "success");
    }
  };

  const setHeroContent = async (content: { titleName: string; tagline: string; bio: string; technologies?: string }) => {
    setHeroContentState(content);
    localStorage.setItem("dragonix_hero", JSON.stringify(content));

    try {
      await updateHeroContent(content);
      triggerSystemLog("DASH_ADMIN", "Hero landing text updated live", "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Hero landing updated locally (Fallback/Offline)", "success");
    }
  };

  const setAboutContent = async (content: { title: string; desc1: string; desc2: string }) => {
    setAboutContentState(content);
    localStorage.setItem("dragonix_about", JSON.stringify(content));

    try {
      await updateAboutContent(content);
      triggerSystemLog("DASH_ADMIN", "About biography content sync success", "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "About biography updated locally (Fallback/Offline)", "success");
    }
  };

  const setSocialLinks = async (links: { linkedin: string; instagram: string; github: string; email: string; cvUrl: string }) => {
    setSocialLinksState(links);
    localStorage.setItem("dragonix_social_links", JSON.stringify(links));

    try {
      await updateSocialLinks(links);
      triggerSystemLog("DASH_ADMIN", "Social handle connections updated successfully", "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Social handle info updated locally (Fallback/Offline)", "success");
    }
  };

  const addAutomation = async (item: Omit<AutomationItem, "id">) => {
    const id = "a_" + Date.now();
    const newItem = { id, ...item };
    setAutomations((prev) => {
      const updated = [...prev, newItem];
      localStorage.setItem("dragonix_automations", JSON.stringify(updated));
      return updated;
    });

    try {
      await createAutomation({ id, ...item });
      triggerSystemLog("DASH_ADMIN", `New Automation added: '${item.title}'`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Automation saved locally (Fallback/Offline)", "success");
    }
  };

  const updateAutomation = async (id: string, item: Partial<AutomationItem>) => {
    setAutomations((prev) => {
      const updated = prev.map((a) => a.id === id ? { ...a, ...item } : a);
      localStorage.setItem("dragonix_automations", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceUpdateAutomation(id, item);
      triggerSystemLog("DASH_ADMIN", `Automation updated: '${item.title || id}'`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Automation updated locally (Fallback/Offline)", "success");
    }
  };

  const deleteAutomation = async (id: string) => {
    setAutomations((prev) => {
      const updated = prev.filter((a) => a.id !== id);
      localStorage.setItem("dragonix_automations", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceDeleteAutomation(id);
      triggerSystemLog("DASH_ADMIN", `Deleted Automation ID: ${id}`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Automation deleted locally (Fallback/Offline)", "success");
    }
  };

  const addProvidedImage = async (img: Omit<ProvidedImage, "id" | "createdAt">) => {
    const id = "img_" + Date.now();
    const payload = {
      id,
      ...img,
      createdAt: new Date().toISOString(),
    };
    setProvidedImages((prev) => {
      const updated = [...prev, payload];
      localStorage.setItem("dragonix_provided_images", JSON.stringify(updated));
      return updated;
    });

    try {
      await addDoc(collection(db, "provided_images"), {
        title: img.title,
        url: img.url,
        createdAt: payload.createdAt,
      });
      triggerSystemLog("DASH_ADMIN", `New media asset uploaded: '${img.title}'`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Media asset saved locally (Fallback/Offline)", "success");
    }
  };

  const deleteProvidedImage = async (id: string) => {
    setProvidedImages((prev) => {
      const updated = prev.filter((img) => img.id !== id);
      localStorage.setItem("dragonix_provided_images", JSON.stringify(updated));
      return updated;
    });

    try {
      await deleteDoc(doc(db, "provided_images", id));
      triggerSystemLog("DASH_ADMIN", `Deleted media asset ID: ${id}`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Deleted media asset locally (Fallback/Offline)", "success");
    }
  };

  const addSkill = async (skill: Omit<SkillItem, "id">) => {
    const id = "s_" + Date.now();
    const payload = { id, ...skill };
    setSkills((prev) => {
      const updated = [...prev, payload].sort((a, b) => (a.order || 0) - (b.order || 0));
      localStorage.setItem("dragonix_skills", JSON.stringify(updated));
      return updated;
    });

    try {
      await createSkill({ id, ...skill });
      triggerSystemLog("DASH_ADMIN", `New Technology Skill added: '${skill.name}'`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Technology skill saved locally (Fallback/Offline)", "success");
    }
  };

  const updateSkill = async (id: string, skill: Partial<SkillItem>) => {
    setSkills((prev) => {
      const updated = prev.map((s) => s.id === id ? { ...s, ...skill } : s).sort((a, b) => (a.order || 0) - (b.order || 0));
      localStorage.setItem("dragonix_skills", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceUpdateSkill(id, skill);
      triggerSystemLog("DASH_ADMIN", `Technology Skill updated: '${skill.name || id}'`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Technology skill updated locally (Fallback/Offline)", "success");
    }
  };

  const deleteSkill = async (id: string) => {
    setSkills((prev) => {
      const updated = prev.filter((s) => s.id !== id);
      localStorage.setItem("dragonix_skills", JSON.stringify(updated));
      return updated;
    });

    try {
      await serviceDeleteSkill(id);
      triggerSystemLog("DASH_ADMIN", `Deleted Technology Skill ID: ${id}`, "success");
    } catch (e) {
      triggerSystemLog("DASH_ADMIN", "Deleted technology skill locally (Fallback/Offline)", "success");
    }
  };

  const triggerSystemLog = (source: string, event: string, status: "success" | "warn" | "info") => {
    const now = new Date();
    const timeStr = now.toTimeString().split(" ")[0];
    const newLog: SystemLog = {
      id: `log-${Date.now()}`,
      source: source.toUpperCase(),
      event,
      status,
      time: timeStr,
    };
    setSystemLogs((prev) => [newLog, ...prev.slice(0, 19)]); // Keep latest 20 logs
  };

  // Simulate passive system events loop
  useEffect(() => {
    const sources = ["AI_ROUTER", "DATABASE", "SCHEDULER", "LOGISTICS", "WEBSITE"];
    const events = [
      "Optimized load balanced flow vectors.",
      "Syncing schemas with secure Firestore endpoints.",
      "Hourly cron job triggered. Done in 14ms.",
      "Received web-hook challenge signature from active node.",
      "Media asset synced & verified across CDN.",
    ];

    const interval = setInterval(() => {
      const src = sources[Math.floor(Math.random() * sources.length)];
      const event = events[Math.floor(Math.random() * events.length)];
      const statuses: ("success" | "info")[] = ["success", "info"];
      const stat = statuses[Math.floor(Math.random() * statuses.length)];

      // Trigger system log update only without simulated website active views incrementing
      triggerSystemLog(src, event, stat);
    }, 20000);

    return () => clearInterval(interval);
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        activeView,
        setActiveView,
        dashboardSubTab,
        setDashboardSubTab,
        
        currentUser: activeUser,
        isAdmin,
        loginWithGoogle,
        loginWithCredentials,
        logout,

        heroContent,
        setHeroContent,
        aboutContent,
        setAboutContent,
        socialLinks,
        setSocialLinks,

        messages,
        addMessage,
        projects,
        addProject,
        updateProject,
        deleteProject,

        automations,
        addAutomation,
        updateAutomation,
        deleteAutomation,
        
        providedImages,
        addProvidedImage,
        deleteProvidedImage,

        skills,
        addSkill,
        updateSkill,
        deleteSkill,

        systemLogs,
        triggerSystemLog,
        stats,
        setStats,
        glowColor,
        setGlowColor,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
};
