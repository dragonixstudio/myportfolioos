import React, { useState, useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Hero() {
  const { heroContent } = usePortfolio();
  const [scrollY, setScrollY] = useState(0);
  const [displayName, setDisplayName] = useState({ first: "ZAIN", last: "KHAN" });

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayName((prev) =>
        prev.first === "ZAIN"
          ? { first: "DRAGONIX", last: "" }
          : { first: "ZAIN", last: "KHAN" }
      );
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleScrollToSec = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const imageSrc = "https://iili.io/CF1xSZN.png";

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-start select-none overflow-hidden bg-[#050506] bg-cover bg-center md:bg-[center_right_20%] lg:bg-right bg-no-repeat"
      style={{ backgroundImage: `url(${imageSrc})` }}
    >
      {/* Dark overlay gradients to blend the full background image beautifully and ensure maximum accessibility / readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#050506] via-[#050506]/90 sm:via-[#050506]/75 md:via-[#050506]/50 lg:via-transparent to-transparent pointer-events-none z-0" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050506] via-transparent to-[#050506]/40 pointer-events-none z-0" />
      
      {/* Mobile-only background dimming to keep text readable on top of portrait */}
      <div className="absolute inset-0 bg-[#050506]/70 md:hidden pointer-events-none z-0" />

      {/* Extreme ambient underglow glows to pop the red accent colors */}
      <div className="absolute left-[5%] bottom-10 w-[300px] h-[300px] rounded-full bg-brand-red/10 blur-[150px] pointer-events-none z-0" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 relative z-10 flex items-center h-full py-24 md:py-32">
        
        {/* Overlaid details exactly matching the visual layout of reference screen */}
        <div className="w-full max-w-2xl flex flex-col items-start text-left z-20">
          
          <h3 className="text-xs md:text-sm font-bold font-mono tracking-[0.3em] text-white/95 mb-2 uppercase">
            HI, I'M
          </h3>
          
          {/* Main Huge Display Title Name - Stacked layout like screenshot block with elegant float-swap animations */}
          <div 
            className="flex flex-col mb-4 select-none leading-[0.85] transition-transform duration-75 ease-out w-full"
            style={{ 
              transform: `translateY(-${Math.min(scrollY * 0.45, 180)}px)`,
              opacity: Math.max(1 - scrollY / 500, 0)
            }}
          >
            <div className="relative min-h-[140px] xs:min-h-[170px] sm:min-h-[220px] md:min-h-[250px] lg:min-h-[260px] xl:min-h-[280px] w-full max-w-xl">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={displayName.first}
                  initial={{ opacity: 0, y: 35, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -35, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-x-0 top-0 flex flex-col justify-start"
                >
                  <h1 className="text-[14vw] xs:text-[65px] sm:text-[85px] md:text-[100px] lg:text-[105px] xl:text-[115px] font-black font-display tracking-tight text-white uppercase leading-none">
                    {displayName.first === "DRAGONIX" ? (
                      <>
                        DRAGONI<span className="text-brand-red anim-text-glow">X</span>
                      </>
                    ) : (
                      displayName.first
                    )}
                  </h1>
                  {displayName.last && (
                    <h1 className="text-[14vw] xs:text-[65px] sm:text-[85px] md:text-[100px] lg:text-[105px] xl:text-[115px] font-black font-display tracking-tight text-brand-red uppercase leading-none anim-text-glow">
                      {displayName.last}
                    </h1>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <h2 className="text-xs sm:text-sm md:text-md font-bold font-mono tracking-[0.2em] text-white uppercase mb-4 flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-ping" />
            {heroContent.tagline}
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-brand-gray/95 font-medium leading-relaxed max-w-md mb-6 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {heroContent.bio}
          </p>

          {/* Active dynamically managed technology tags */}
          {heroContent.technologies && (
            <div className="flex flex-wrap gap-2 mb-8 max-w-md">
              {heroContent.technologies.split(",").map((t, idx) => {
                const trimmed = t.trim();
                if (!trimmed) return null;
                return (
                  <span 
                    key={idx}
                    className="px-2.5 py-1 bg-white/[0.03] border border-white/10 hover:border-[#ea3838]/40 hover:bg-[#ea3838]/5 text-white/90 rounded-md text-[10px] md:text-xs font-mono tracking-wider transition-all duration-300"
                  >
                    #{trimmed}
                  </span>
                );
              })}
            </div>
          )}

          {/* Action buttons matching the reference buttons */}
          <div className="flex flex-row items-center gap-4 w-full sm:w-auto">
            {/* View Work solid red button */}
            <button
              onClick={() => handleScrollToSec("projects")}
              className="group relative flex items-center justify-center gap-2 py-3.5 px-6 sm:px-7 bg-[#ea3838] hover:bg-[#c92727] text-white text-[11px] sm:text-xs font-black tracking-widest font-display rounded-md transition-all duration-300 uppercase shrink-0 cursor-pointer shadow-lg shadow-brand-red/20 hover:shadow-brand-red/35"
            >
              VIEW MY WORK
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
            </button>

            {/* View CV outline button */}
            <button
              onClick={() => window.dispatchEvent(new CustomEvent("open-cv"))}
              className="group flex items-center justify-center gap-2 py-3.5 px-6 sm:px-7 bg-black/80 hover:bg-[#111116] border border-white/25 hover:border-brand-red text-white text-[11px] sm:text-xs font-black tracking-widest font-display rounded-md transition-all duration-300 uppercase shrink-0 cursor-pointer"
            >
              VIEW CV
              <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform text-brand-red" />
            </button>
          </div>
        </div>

      </div>

      {/* Extreme bottom scroll feedback mouse element */}
      <div className="absolute bottom-6 left-6 lg:left-12 z-10 hidden md:flex items-center gap-3 select-none">
        <div className="w-5 h-8 border border-white/20 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-brand-red rounded-full animate-bounce" />
        </div>
        <span className="text-[9px] font-mono font-black tracking-[0.25em] text-white/45 uppercase font-sans">
          SCROLL
        </span>
      </div>

    </section>
  );
}
