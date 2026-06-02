import React, { useState, useEffect } from "react";
import { PortfolioProvider } from "./context/PortfolioContext";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import ParticleCanvas from "./components/ParticleCanvas";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import AutomationGallery from "./components/AutomationGallery";
import Contact from "./components/Contact";
import CvModal from "./components/CvModal";
import Chatbot from "./components/Chatbot";
import AdminDashboard from "./components/AdminDashboard";

function AppContent() {
  const [isCvOpen, setIsCvOpen] = useState(false);
  const [isAdminRoute, setIsAdminRoute] = useState(
    window.location.pathname === "/admin" || window.location.hash === "#admin"
  );

  useEffect(() => {
    const handleLocationChange = () => {
      setIsAdminRoute(
        window.location.pathname === "/admin" || window.location.hash === "#admin"
      );
    };
    window.addEventListener("hashchange", handleLocationChange);
    window.addEventListener("popstate", handleLocationChange);
    return () => {
      window.removeEventListener("hashchange", handleLocationChange);
      window.removeEventListener("popstate", handleLocationChange);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Trigger Admin console upon Ctrl/Cmd + Shift + A
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "A" || e.key === "a")) {
        e.preventDefault();
        window.location.hash = "#admin";
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleOpenCv = () => setIsCvOpen(true);
    window.addEventListener("open-cv", handleOpenCv);
    return () => window.removeEventListener("open-cv", handleOpenCv);
  }, []);

  if (isAdminRoute) {
    return (
      <div className="min-h-screen bg-[#050506] text-white font-sans antialiased relative transition-colors duration-500 overflow-x-hidden">
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050506] text-white font-sans antialiased relative transition-colors duration-500 overflow-x-hidden">
      {/* Sidebar Navi on far left */}
      <Sidebar />

      {/* Top Header branding + actions */}
      <Header />

      {/* Main Portfolio Sections */}
      <div id="portfolio-scroll-wrapper" className="pl-0 md:pl-20 min-h-screen relative z-10">
        {/* Reactive Canvas Background overlay */}
        <ParticleCanvas />

        {/* Interactive Sections */}
        <Hero />
        <About />
        <Services />
        <Projects />
        <AutomationGallery />
        <Contact />
      </div>

      {/* Dynamic Curriculum Vitae modal */}
      <CvModal isOpen={isCvOpen} onClose={() => setIsCvOpen(false)} />

      {/* Floating Gemini AI Chatbot helper */}
      <Chatbot />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <AppContent />
    </PortfolioProvider>
  );
}
