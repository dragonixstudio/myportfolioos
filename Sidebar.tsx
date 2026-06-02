import React from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { Home, User, Briefcase, Cpu, Mail, Sparkles } from "lucide-react";

export default function Sidebar() {
  const { 
    activeView, 
    setActiveView, 
    currentUser, 
    isAdmin, 
    loginWithGoogle, 
    logout 
  } = usePortfolio();

  const navItems = [
    { id: "home", label: "Home", icon: Home, type: "scroll" },
    { id: "about", label: "About Me", icon: User, type: "scroll" },
    { id: "services", label: "Services", icon: Cpu, type: "scroll" },
    { id: "projects", label: "Projects", icon: Briefcase, type: "scroll" },
    { id: "automation-gallery", label: "Automations", icon: Sparkles, type: "scroll" },
    { id: "contact", label: "Contact", icon: Mail, type: "scroll" },
  ];

  const handleNavClick = (item: typeof navItems[0]) => {
    setActiveView("portfolio");
    // Delayed scroll to allow the view transition to complete
    setTimeout(() => {
      const element = document.getElementById(item.id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 50);
  };

  return (
    <aside
      id="side-bar"
      className="fixed left-0 top-0 bottom-0 w-20 hidden md:flex bg-brand-bg-dark border-r border-[#15151b] z-40 flex-col items-center justify-between py-6 select-none"
    >
      {/* Brand Hex Logo */}
      <button
        onClick={() => {
          setActiveView("portfolio");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="group relative flex items-center justify-center w-10 h-10 md:w-12 md:h-12 bg-[#0d0d10] border border-[#202027] hover:border-brand-red rounded-xl transition-all duration-300"
      >
        <span className="text-xl md:text-2xl font-black font-display text-brand-red group-hover:scale-110 transition-transform duration-300">
          D
        </span>
        <div className="absolute -inset-0.5 bg-brand-red rounded-xl opacity-0 group-hover:opacity-10 blur transition-opacity duration-300 pointer-events-none" />
      </button>

      {/* Nav Actions */}
      <nav className="flex flex-col gap-6 md:gap-7">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isScrollActive = activeView === "portfolio" && item.type === "scroll";
          const isViewActive = activeView === item.id;
          const isActive = isViewActive || (item.id === "dashboard" && activeView === "dashboard");

          return (
            <div key={item.id} className="relative group">
              <button
                onClick={() => handleNavClick(item)}
                className={`relative flex items-center justify-center w-11 h-11 rounded-xl transition-all duration-300 ${
                  isActive
                    ? "bg-brand-red/10 text-brand-red border border-brand-red/30"
                    : "text-brand-gray hover:text-white hover:bg-[#111116] border border-transparent"
                }`}
              >
                <Icon size={20} className="stroke-[1.75]" />
                {isActive && (
                  <span className="absolute left-0 w-[3px] h-5 bg-brand-red rounded-r-full" />
                )}
              </button>

              {/* Sidebar Tooltip */}
              <div className="absolute left-16 md:left-22 top-1/2 -translate-y-1/2 ml-2 px-3 py-1.5 bg-[#0a0a0d] border border-[#1d1d26] text-xs font-medium text-white rounded-lg shadow-xl opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50">
                {item.label}
              </div>
            </div>
          );
        })}
      </nav>

      {/* Systems Active Status Indicator */}
      <div className="relative group flex flex-col items-center">
        <div className="w-9 h-9 rounded-xl bg-[#0a0a0d] border border-[#14141c] flex items-center justify-center">
          <div className="relative">
            <div className="w-2 h-2 rounded-full bg-emerald-500" />
            <div className="absolute top-0 left-0 w-2 h-2 rounded-full bg-emerald-500 animate-ping opacity-75" />
          </div>
        </div>
        <div className="absolute left-16 md:left-22 bottom-1.5 ml-2 px-3 py-1.5 bg-[#0a0a0d] border border-[#1d1d26] text-xs text-brand-gray rounded-lg opacity-0 group-hover:opacity-100 scale-95 group-hover:scale-100 transition-all duration-200 pointer-events-none whitespace-nowrap z-50">
          <span>Systems Status: <span className="text-emerald-400 font-bold uppercase">ACTIVE</span></span>
        </div>
      </div>
    </aside>
  );
}
