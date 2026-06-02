import React, { useState, useEffect } from "react";
import { Sparkles, CheckCircle2, ChevronRight, Play, Cpu, ShieldCheck } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function About() {
  const { aboutContent } = usePortfolio();
  const [terminalLogs, setTerminalLogs] = useState<string[]>([
    "INITIALIZING DRAGONIX AGENT PROTOCOL...",
    "COGNITIVE MAP INDEXED: AUTOMATED OPERATIONS",
    "LISTENING FOR WORKFLOW INBOUND TRIGGERS...",
  ]);

  // Simulate a live terminal automation running
  useEffect(() => {
    const events = [
      "SCRAPING LEDGER INBOUND ENTRIES [SUCCESS]",
      "AI AGENT: CONVERSATION SYNOPSIS READY FOR SLACK",
      "EMAIL BOUNCER: CLEANED INVALID LEADS (+45)",
      "PIPELINE: EXECUTED SHEETS SYNC IN 82MS",
      "INTEGRAL COMPREHENSION MODEL INITIALIZED SUCCESSFULLY",
      "OPTIMIZING WORKFLOW TIMING TRIGGERS... DONE",
      "WEB CONTROLLER: ENERGETIC COMPILATION COMPLETE",
    ];

    const interval = setInterval(() => {
      setTerminalLogs((prev) => {
        const next = [...prev, `[${new Date().toLocaleTimeString()}] ${events[Math.floor(Math.random() * events.length)]}`];
        if (next.length > 8) next.shift(); // Keep latest 8 logs
        return next;
      });
    }, 45000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="about" className="relative py-20 border-b border-[#15151b] overflow-hidden select-none">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left column details */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <span className="text-xs uppercase font-mono tracking-widest text-[#ea3838] mb-3">
            ABOUT ME
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-display text-white leading-tight mb-6">
            {aboutContent.title}
          </h2>
          
          <div className="space-y-4 text-brand-gray text-sm md:text-base leading-relaxed mb-8 max-w-xl">
            <p>
              {aboutContent.desc1}
            </p>
            <p>
              {aboutContent.desc2}
            </p>
          </div>

          {/* Elegant SVG Signature */}
          <div className="mb-8 w-64 select-none">
            <svg
              className="text-[#ea3838] fill-none stroke-current stroke-2 filter drop-shadow-[0_0_8px_rgba(234,56,56,0.3)]"
              viewBox="0 0 350 100"
              xmlns="http://www.w3.org/2000/svg"
            >
              <text x="10" y="60" className="stroke-none fill-[#ea3838] text-4xl font-bold" style={{ fontFamily: "'Dancing Script', cursive" }}>
                Zain Khan
              </text>
            </svg>
          </div>

          {/* Specialties indicators listed vertically underneath signature */}
          <div className="flex flex-col gap-6 w-full max-w-xl pt-4 text-left">
            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shrink-0">
                <Cpu size={18} className="text-brand-red" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">AI Automation</h4>
                <p className="text-xs md:text-sm text-brand-gray/90 leading-relaxed mt-0.5">
                  Building intelligent systems that automate and scale.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-brand-red/10 border border-brand-red/20 flex items-center justify-center shrink-0">
                <Sparkles size={18} className="text-brand-red" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">AI Agents</h4>
                <p className="text-xs md:text-sm text-brand-gray/90 leading-relaxed mt-0.5">
                  Creating smart agents that think, act and deliver.
                </p>
              </div>
            </div>

            <div className="flex gap-4 items-start">
              <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-brand-[#101918]/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                <CheckCircle2 size={18} className="text-emerald-400" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-white uppercase tracking-wider font-display">Web Experiences</h4>
                <p className="text-xs md:text-sm text-brand-gray/90 leading-relaxed mt-0.5">
                  Designing fast, modern and engaging digital experiences.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Zain Portrait exactly like the reference image */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl border border-white/5 hover:border-brand-red/30 transition-all duration-500 group select-none">
            {/* Core Portrait render */}
            <div className="w-full h-full relative overflow-hidden bg-[#0d0d10]">
              <img
                src="https://iili.io/CFMjqnR.jpg"
                alt="Zain Khan Technologist Portrait"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
              />
              {/* Subtle dark glow bottom overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-transparent opacity-80" />
            </div>
            
            {/* Ambient background neon red radial under-glow */}
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-t from-brand-red/25 via-transparent to-white/5 pointer-events-none group-hover:from-brand-red/40 transition-all duration-500" />
          </div>

          {/* Underlay glow */}
          <div className="absolute -inset-4 bg-brand-red/5 rounded-3xl blur-2xl pointer-events-none z-[-1]" />
        </div>

      </div>
    </section>
  );
}
