import React, { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";
import { Menu, X, ArrowRight } from "lucide-react";

export default function Header() {
  const { setActiveView } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "services", label: "Services" },
    { id: "projects", label: "Projects" },
    { id: "automation-gallery", label: "Automations" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (id: string) => {
    setActiveView("portfolio");
    setMobileMenuOpen(false);
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <header className="fixed top-0 right-0 left-0 md:left-20 h-20 bg-brand-bg-dark/80 backdrop-blur-md border-b border-[#15151b] z-30 px-6 lg:px-12 flex items-center justify-between transition-all duration-300">
      {/* Brand logo */}
      <button
        onClick={() => {
          setActiveView("portfolio");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="flex items-center gap-1.5 focus:outline-none"
      >
        <span className="text-xl md:text-2xl font-black font-display tracking-wider text-white">
          DRAGONI<span className="text-brand-red">X</span>
        </span>
      </button>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-8">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id)}
            className="text-sm tracking-widest uppercase font-display font-medium text-brand-gray hover:text-white transition-colors duration-300"
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Mobile Menu Trigger */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 border border-[#202027] rounded-lg text-brand-gray hover:text-white transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer Menu Overlays */}
      {mobileMenuOpen && (
        <div className="absolute top-20 right-0 left-0 bg-brand-bg-dark border-b border-[#202027] shadow-2xl py-6 px-6 flex flex-col gap-5 z-50 lg:hidden">
          <div className="flex flex-col gap-4">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className="text-left text-base font-display font-semibold tracking-widest text-[#a1a1aa] hover:text-white uppercase py-2 border-b border-white/5"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
