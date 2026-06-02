import React, { useState } from "react";
import { Maximize2, X, Cpu, CheckCircle2, Sparkles } from "lucide-react";
import { usePortfolio, AutomationItem } from "../context/PortfolioContext";

export default function AutomationGallery() {
  const { automations, providedImages } = usePortfolio();
  const [selectedItem, setSelectedItem] = useState<AutomationItem | null>(null);

  const getAutoImage = (item: AutomationItem) => {
    if (item.image) return item.image;
    const matchedImg = providedImages?.find(
      (img) => {
        const titleLower = img.title.toLowerCase();
        const autoLower = item.title.toLowerCase();
        return (
          titleLower.replace(/[^a-z0-9]/g, "") === autoLower.replace(/[^a-z0-9]/g, "") ||
          autoLower.includes(titleLower) ||
          titleLower.includes(autoLower) ||
          (autoLower.includes("workflow") && titleLower.includes("workflow")) ||
          (autoLower.includes("automation") && titleLower.includes("automation"))
        );
      }
    );
    return matchedImg?.url || "/src/assets/images/lead_enrichment_flow_1780325819672.png";
  };

  return (
    <section id="automation-gallery" className="relative py-24 bg-brand-bg-dark border-t border-[#13131c] select-none">
      <div className="absolute left-[8%] top-[10%] w-[300px] h-[300px] rounded-full bg-brand-red/5 blur-[120px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
          <div>
            <span className="text-xs uppercase font-mono tracking-widest text-[#ea3838] mb-3 block">
              AUTOMATED SOLUTIONS
            </span>
            <h2 className="text-3xl md:text-5xl font-black font-display text-white leading-tight">
              AUTOMATION <span className="text-brand-red">GALLERY</span>
            </h2>
            <p className="text-brand-gray text-sm md:text-base max-w-xl mt-3">
              Explore custom systems engineered to execute routine operations automatically. Click any card to expand high-fidelity illustrations, detailed design schematics, and metrics in full screen.
            </p>
          </div>
          <div className="px-4 py-2 bg-brand-red/10 border border-brand-red/20 rounded-md text-xs font-mono text-brand-red flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-red"></span>
            </span>
            ACTIVE SYSTEMS DISPLAYED
          </div>
        </div>

        {/* Dynamic Image & Description Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {automations.map((auto) => (
            <div
              key={auto.id}
              onClick={() => setSelectedItem(auto)}
              className="group relative rounded-2xl bg-[#09090c] border border-white/5 hover:border-brand-red/40 overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Visual Section */}
                <div className="relative aspect-[16/10] overflow-hidden bg-[#040405] border-b border-white/5">
                  <img
                    src={getAutoImage(auto)}
                    alt={auto.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80" />
                  
                  {/* Maximizer Icon Overlay */}
                  <div className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-black/80 border border-white/10 flex items-center justify-center text-white/70 group-hover:text-white transition-colors duration-300">
                    <Maximize2 size={13} />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 z-20 flex justify-between items-center text-[10px] font-mono">
                    <span className="bg-brand-red/20 border border-brand-red/30 px-2.5 py-1 rounded text-brand-red font-bold uppercase tracking-wider">
                      {auto.metrics.split("•")[0]}
                    </span>
                    <span className="text-white/40 uppercase tracking-widest bg-black/40 px-2 py-1 rounded">
                      CLICK TO VIEW ALL
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 md:p-8 text-left">
                  <div className="flex items-center gap-2 mb-2 text-[10px] font-mono text-brand-red font-bold tracking-widest uppercase">
                    <Cpu size={12} />
                    {auto.useCase}
                  </div>
                  <h3 className="text-lg md:text-xl font-bold font-display text-white leading-tight mb-3">
                    {auto.title}
                  </h3>
                  <p className="text-brand-gray text-xs md:text-sm leading-relaxed mb-6">
                    {auto.description}
                  </p>
                </div>
              </div>

              {/* Bottom Tag Bar */}
              <div className="px-6 md:px-8 pb-6 md:pb-8 flex flex-wrap gap-1.5 pt-2 text-left">
                {auto.tools.map((tag) => (
                  <span
                    key={tag}
                    className="text-[9px] font-mono bg-white/5 text-white/80 border border-white/5 px-2 py-0.5 rounded font-bold uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Full-Screen Lightbox Modal for See-All Feature */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-md overflow-y-auto select-none">
            {/* Modal Box */}
            <div className="relative w-full max-w-5xl bg-[#09090c] border border-white/10 rounded-2xl overflow-hidden shadow-2xl transition-all duration-300">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-50 w-8 h-8 rounded-full bg-black/80 border border-white/15 flex items-center justify-center text-white/70 hover:text-white hover:border-brand-red/40 transition-colors cursor-pointer"
              >
                <X size={15} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Image side */}
                <div className="lg:col-span-7 bg-[#050507] flex items-center justify-center border-r border-white/5 relative p-4 lg:p-8 min-h-[300px] lg:min-h-[500px]">
                  <img
                    src={getAutoImage(selectedItem)}
                    alt={selectedItem.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[550px] object-contain rounded-lg border border-white/5 shadow-2xl"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/70 border border-white/10 text-[9px] font-mono text-white/60 py-1.5 px-3 rounded-md">
                    Illustration: High-Fidelity Flow Diagram
                  </div>
                </div>

                {/* Info side */}
                <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between text-left">
                  <div>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-brand-red font-bold tracking-widest uppercase mb-3">
                      <Sparkles size={11} />
                      {selectedItem.useCase}
                    </div>

                    <h3 className="text-xl md:text-2xl font-black font-display text-white mb-4 leading-tight">
                      {selectedItem.title}
                    </h3>

                    <div className="mb-6 p-4 bg-brand-red/10 border border-brand-red/25 rounded-xl font-mono text-xs text-brand-red flex items-center gap-2">
                      <CheckCircle2 size={14} />
                      <span className="font-bold">{selectedItem.metrics}</span>
                    </div>

                    <p className="text-brand-gray text-xs md:text-sm leading-relaxed mb-6">
                      {selectedItem.description}
                    </p>

                    {/* Step Highlight List */}
                    <div className="space-y-3 mb-8">
                      <h4 className="text-[10px] font-mono text-white/50 tracking-wider uppercase font-bold">
                        PIPELINE HIGH-VALUE PHASES
                      </h4>
                      <div className="space-y-2.5">
                        {selectedItem.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex gap-2.5 items-start">
                            <span className="w-1.5 h-1.5 rounded-full bg-brand-red mt-1.5 shrink-0" />
                            <span className="text-xs text-white/90 leading-relaxed font-sans font-medium">
                              {highlight}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div>
                    {/* Technology Stack Tags */}
                    <div className="border-t border-white/5 pt-6">
                      <h4 className="text-[9px] font-mono text-white/30 tracking-wider uppercase font-bold mb-2">
                        INTEGRATED TOOLING
                      </h4>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedItem.tools.map((tag) => (
                          <span
                            key={tag}
                            className="text-[9px] font-mono bg-white/5 text-white/80 border border-white/5 px-2.5 py-1 rounded font-bold uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
