import React from "react";
import { ArrowUpRight, Award, Smile, CheckCircle, Flame } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Projects() {
  const { projects, skills, providedImages } = usePortfolio();

  const techIcons = skills && skills.length > 0 ? skills : [
    { id: "1", name: "Python", logo: "🐍", color: "bg-amber-400/5 hover:border-amber-400/50" },
    { id: "2", name: "vibe coding", logo: "💻", color: "bg-purple-400/5 hover:border-purple-400/50" },
    { id: "3", name: "Firebase", logo: "🔥", color: "bg-orange-400/5 hover:border-orange-400/30" },
    { id: "4", name: "n8n", logo: "🤖", color: "bg-rose-400/5 hover:border-rose-400/30" },
    { id: "5", name: "Make.com", logo: "⚙️", color: "bg-indigo-400/5 hover:border-indigo-400/30" },
    { id: "6", name: "Automations", logo: "⚡", color: "bg-emerald-400/5 hover:border-emerald-400/30" },
    { id: "7", name: "API keys", logo: "🔑", color: "bg-yellow-400/5 hover:border-yellow-400/30" },
    { id: "8", name: "webhook", logo: "🔌", color: "bg-cyan-400/5 hover:border-cyan-400/30" }
  ];

  const statItems = [
    { id: "stat-1", value: "20+", label: "Projects Completed", icon: CheckCircle },
    { id: "stat-2", value: "98%", label: "Client Satisfaction", icon: Smile },
    { id: "stat-3", value: "2+", label: "Years of Experience", icon: Award },
    { id: "stat-4", value: "100%", label: "Dedication", icon: Flame },
  ];

  const handleProjectClick = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="projects" className="relative py-20 border-b border-[#15151b] select-none">
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col">
        
        {/* Section Heading & Link */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div className="text-left">
            <span className="text-xs uppercase font-mono tracking-widest text-[#ea3838] mb-3 block">
              FEATURED PROJECTS
            </span>
            <div className="flex items-center gap-4 flex-wrap">
              <h2 className="text-3xl md:text-5xl font-black font-display text-white">
                Things I've Built
              </h2>
            </div>
          </div>
          <button
            onClick={handleProjectClick}
            className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-brand-red hover:text-white transition-colors uppercase cursor-pointer"
          >
            DISCUSS CUSTOM BUILDS <span className="text-base">→</span>
          </button>
        </div>

        {/* Project Mock Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20 w-full">
          {projects.map((proj, idx) => (
            <div
              key={proj.id}
              onClick={handleProjectClick}
              className="group relative flex flex-col justify-between bg-[#0a0a0d] border border-[#1b1b24] hover:border-brand-red/40 rounded-xl p-5 hover:bg-brand-card transition-all duration-300 shadow-xl overflow-hidden cursor-pointer"
            >
              <div>
                {/* Visual Header Grid Panel */}
                <div className="relative w-full aspect-video bg-neutral-900 rounded-lg flex items-center justify-center border border-white/5 mb-6 overflow-hidden">
                  
                  {(() => {
                    const matchedImg = providedImages?.find(
                      (img) => {
                        const titleLower = img.title.toLowerCase();
                        const projLower = proj.name.toLowerCase();
                        return (
                          titleLower.replace(/[^a-z0-9]/g, "") === projLower.replace(/[^a-z0-9]/g, "") ||
                          projLower.includes(titleLower) ||
                          titleLower.includes(projLower) ||
                          (projLower.includes("workflow") && titleLower.includes("workflow")) ||
                          (projLower.includes("automation") && titleLower.includes("automation"))
                        );
                      }
                    );
                    const finalImage = proj.image || matchedImg?.url;
                    if (finalImage) {
                      return (
                        <img 
                          src={finalImage} 
                          alt={proj.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      );
                    }
                    return null;
                  })() || (
                    <>
                      {/* Subtle terminal background layout inside mockup */}
                      <div className="absolute inset-0 scanlines opacity-20 pointer-events-none" />
                      
                      {/* Digital glowing graphic representing dashboard screenshots */}
                      {(proj.id.includes("proj-1") || idx === 0) && (
                        <div className="flex flex-col items-center gap-2 p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-brand-red font-bold animate-pulse text-base font-mono">🤖</div>
                          <span className="text-white font-mono text-[10px] tracking-wider uppercase font-bold">Dragonix AI Host</span>
                          <span className="text-[#ea3838] font-mono text-[8px] tracking-wide uppercase">AUTONOMOUS MODULE ACTIVE</span>
                        </div>
                      )}

                      {(proj.id.includes("proj-2") || idx === 1) && (
                        <div className="flex flex-col items-center gap-2 p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold animate-bounce text-base font-mono">⚡</div>
                          <span className="text-white font-mono text-[10px] tracking-wider uppercase font-bold">Workflow pipeline</span>
                          <span className="text-[#a1a1aa] font-mono text-[8px] tracking-widest">85% HUMAN_REDUCED_OPS</span>
                        </div>
                      )}

                      {(proj.id.includes("proj-3") || idx >= 2) && (
                        <div className="flex flex-col items-center gap-2 p-4 text-center">
                          <div className="w-12 h-12 rounded-full bg-brand-red/10 border border-brand-red/30 flex items-center justify-center text-[#ea3838] font-bold text-base font-mono">💻</div>
                          <span className="text-white font-mono text-[10px] tracking-wider uppercase font-bold">Speed Optimized UI</span>
                          <span className="text-emerald-400 font-mono text-[8px] tracking-widest">99 PAGESPEED SCORE</span>
                        </div>
                      )}
                    </>
                  )}

                  <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 rounded border border-white/5 text-[8px] font-mono font-medium text-brand-gray">
                    {proj.metrics || "ACTIVE PIPELINE"}
                  </div>
                </div>

                {/* Tags row */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {proj.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[8px] font-mono font-black tracking-widest bg-[#15151d] text-brand-gray border border-white/5 px-2 py-0.5 rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Title & Desc */}
                <h3 className="text-lg font-bold font-display text-white group-hover:text-brand-red transition-all duration-300 mb-2.5">
                  {proj.name}
                </h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed mb-6">
                  {proj.description}
                </p>
              </div>

              {/* Interaction Details Link */}
              <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono font-bold tracking-widest text-[#71717a] group-hover:text-white transition-colors duration-300">
                <span>INQUIRE ABOUT THIS BUILD</span>
                <ArrowUpRight size={14} className="text-brand-red group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </div>
            </div>
          ))}
        </div>

        {/* Section: Technologies We Work With & Testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          
          {/* Left panel: Tech Badges */}
          <div className="flex flex-col items-start bg-[#08080a] border border-[#14141c] rounded-xl p-8 text-left">
            <span className="text-[10px] font-mono font-black tracking-widest text-brand-red mb-3">
              TECH STACK
            </span>
            <h3 className="text-xl md:text-2xl font-black font-display text-white mb-4">
              Technologies I Work With
            </h3>
            <p className="text-xs text-brand-gray leading-relaxed mb-6 max-w-md">
              Combining rapid server-side scripting with modern React layers, automated scraper daemons, 
              and cognitive models.
            </p>

             <div className="flex flex-wrap gap-3">
              {techIcons.map((t) => {
                const logoValue = t.logo || "";
                const isImageLogo = logoValue.startsWith("http://") || logoValue.startsWith("https://") || logoValue.startsWith("/") || logoValue.includes(".") || logoValue.length > 5;
                return (
                  <div
                    key={t.id || t.name}
                    className={`flex items-center gap-1.5 px-3 py-2 bg-[#0c0c0f] border border-[#1b1b24] hover:bg-[#111116] rounded-lg text-xs font-mono font-medium text-white transition-all cursor-crosshair select-none ${t.color || "bg-white/[0.02] hover:border-white/10"}`}
                  >
                    {isImageLogo ? (
                      <img 
                        src={logoValue} 
                        alt={t.name} 
                        className="w-4 h-4 object-contain shrink-0" 
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />
                    ) : (
                      <span className="text-sm shrink-0">{logoValue}</span>
                    )}
                    <span>{t.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel: Ahmed Raza Testimonial */}
          <div className="flex flex-col items-start bg-[#0a0a0d] border border-brand-red/10 rounded-xl p-8 text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 py-1 px-3 bg-[#1d0f0f] border-l border-b border-brand-red/10 rounded-bl text-[7px] font-mono font-bold text-brand-red">
              VERIFIED CLIENT VERBAL
            </div>

            <span className="text-brand-red text-4xl font-serif font-black mb-3 shrink-0 selection:bg-transparent">“</span>
            
            <p className="text-xs md:text-sm text-brand-gray font-medium italic leading-relaxed mb-6">
              Zain is an exceptional problem solver. He holds rare dual capabilities, being able to build 
              complex multi-agent automation backends while crafting incredibly fluid, beautiful frontends. 
              Highly dependable under pressure.
            </p>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-red/20 border border-brand-red/30 flex items-center justify-center font-bold text-white text-xs">
                AR
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Ahmed Raza</h4>
                <p className="text-[10px] font-mono text-brand-gray">Founder, Nexora Operations</p>
              </div>
            </div>
          </div>

        </div>

        {/* Dynamic System Stats Section Footer */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 w-full border-t border-[#13131c] pt-12">
          {statItems.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="flex flex-col items-center bg-[#070709] border border-white/2 rounded-xl py-6 px-4 hover:border-brand-red/25 transition-colors">
                <div className="w-8 h-8 rounded-full bg-[#111116] flex items-center justify-center mb-3">
                  <Icon size={14} className="text-brand-red" />
                </div>
                <span className="text-3xl md:text-4xl font-black font-display text-white mb-2 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] font-mono font-bold tracking-widest text-[#71717a] uppercase text-center">
                  {stat.label}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
