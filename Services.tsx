import React from "react";
import { Cpu, Bot, Zap, Globe, Link2, FileSpreadsheet, ArrowUpRight } from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      id: "ai-auto",
      title: "AI Automation",
      description: "End-to-end automation systems that streamline operations, handle spreadsheets, and sync client platforms.",
      icon: Cpu,
      color: "from-red-500/20 to-red-600/5",
    },
    {
      id: "ai-agents",
      title: "AI Agents",
      description: "Custom AI agents for interactive support, smart triage, sales automation, and domain-intelligent memory.",
      icon: Bot,
      color: "from-red-500/20 to-red-600/5",
    },
    {
      id: "workflow",
      title: "Workflow Optimization",
      description: "Re-engineering bottlenecks. Connecting multi-platform logic loops to minimize latency and human errors.",
      icon: Zap,
      color: "from-emerald-500/15 to-emerald-600/5",
    },
    {
      id: "web-dev",
      title: "Web Development",
      description: "Modern, high-performance websites and rich SaaS web applications featuring elegant interactive UI layouts.",
      icon: Globe,
      color: "from-blue-500/15 to-blue-600/5",
    },
    {
      id: "integrations",
      title: "Integrations",
      description: "Airtable, Notion, Stripe, Slack, Gmail, and CRM connectors mapped with high-reliability webhook handlers.",
      icon: Link2,
      color: "from-purple-500/15 to-purple-600/5",
    },
    {
      id: "consulting",
      title: "Consulting",
      description: "Technical feasibility testing, pipeline plotting, architecture audits, and rapid systems prototyping.",
      icon: FileSpreadsheet,
      color: "from-amber-500/15 to-amber-600/5",
    },
  ];

  const handleServiceClick = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="relative py-20 border-b border-[#15151b] select-none">
      {/* Background Radial Glow */}
      <div className="absolute left-[30%] top-1/3 w-[250px] h-[250px] rounded-full bg-brand-red/5 blur-[100px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 flex flex-col items-center text-center">
        
        {/* Section Heading info */}
        <span className="text-xs uppercase font-mono tracking-widest text-[#ea3838] mb-3">
          SERVICES
        </span>
        <h2 className="text-3xl md:text-5xl font-black font-display text-white mb-4">
          What I Can Help You With
        </h2>
        <p className="text-brand-gray text-sm md:text-base max-w-xl mb-14">
          We combine cognitive AI layers with robust engineering to design autonomous processes that scale.
        </p>

        {/* Services Cards Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {servicesList.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                onClick={handleServiceClick}
                className="group relative rounded-xl bg-brand-card hover:bg-brand-card-hover border border-[#16161c] hover:border-brand-red/30 p-6 md:p-8 flex flex-col justify-between items-start text-left cursor-pointer transition-all duration-300 shadow-lg hover:shadow-brand-red/5 hover:-translate-y-1 block select-none"
              >
                <div>
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-xl bg-neutral-900 border border-[#202027] group-hover:border-brand-red/40 group-hover:bg-[#1a0f0f] flex items-center justify-center text-brand-gray group-hover:text-brand-red transition-all duration-300 mb-6">
                    <Icon size={22} className="stroke-[1.5]" />
                  </div>

                  {/* Title details */}
                  <h3 className="text-lg font-bold font-display text-white group-hover:text-brand-red transition-colors mb-3">
                    {service.title}
                  </h3>

                  {/* Details text */}
                  <p className="text-xs md:text-sm text-brand-gray leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Footer anchor */}
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold tracking-widest text-brand-gray group-hover:text-white transition-colors">
                  <span>SYSTEM OPTION ACTIVE</span>
                  <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300 text-brand-red" />
                </div>

                {/* Underlay delicate radial light */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-white/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl pointer-events-none" />
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
