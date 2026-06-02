import React, { useState, useEffect } from "react";
import { usePortfolio, ProjectData, AutomationItem } from "../context/PortfolioContext";
import { 
  Briefcase, 
  Mail, 
  Cpu, 
  User, 
  LogOut, 
  TrendingUp, 
  FileText, 
  Activity, 
  CheckCircle, 
  AlertTriangle, 
  Trash2, 
  Edit, 
  Plus, 
  ArrowLeft,
  Settings,
  ShieldAlert,
  Sparkles,
  Upload
} from "lucide-react";

export default function AdminDashboard() {
  const {
    currentUser,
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
    messages,
    systemLogs,
    stats,
    glowColor,
    setGlowColor,
  } = usePortfolio();

  const [activeTab, setActiveTab] = useState<"overview" | "projects" | "automations" | "images" | "skills" | "content" | "messages" | "logs">("overview");

  // Credential login form states
  const [inputUsername, setInputUsername] = useState("");
  const [inputPassword, setInputPassword] = useState("");
  const [loginErrorMessage, setLoginErrorMessage] = useState("");

  // Project form states
  const [editingProject, setEditingProject] = useState<ProjectData | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [projName, setProjName] = useState("");
  const [projDesc, setProjDesc] = useState("");
  const [projCategory, setProjCategory] = useState("");
  const [projTags, setProjTags] = useState("");
  const [projMetrics, setProjMetrics] = useState("");
  const [projImage, setProjImage] = useState("");
  const [projStatus, setProjStatus] = useState<"Completed" | "In Progress" | "Optimizing">("Completed");

  // Automation form states
  const [editingAutomation, setEditingAutomation] = useState<AutomationItem | null>(null);
  const [isAddingAutomation, setIsAddingAutomation] = useState(false);
  const [autoTitle, setAutoTitle] = useState("");
  const [autoDesc, setAutoDesc] = useState("");
  const [autoImage, setAutoImage] = useState("");
  const [autoTools, setAutoTools] = useState("");
  const [autoMetrics, setAutoMetrics] = useState("");
  const [autoUseCase, setAutoUseCase] = useState("");
  const [autoHighlights, setAutoHighlights] = useState("");

  // Hero form states
  const [heroTitle, setHeroTitle] = useState(heroContent.titleName);
  const [heroTagline, setHeroTagline] = useState(heroContent.tagline);
  const [heroBio, setHeroBio] = useState(heroContent.bio);
  const [heroTech, setHeroTech] = useState(heroContent.technologies || "");

  // About form states
  const [aboutTitle, setAboutTitle] = useState(aboutContent.title);
  const [aboutDesc1, setAboutDesc1] = useState(aboutContent.desc1);
  const [aboutDesc2, setAboutDesc2] = useState(aboutContent.desc2);

  // Social handles states
  const [socialLinkedIn, setSocialLinkedIn] = useState(socialLinks.linkedin);
  const [socialInstagram, setSocialInstagram] = useState(socialLinks.instagram);
  const [socialGithub, setSocialGithub] = useState(socialLinks.github);
  const [socialEmail, setSocialEmail] = useState(socialLinks.email);
  const [socialCvUrl, setSocialCvUrl] = useState(socialLinks.cvUrl);

  // Technology Skill form states
  const [editingSkill, setEditingSkill] = useState<any | null>(null);
  const [isAddingSkill, setIsAddingSkill] = useState(false);
  const [skillName, setSkillName] = useState("");
  const [skillLogo, setSkillLogo] = useState("");
  const [skillColor, setSkillColor] = useState("");
  const [skillOrder, setSkillOrder] = useState<number>(0);

  // Keep state variables synchronized when the real-time context database triggers
  useEffect(() => {
    if (heroContent) {
      setHeroTitle(heroContent.titleName);
      setHeroTagline(heroContent.tagline);
      setHeroBio(heroContent.bio);
      setHeroTech(heroContent.technologies || "Python, vibe coding, Firebase, n8n, Make.com, Automations");
    }
  }, [heroContent]);

  useEffect(() => {
    if (aboutContent) {
      setAboutTitle(aboutContent.title);
      setAboutDesc1(aboutContent.desc1);
      setAboutDesc2(aboutContent.desc2);
    }
  }, [aboutContent]);

  useEffect(() => {
    if (socialLinks) {
      setSocialLinkedIn(socialLinks.linkedin);
      setSocialInstagram(socialLinks.instagram);
      setSocialGithub(socialLinks.github);
      setSocialEmail(socialLinks.email);
      setSocialCvUrl(socialLinks.cvUrl);
    }
  }, [socialLinks]);

  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const triggerNotification = (msg: string, type: "success" | "error" = "success") => {
    setNotification({ message: msg, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Helper for file picker to base64
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, callback: (base64: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        callback(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProjectSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      name: projName,
      description: projDesc,
      category: projCategory,
      tags: projTags.split(",").map(t => t.trim()).filter(Boolean),
      metrics: projMetrics,
      image: projImage,
      status: projStatus,
    };

    try {
      if (isAddingProject) {
        await addProject(payload);
        triggerNotification("Project added successfully!");
      } else if (editingProject) {
        await updateProject(editingProject.id, payload);
        triggerNotification("Project updated successfully!");
      }
      setIsAddingProject(false);
      setEditingProject(null);
      resetProjectForm();
    } catch (err) {
      triggerNotification("Operation failed. Access denied.", "error");
    }
  };

  const resetProjectForm = () => {
    setProjName("");
    setProjDesc("");
    setProjCategory("");
    setProjTags("");
    setProjMetrics("");
    setProjImage("");
    setProjStatus("Completed");
  };

  const handleDeleteProject = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this project listing from Firestore?")) {
      try {
        await deleteProject(id);
        triggerNotification("Project deleted successfully!");
      } catch (err) {
        triggerNotification("Delete failed. Access denied.", "error");
      }
    }
  };

  const handleAutomationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: autoTitle,
      description: autoDesc,
      image: autoImage,
      tools: autoTools.split(",").map(t => t.trim()).filter(Boolean),
      metrics: autoMetrics,
      useCase: autoUseCase,
      highlights: autoHighlights.split(",").map(h => h.trim()).filter(Boolean),
    };

    try {
      if (isAddingAutomation) {
        await addAutomation(payload);
        triggerNotification("Automation item added successfully!");
      } else if (editingAutomation) {
        await updateAutomation(editingAutomation.id, payload);
        triggerNotification("Automation item updated successfully!");
      }
      setIsAddingAutomation(false);
      setEditingAutomation(null);
      resetAutomationForm();
    } catch (err) {
      triggerNotification("Operation failed. Access denied.", "error");
    }
  };

  const resetAutomationForm = () => {
    setAutoTitle("");
    setAutoDesc("");
    setAutoImage("");
    setAutoTools("");
    setAutoMetrics("");
    setAutoUseCase("");
    setAutoHighlights("");
  };

  const handleDeleteAutomation = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this automation gallery item?")) {
      try {
        await deleteAutomation(id);
        triggerNotification("Automation deleted successfully!");
      } catch (err) {
        triggerNotification("Delete failed. Access denied.", "error");
      }
    }
  };

  const handleSaveSkill = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillName.trim() || !skillLogo.trim()) {
      triggerNotification("Name and Logo (emoji/URL) are required", "error");
      return;
    }

    const payload = {
      name: skillName.trim(),
      logo: skillLogo.trim(),
      color: skillColor.trim() || "bg-white/[0.02] hover:border-white/10",
      order: Number(skillOrder) || 0,
    };

    try {
      if (isAddingSkill) {
        await addSkill(payload);
        triggerNotification("Technology skill added successfully!");
      } else if (editingSkill) {
        await updateSkill(editingSkill.id, payload);
        triggerNotification("Technology skill updated successfully!");
      }
      setIsAddingSkill(false);
      setEditingSkill(null);
      resetSkillForm();
    } catch (err) {
      triggerNotification("Operation failed. Access denied.", "error");
    }
  };

  const resetSkillForm = () => {
    setSkillName("");
    setSkillLogo("");
    setSkillColor("");
    setSkillOrder(0);
  };

  const handleEditSkillClick = (skill: any) => {
    setEditingSkill(skill);
    setIsAddingSkill(false);
    setSkillName(skill.name);
    setSkillLogo(skill.logo);
    setSkillColor(skill.color || "");
    setSkillOrder(skill.order || 0);
  };

  const handleDeleteSkill = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this technology skill?")) {
      try {
        await deleteSkill(id);
        triggerNotification("Technology skill deleted!");
      } catch (err) {
        triggerNotification("Delete failed. Access denied.", "error");
      }
    }
  };

  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setHeroContent({ titleName: heroTitle, tagline: heroTagline, bio: heroBio, technologies: heroTech });
      triggerNotification("Hero content synced securely to Firestore!");
    } catch (err) {
      triggerNotification("Save failed. Permissions missing.", "error");
    }
  };

  const handleSaveAbout = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setAboutContent({ title: aboutTitle, desc1: aboutDesc1, desc2: aboutDesc2 });
      triggerNotification("About biography synchronized live!");
    } catch (err) {
      triggerNotification("Save failed. Permissions missing.", "error");
    }
  };

  const handleSaveSocials = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await setSocialLinks({
        linkedin: socialLinkedIn,
        instagram: socialInstagram,
        github: socialGithub,
        email: socialEmail,
        cvUrl: socialCvUrl,
      });
      triggerNotification("Social links saved securely!");
    } catch (err) {
      triggerNotification("Save failed. Authentication required.", "error");
    }
  };

  const handleBackToPublic = () => {
    window.location.hash = "";
    if (window.location.pathname !== "/") {
      window.history.pushState({}, "", "/");
      window.dispatchEvent(new PopStateEvent("popstate"));
    }
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  };

  const handleCredentialLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErrorMessage("");
    const success = loginWithCredentials(inputUsername, inputPassword);
    if (!success) {
      setLoginErrorMessage("Invalid supervisor credentials.");
    }
  };

  // Login view if not logged in or not admin
  if (!currentUser || !isAdmin) {
    return (
      <div className="min-h-screen bg-[#050506] text-white flex flex-col justify-center items-center px-4 relative z-50">
        <div className="absolute inset-0 scanlines opacity-5 pointer-events-none" />
        
        <div className="w-full max-w-md bg-[#0a0a0d] border border-white/5 p-8 rounded-2xl shadow-2xl relative">
          <div className="absolute top-0 right-0 w-24 h-24 bg-brand-red/5 rounded-full blur-2xl pointer-events-none" />
          <div className="w-16 h-16 bg-brand-red/10 border border-brand-red/30 rounded-2xl flex items-center justify-center text-brand-red mx-auto mb-6">
            <ShieldAlert size={32} />
          </div>

          <h2 className="text-xl md:text-2xl font-black font-display text-center tracking-wider mb-2 uppercase text-white">
            ADMIN GATEWAY
          </h2>
          <p className="text-xs text-brand-gray text-center mb-6 font-mono uppercase tracking-widest max-w-xs mx-auto">
            RESTRICTED ACCESS ONLY
          </p>

          <div className="space-y-4">
            <div className="p-4 bg-brand-red/5 border border-brand-red/20 rounded-xl text-xs text-brand-gray text-center leading-relaxed font-mono">
              {!currentUser ? (
                <>Provide authorized supervisor credentials or connect with Google to decrypt database dashboards.</>
              ) : (
                <div className="space-y-2">
                  <p className="text-brand-red font-bold">UNAUTHORIZED ACCOUNT</p>
                  <p className="text-[10px] break-all">Connected: {currentUser.email}</p>
                  <p className="text-[10px]">Permission level: Standard Visitor (Access Denied)</p>
                </div>
              )}
            </div>

            {/* Credentials Forms */}
            {!currentUser && (
              <form onSubmit={handleCredentialLoginSubmit} className="space-y-3 pt-1">
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-brand-gray block mb-1">Supervisor Handle</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dragonix"
                    value={inputUsername}
                    onChange={(e) => setInputUsername(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#050507] border border-white/5 rounded-xl font-mono text-xs text-white focus:outline-none focus:border-brand-red transition-all"
                  />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-mono tracking-widest text-brand-gray block mb-1">Decryption Code</label>
                  <input
                    type="password"
                    required
                    placeholder="Enter password..."
                    value={inputPassword}
                    onChange={(e) => setInputPassword(e.target.value)}
                    className="w-full px-4 py-2.5 bg-[#050507] border border-white/5 rounded-xl font-mono text-xs text-white focus:outline-none focus:border-brand-red transition-all"
                  />
                </div>

                {loginErrorMessage && (
                  <p className="text-[10px] font-mono text-brand-red font-bold text-center uppercase tracking-wider">
                    {loginErrorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full py-3 mt-1.5 bg-brand-red hover:bg-[#c92727] text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 shadow-lg shadow-brand-red/10 cursor-pointer"
                >
                  VALIDATE ACCESS KEY
                </button>
              </form>
            )}

            {(!currentUser || currentUser.email !== "dragonix_supervisor@local") && (
              <>
                <div className="relative flex py-2 items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-4 text-[9px] font-mono text-brand-gray uppercase tracking-widest">or authorize via</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                {!currentUser ? (
                  <button
                    onClick={loginWithGoogle}
                    className="w-full py-3 bg-[#121216] hover:bg-[#202027] text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 border border-white/5 cursor-pointer flex items-center justify-center gap-2"
                  >
                    LOGIN WITH GOOGLE
                  </button>
                ) : (
                  <button
                    onClick={logout}
                    className="w-full py-3 bg-[#1d1d24] hover:bg-white/10 text-white font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 cursor-pointer border border-white/5"
                  >
                    DISCONNECT SESSION
                  </button>
                )}
              </>
            )}

            {currentUser && currentUser.email === "dragonix_supervisor@local" && (
              <button
                onClick={logout}
                className="w-full py-3 bg-[#1d1d24] hover:bg-white/10 text-brand-red font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all duration-300 cursor-pointer border border-brand-red/20"
              >
                TERMINATE SESSION
              </button>
            )}

            <button
              onClick={handleBackToPublic}
              className="w-full py-2.5 bg-transparent text-brand-gray hover:text-white font-mono text-[10px] tracking-widest uppercase rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft size={13} />
              RETURN TO PUBLIC SITE
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050506] text-white font-sans antialiased relative overflow-x-hidden p-4 md:p-8 select-none">
      <div className="absolute inset-0 scanlines opacity-[0.02] pointer-events-none" />

      {/* Floating Notification */}
      {notification && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-xl shadow-2xl border transition-all duration-300 ${
          notification.type === "success" 
            ? "bg-[#0c1611]/90 border-emerald-500/30 text-emerald-400" 
            : "bg-[#180a0a]/90 border-brand-red/30 text-brand-red"
        }`}>
          {notification.type === "success" ? <CheckCircle size={15} /> : <AlertTriangle size={15} />}
          <span className="font-mono text-[11px] font-bold tracking-wider uppercase">{notification.message}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto flex flex-col gap-6">
        
        {/* Banner/Header Info */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-[#0a0a0d] border border-white/5 rounded-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-red/5 rounded-full blur-3xl pointer-events-none" />
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-red/10 border border-brand-red/35 flex items-center justify-center text-brand-red">
              <Settings className="animate-spin" style={{ animationDuration: "12s" }} size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg md:text-xl font-bold font-display uppercase tracking-wider">
                  DRAGONIX BUILDER CONSOLE
                </h1>
                <span className="px-2 py-0.5 bg-brand-red/20 text-brand-red border border-brand-red/30 rounded text-[9px] font-mono font-bold tracking-widest uppercase">
                  ADMIN ACTIVE
                </span>
              </div>
              <p className="text-xs text-brand-gray font-mono mt-0.5">
                Session verified: <span className="text-[#eee]">{currentUser.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleBackToPublic}
              className="flex items-center gap-2 px-4 py-2 bg-[#121216] hover:bg-[#1a1a23] border border-white/10 rounded-xl font-mono text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer"
            >
              <ArrowLeft size={13} />
              View Portfolio
            </button>
            <button
              onClick={logout}
              className="flex items-center gap-2 px-4 py-2 bg-brand-red/10 hover:bg-brand-red/25 border border-brand-red/30 text-brand-red rounded-xl font-mono text-[10px] font-bold tracking-wider uppercase transition-all cursor-pointer"
            >
              <LogOut size={13} />
              Logout
            </button>
          </div>
        </div>

        {/* Dashboard Grid & Navigation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Controls Menu left */}
          <aside className="lg:col-span-3 bg-[#0a0a0d] border border-white/5 rounded-2xl p-4 flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              {[
                { id: "overview", label: "Dashboard Overview", icon: TrendingUp },
                { id: "projects", label: "Showcase Projects", icon: Briefcase },
                { id: "automations", label: "Automations Gallery", icon: Cpu },
                { id: "skills", label: "Technology Stack", icon: Settings },
                { id: "images", label: "Provided Image Library", icon: Sparkles },
                { id: "content", label: "Content Editor", icon: FileText },
                { id: "messages", label: "Inbound Messages", icon: Mail },
                { id: "logs", label: "Core System Logs", icon: Activity },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl font-mono text-xs text-left tracking-wide uppercase transition-all cursor-pointer border ${
                      isActive 
                        ? "bg-brand-red/10 text-brand-red border-brand-red/20 font-bold" 
                        : "text-brand-gray hover:text-white hover:bg-white/5 border-transparent"
                    }`}
                  >
                    <TabIcon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Premium Glowing Accent Theme Selector Custom Color picker */}
            <div className="border-t border-white/5 pt-4 px-2 space-y-2.5">
              <span className="text-[10px] font-mono uppercase tracking-widest text-brand-gray block">ACCENT GLOW COPY</span>
              <div className="flex items-center gap-3 justify-between">
                <div className="flex gap-2">
                  {[
                    { hex: "#ea3838", name: "Red Crimson" },
                    { hex: "#10b981", name: "Emerald Green" },
                    { hex: "#3b82f6", name: "Blue Cobalt" },
                    { hex: "#f59e0b", name: "Amber Gold" },
                    { hex: "#a855f7", name: "Purple Neon" },
                  ].map((clr) => (
                    <button
                      key={clr.hex}
                      onClick={() => setGlowColor(clr.hex)}
                      style={{ backgroundColor: clr.hex }}
                      className={`w-5 h-5 rounded-full border-2 transition-all cursor-pointer ${
                        glowColor === clr.hex ? "border-white scale-125 shadow-lg" : "border-transparent opacity-60 hover:opacity-100"
                      }`}
                      title={clr.name}
                    />
                  ))}
                </div>
                <div className="w-5 h-5 rounded bg-brand-red/5 border border-white/10 overflow-hidden relative flex items-center justify-center">
                  <input 
                    type="color" 
                    value={glowColor} 
                    onChange={(e) => setGlowColor(e.target.value)}
                    className="absolute inset-0 cursor-pointer opacity-0 w-full h-full"
                  />
                  <span className="text-[9px] text-[#eee] select-none pointer-events-none">+</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Display Pane right */}
          <main className="lg:col-span-9 bg-[#0a0a0d] border border-white/5 rounded-2xl p-6 min-h-[500px]">
            
            {/* 1. OVERVIEW SCREEN */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest">
                    SYSTEM OVERVIEW
                  </h2>
                  <p className="text-xs text-brand-gray font-mono mt-1">Live state counters and engine logs.</p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {[
                    { label: "Active Projects", value: stats.projects, icon: Briefcase, color: "text-brand-red" },
                    { label: "Inbox Messages", value: stats.messages, icon: Mail, color: "text-emerald-400" },
                    { label: "Services Seeding", value: stats.services, icon: Cpu, color: "text-amber-400" },
                    { label: "Provided Media Assets", value: stats.providedImages, icon: Sparkles, color: "text-indigo-400" },
                  ].map((stat, i) => {
                    const StatIcon = stat.icon;
                    return (
                      <div key={i} className="p-5 bg-white/2 border border-white/5 rounded-xl relative overflow-hidden">
                        <span className="text-[9px] font-mono uppercase tracking-widest text-brand-gray block mb-2">{stat.label}</span>
                        <div className="flex items-end justify-between">
                          <span className="text-2xl font-black font-display text-white leading-none">{stat.value}</span>
                          <span className={stat.color}><StatIcon size={18} /></span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* DB Config block */}
                <div className="p-5 bg-white/2 border border-white/5 rounded-xl space-y-3">
                  <h3 className="text-xs uppercase font-mono tracking-wider font-bold">Cloud Deployment Integration</h3>
                  <p className="text-xs text-brand-gray leading-relaxed">
                    This admin portal communicates directly with your secure Google Cloud Firestore database under the 
                    project ID: <code className="text-white px-1.5 py-0.5 bg-[#171720] rounded">portfolio-677ef</code>.
                    Your security rule definitions are active, enforcing zero-trust attribute access control policies.
                  </p>
                </div>
              </div>
            )}

            {/* 2. PROJECT LISTING MANAGER */}
            {activeTab === "projects" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest">
                      PROJECT LISTINGS MANAGER
                    </h2>
                    <p className="text-xs text-brand-gray font-mono mt-1">Synchronized in real-time with Firestore.</p>
                  </div>
                  {!isAddingProject && !editingProject && (
                    <button
                      onClick={() => {
                        resetProjectForm();
                        setIsAddingProject(true);
                      }}
                      className="px-4 py-2 bg-brand-red text-white font-mono text-xs font-bold tracking-wider uppercase rounded-xl flex items-center gap-1.5 shadow-lg shadow-brand-red/20 transition-all cursor-pointer hover:bg-[#c92727]"
                    >
                      <Plus size={14} /> Add Project
                    </button>
                  )}
                </div>

                {/* Form Editor Block */}
                {(isAddingProject || editingProject) && (
                  <form onSubmit={handleProjectSubmit} className="p-5 bg-[#111116] border border-white/10 rounded-xl space-y-4">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      {isAddingProject ? "Create New Project Listing" : "Modify Project Listing"}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Project Name</label>
                        <input 
                          type="text" 
                          value={projName} 
                          required
                          onChange={(e) => setProjName(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Category</label>
                        <input 
                          type="text" 
                          value={projCategory} 
                          required
                          onChange={(e) => setProjCategory(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Description</label>
                      <textarea 
                        value={projDesc} 
                        required
                        onChange={(e) => setProjDesc(e.target.value)} 
                        rows={3}
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red resize-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Tags (comma-separated)</label>
                        <input 
                          type="text" 
                          value={projTags} 
                          required
                          onChange={(e) => setProjTags(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="AI, AUTOMATION"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Performance Metric</label>
                        <input 
                          type="text" 
                          value={projMetrics} 
                          onChange={(e) => setProjMetrics(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="Saves 15h/week"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Pipeline Status</label>
                        <select 
                          value={projStatus} 
                          onChange={(e) => setProjStatus(e.target.value as any)}
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red cursor-pointer"
                        >
                          <option value="Completed">Completed</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Optimizing">Optimizing</option>
                        </select>
                      </div>
                    </div>

                    {/* Image URL & File Uploader Block */}
                    <div className="pt-2 border-t border-white/5">
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-2">Project Image</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <div className="flex flex-col gap-2">
                          <input 
                            type="text" 
                            value={projImage} 
                            onChange={(e) => setProjImage(e.target.value)} 
                            className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-xs text-white focus:outline-none focus:border-brand-red font-mono"
                            placeholder="Paste image URL or use uploader on the right..."
                          />
                          <p className="text-[10px] text-brand-gray font-mono">Supports any direct web URL or base64 encoded data.</p>
                        </div>
                        <div className="relative border border-dashed border-white/10 hover:border-brand-red/30 rounded-lg p-4 bg-[#0d0d10] flex flex-col items-center justify-center transition-colors cursor-pointer group">
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setProjImage)}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <Upload size={20} className="text-brand-gray group-hover:text-brand-red mb-1 transition-colors" />
                          <span className="text-[10px] font-mono text-brand-gray group-hover:text-white transition-colors uppercase">
                            {projImage ? "✓ Image File Loaded" : "Upload Local Image"}
                          </span>
                        </div>
                      </div>
                      {projImage && (
                        <div className="mt-3 flex items-center gap-3 bg-[#0d0d10] p-2 rounded border border-white/5 w-fit">
                          <img src={projImage} alt="Preview" className="w-12 h-12 object-cover rounded border border-white/10" referrerPolicy="no-referrer" />
                          <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-mono text-emerald-400">IMAGE BUFFER INJECTED</span>
                            <button 
                              type="button" 
                              onClick={() => setProjImage("")} 
                              className="text-[9px] font-mono text-brand-red text-left uppercase font-bold hover:underline"
                            >
                              [Remove Image]
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button 
                        type="button"
                        onClick={() => {
                          setIsAddingProject(false);
                          setEditingProject(null);
                        }}
                        className="px-4 py-2 border border-[#202027] text-[#a1a1aa] rounded-lg text-xs font-mono tracking-wider cursor-pointer hover:bg-white/5"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-6 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        Save Project Listing
                      </button>
                    </div>
                  </form>
                )}

                {/* Table output matching elegant design */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs divide-y divide-white/5">
                    <thead>
                      <tr className="text-brand-gray text-[10px] uppercase tracking-widest">
                        <th className="py-3 px-4">Name</th>
                        <th className="py-3 px-4">Category</th>
                        <th className="py-3 px-4">Metric</th>
                        <th className="py-3 px-4">Status</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {projects.map((proj) => (
                        <tr key={proj.id} className="hover:bg-white/1 transition-all">
                          <td className="py-4 px-4 font-sans font-bold text-[#eee]">{proj.name}</td>
                          <td className="py-4 px-4 text-brand-gray">{proj.category}</td>
                          <td className="py-4 px-4 font-mono text-emerald-400">{proj.metrics || "—"}</td>
                          <td className="py-4 px-4">
                            <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase ${
                              proj.status === "Completed" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" :
                              proj.status === "Optimizing" ? "bg-amber-500/10 text-amber-500 border border-amber-500/25" :
                              "bg-indigo-500/10 text-indigo-400 border border-indigo-500/25"
                            }`}>
                              {proj.status}
                            </span>
                          </td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex justify-end gap-2.5">
                              <button
                                onClick={() => {
                                  setEditingProject(proj);
                                  setIsAddingProject(false);
                                  setProjName(proj.name);
                                  setProjDesc(proj.description);
                                  setProjCategory(proj.category);
                                  setProjTags(proj.tags.join(", "));
                                  setProjMetrics(proj.metrics || "");
                                  setProjImage(proj.image || "");
                                  setProjStatus(proj.status);
                                }}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 hover:text-white text-brand-gray transition-colors cursor-pointer border border-white/5"
                                title="Edit Listing"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteProject(proj.id)}
                                className="p-1.5 rounded bg-brand-red/10 border border-brand-red/30 hover:bg-brand-red hover:text-white text-brand-red transition-all cursor-pointer"
                                title="Delete Listing"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* AUTOMATIONS GALLERY MANAGER */}
            {activeTab === "automations" && (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest text-white">
                      AUTOMATION GALLERY MANAGER
                    </h2>
                    <p className="text-xs text-brand-gray font-mono mt-1">Configure and release custom operational agent systems live.</p>
                  </div>
                  {!isAddingAutomation && !editingAutomation && (
                    <button
                      onClick={() => {
                        resetAutomationForm();
                        setIsAddingAutomation(true);
                      }}
                      className="px-4 py-2 bg-brand-red text-white font-mono text-xs font-bold tracking-wider uppercase rounded-xl flex items-center gap-1.5 shadow-lg shadow-brand-red/20 transition-all cursor-pointer hover:bg-[#c92727]"
                    >
                      <Plus size={14} /> Add Automation
                    </button>
                  )}
                </div>

                {/* Automation Form Editor Block */}
                {(isAddingAutomation || editingAutomation) && (
                  <form onSubmit={handleAutomationSubmit} className="p-5 bg-[#111116] border border-white/10 rounded-xl space-y-4">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                      {isAddingAutomation ? "Create New Automation Artifact" : "Modify Automation Artifact"}
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Automation Title</label>
                        <input 
                          type="text" 
                          value={autoTitle} 
                          required
                          onChange={(e) => setAutoTitle(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="e.g. AI Lead Enrichment & CRM Syncer"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Success/Performance Metric</label>
                        <input 
                          type="text" 
                          value={autoMetrics} 
                          required
                          onChange={(e) => setAutoMetrics(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="e.g. saves 15 hrs/week • B2B Sales"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">System Description</label>
                      <textarea 
                        value={autoDesc} 
                        required
                        onChange={(e) => setAutoDesc(e.target.value)} 
                        rows={3}
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red resize-none"
                        placeholder="Detail the operational workflow, scope of execution, and dynamic logic paths..."
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Core Operations Use-Case</label>
                        <input 
                          type="text" 
                          value={autoUseCase} 
                          required
                          onChange={(e) => setAutoUseCase(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="e.g. Customer Support Orchestration"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Tools & Platforms (comma-separated)</label>
                        <input 
                          type="text" 
                          value={autoTools} 
                          required
                          onChange={(e) => setAutoTools(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                          placeholder="Make.com, HubSpot, Gemini"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Key System Highlights (comma-separated bullet points)</label>
                      <input 
                        type="text" 
                        value={autoHighlights} 
                        required
                        onChange={(e) => setAutoHighlights(e.target.value)} 
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        placeholder="Inbound form webhooks, pinecone embeddings routing, alert threads"
                      />
                    </div>

                    {/* Image URL & File Uploader Block */}
                    <div className="pt-2 border-t border-white/5">
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-2">Automation Illustration / Schematic Image</label>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <div className="flex flex-col gap-2">
                          <input 
                            type="text" 
                            value={autoImage} 
                            onChange={(e) => setAutoImage(e.target.value)} 
                            className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-xs text-white focus:outline-none focus:border-brand-red font-mono"
                            placeholder="Paste image URL or use uploader on the right..."
                          />
                        </div>
                        <div className="relative border border-dashed border-white/10 hover:border-brand-red/30 rounded-lg p-4 bg-[#0d0d10] flex flex-col items-center justify-center transition-colors cursor-pointer group">
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => handleFileChange(e, setAutoImage)}
                            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                          />
                          <Upload size={20} className="text-brand-gray group-hover:text-brand-red mb-1 transition-colors" />
                          <span className="text-[10px] font-mono text-brand-gray group-hover:text-white transition-colors uppercase">
                            {autoImage ? "✓ Image File Loaded" : "Upload Local Image"}
                          </span>
                        </div>
                      </div>
                      {autoImage && (
                        <div className="mt-3 flex items-center gap-3 bg-[#0d0d10] p-2 rounded border border-white/5 w-fit">
                          <img src={autoImage} alt="Preview" className="w-12 h-12 object-cover rounded border border-white/10" referrerPolicy="no-referrer" />
                          <div className="flex flex-col gap-1">
                            <span className="text-[9px] font-mono text-emerald-400">SCHEMATIC LOADED</span>
                            <button 
                              type="button" 
                              onClick={() => setAutoImage("")} 
                              className="text-[9px] font-mono text-brand-red text-left uppercase font-bold hover:underline"
                            >
                              [Remove Image]
                            </button>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button 
                        type="button"
                        onClick={() => {
                          setIsAddingAutomation(false);
                          setEditingAutomation(null);
                        }}
                        className="px-4 py-2 border border-[#202027] text-[#a1a1aa] rounded-lg text-xs font-mono tracking-wider cursor-pointer hover:bg-white/5"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-6 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        Save Automation Item
                      </button>
                    </div>
                  </form>
                )}

                {/* Table containing current automations list */}
                <div className="overflow-x-auto">
                  <table className="w-full text-left font-mono text-xs divide-y divide-white/5 font-sans">
                    <thead>
                      <tr className="text-brand-gray text-[10px] uppercase font-mono tracking-widest border-b border-white/5">
                        <th className="py-3 px-4">Title</th>
                        <th className="py-3 px-4">Use Case</th>
                        <th className="py-3 px-4">Performance Metric</th>
                        <th className="py-3 px-4 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {automations.map((item) => (
                        <tr key={item.id} className="hover:bg-white/1 transition-all">
                          <td className="py-4 px-4 font-bold text-[#eee] font-sans">
                            <div className="flex items-center gap-3">
                              {item.image && (
                                <img src={item.image} alt="" className="w-8 h-8 rounded object-cover border border-white/5 shrink-0" referrerPolicy="no-referrer" />
                              )}
                              <span>{item.title}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-brand-gray">{item.useCase || "—"}</td>
                          <td className="py-4 px-4 text-emerald-400 font-mono font-medium">{item.metrics || "—"}</td>
                          <td className="py-4 px-4 text-right">
                            <div className="flex justify-end gap-2.5">
                              <button
                                onClick={() => {
                                  setEditingAutomation(item);
                                  setIsAddingAutomation(false);
                                  setAutoTitle(item.title);
                                  setAutoDesc(item.description);
                                  setAutoImage(item.image);
                                  setAutoTools(item.tools.join(", "));
                                  setAutoMetrics(item.metrics);
                                  setAutoUseCase(item.useCase);
                                  setAutoHighlights(item.highlights.join(", "));
                                }}
                                className="p-1.5 rounded bg-white/5 hover:bg-white/10 hover:text-white text-brand-gray transition-colors border border-white/5 cursor-pointer animate-none"
                                title="Edit Automation"
                              >
                                <Edit size={14} />
                              </button>
                              <button
                                onClick={() => handleDeleteAutomation(item.id)}
                                className="p-1.5 rounded bg-brand-red/10 border border-brand-red/30 hover:bg-brand-red hover:text-white text-brand-red transition-all cursor-pointer animate-none"
                                title="Delete Automation"
                              >
                                <Trash2 size={14} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* 2.4. TECHNOLOGY STACK CUSTOMIZER */}
            {activeTab === "skills" && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest text-white">
                      TECHNOLOGY STACK CUSTOMIZER
                    </h2>
                    <p className="text-xs text-brand-gray font-mono mt-1">
                      Manage technologies, tools, and platforms on your front-end. Use emojis, image URLs, or favicons as logos!
                    </p>
                  </div>
                  {!isAddingSkill && !editingSkill && (
                    <button
                      onClick={() => {
                        setIsAddingSkill(true);
                        setEditingSkill(null);
                        resetSkillForm();
                      }}
                      className="flex items-center gap-1 bg-brand-red hover:bg-[#c92727] text-white px-4 py-2 rounded-lg text-xs font-bold font-mono tracking-wider transition-colors cursor-pointer"
                    >
                      <Plus size={14} /> Add Technology
                    </button>
                  )}
                </div>

                {(isAddingSkill || editingSkill) && (
                  <form onSubmit={handleSaveSkill} className="p-6 bg-[#111116] border border-white/10 rounded-xl space-y-4">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-widest text-[#eee] flex items-center gap-2">
                      <Plus size={14} className="text-brand-red" />
                      {isAddingSkill ? "Add New Tech/Platform" : `Edit ${skillName}`}
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">
                          Technology/Tool Name *
                        </label>
                        <input 
                          type="text" 
                          value={skillName} 
                          onChange={(e) => setSkillName(e.target.value)} 
                          placeholder="e.g. n8n, Python, vibe coding, Shopify"
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">
                          Logo Badge * (Emoji OR Image URL / Favicon Link)
                        </label>
                        <input 
                          type="text" 
                          value={skillLogo} 
                          onChange={(e) => setSkillLogo(e.target.value)} 
                          placeholder="e.g. 🤖 or https://example.com/logo.png"
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                        <span className="text-[9px] text-[#71717a] font-mono mt-1 block font-sans">
                          Tip: Emojis work instantly! You can also paste an image favicon URL to load full graphic logos dynamically.
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">
                          Styling Palette Class (Tailwind, optional)
                        </label>
                        <input 
                          type="text" 
                          value={skillColor} 
                          onChange={(e) => setSkillColor(e.target.value)} 
                          placeholder="e.g. bg-[#ea3838]/5 hover:border-[#ea3838]/30"
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                        <span className="text-[9px] text-[#71717a] font-mono mt-1 block font-sans">
                          Leave empty to use automatic standard minimal dark glass style.
                        </span>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">
                          Display Sequence (Sorting order, integer)
                        </label>
                        <input 
                          type="number" 
                          value={skillOrder} 
                          onChange={(e) => setSkillOrder(Number(e.target.value))} 
                          placeholder="e.g. 1"
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 justify-end pt-2">
                      <button 
                        type="button"
                        onClick={() => {
                          setIsAddingSkill(false);
                          setEditingSkill(null);
                        }}
                        className="px-4 py-2 border border-[#202027] text-[#a1a1aa] rounded-lg text-xs font-mono tracking-wider cursor-pointer hover:bg-white/5"
                      >
                        Cancel
                      </button>
                      <button 
                        type="submit"
                        className="px-6 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        Save Technology
                      </button>
                    </div>
                  </form>
                )}

                {/* Table list of skills */}
                <div className="p-6 bg-[#0a0a0d] border border-white/5 rounded-2xl">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left font-mono text-xs divide-y divide-white/5">
                      <thead>
                        <tr className="text-brand-gray text-[10px] uppercase font-mono tracking-widest border-b border-white/5">
                          <th className="py-3 px-4">Order</th>
                          <th className="py-3 px-4">Logo</th>
                          <th className="py-3 px-4">Name</th>
                          <th className="py-3 px-4">Custom style</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {skills.map((skill) => {
                          const logoValue = skill.logo || "";
                          const isImg = logoValue.startsWith("http") || logoValue.startsWith("/") || logoValue.includes(".") || logoValue.length > 5;
                          return (
                            <tr key={skill.id} className="hover:bg-white/1 transition-all">
                              <td className="py-3 px-4 font-mono font-bold text-brand-red">{skill.order || 0}</td>
                              <td className="py-3 px-4 text-brand-gray">
                                {isImg ? (
                                  <img 
                                    src={logoValue} 
                                    alt="" 
                                    className="w-6 h-6 object-contain rounded border border-white/10 p-0.5" 
                                    referrerPolicy="no-referrer"
                                    onError={(e) => {
                                      e.currentTarget.style.display = 'none';
                                    }}
                                  />
                                ) : (
                                  <span className="text-lg">{logoValue}</span>
                                )}
                              </td>
                              <td className="py-3 px-4 font-bold text-[#eee] font-sans text-sm">{skill.name}</td>
                              <td className="py-3 px-4 text-[#71717a] font-mono text-[10px] max-w-[200px] truncate">{skill.color || "Automatic Minimalist"}</td>
                              <td className="py-3 px-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  <button
                                    onClick={() => handleEditSkillClick(skill)}
                                    className="p-1.5 rounded bg-white/5 hover:bg-white/10 hover:text-white text-brand-gray transition-colors border border-white/5 cursor-pointer"
                                    title="Edit Technology"
                                  >
                                    <Edit size={14} />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteSkill(skill.id)}
                                    className="p-1.5 rounded bg-brand-red/10 border border-brand-red/30 hover:bg-brand-red bg-opacity-10 hover:text-white text-brand-red transition-all cursor-pointer"
                                    title="Delete Technology"
                                  >
                                    <Trash2 size={14} />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* 2.5. PROVIDED IMAGE REPOSITORY */}
            {activeTab === "images" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest text-white">
                    PROVIDED MEDIA REPOSITORY
                  </h2>
                  <p className="text-xs text-brand-gray font-mono mt-1">
                    Manage high-fidelity automation flowcharts, schemas, and brand assets.
                  </p>
                </div>

                {/* Upload Section */}
                <div className="p-5 bg-[#111116] border border-white/10 rounded-xl space-y-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white flex items-center gap-2">
                    <Plus size={14} className="text-brand-red" />
                    Register / Upload New Image Asset
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Asset Title / Name</label>
                        <input 
                          type="text" 
                          id="new-img-title"
                          placeholder="e.g. Inbound Webhook Parsing Diagram"
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Image URL string</label>
                        <input 
                          type="text" 
                          id="new-img-url"
                          placeholder="Direct storage URL or Base64 string..."
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-xs text-white focus:outline-none focus:border-brand-red font-mono"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col justify-between">
                      <div className="relative border border-dashed border-white/10 hover:border-brand-red/30 rounded-lg p-6 bg-[#0d0d10] flex flex-col items-center justify-center transition-colors cursor-pointer group h-[115px]">
                        <input 
                          type="file" 
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                const urlInput = document.getElementById("new-img-url") as HTMLInputElement;
                                const titleInput = document.getElementById("new-img-title") as HTMLInputElement;
                                if (urlInput) urlInput.value = reader.result as string;
                                if (titleInput && !titleInput.value) {
                                  titleInput.value = file.name.split(".")[0].replace(/[-_]/g, " ");
                                }
                                triggerNotification("Image file loaded locally. Click register to save to Firestore!");
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                        />
                        <Upload size={24} className="text-brand-gray group-hover:text-brand-red mb-1.5 transition-colors" />
                        <span className="text-[10px] font-mono text-brand-gray group-hover:text-white transition-colors uppercase">
                          Upload Local File to Base64
                        </span>
                      </div>

                      <button 
                        type="button"
                        onClick={async () => {
                          const titleInput = document.getElementById("new-img-title") as HTMLInputElement;
                          const urlInput = document.getElementById("new-img-url") as HTMLInputElement;
                          if (!titleInput?.value || !urlInput?.value) {
                            triggerNotification("Please fill in both the Title and Image URL/File.", "error");
                            return;
                          }
                          await addProvidedImage({
                            title: titleInput.value.trim(),
                            url: urlInput.value.trim()
                          });
                          titleInput.value = "";
                          urlInput.value = "";
                          triggerNotification("Image asset successfully registered in Firestore!");
                        }}
                        className="w-full py-2.5 bg-brand-red text-white hover:bg-[#c92727] font-mono text-xs font-bold tracking-widest uppercase rounded-xl transition-all h-[42px] cursor-pointer"
                      >
                        REGISTER ASSET
                      </button>
                    </div>
                  </div>
                </div>

                {/* Library Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {providedImages.map((img) => (
                    <div key={img.id} className="bg-[#09090c] border border-white/5 rounded-xl overflow-hidden relative group hover:border-brand-red/40 transition-all flex flex-col justify-between">
                      <div>
                        {/* Thumbnail */}
                        <div className="aspect-[16/10] bg-[#020203] border-b border-white/5 relative flex items-center justify-center overflow-hidden">
                          <img 
                            src={img.url} 
                            alt={img.title} 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          />
                        </div>

                        {/* Text info */}
                        <div className="p-4 space-y-2">
                          <h4 className="text-xs font-bold text-white uppercase font-sans tracking-wide truncate">{img.title}</h4>
                          <p className="text-[10px] text-brand-gray font-mono break-all line-clamp-2" title={img.url}>
                            {img.url}
                          </p>
                        </div>
                      </div>

                      <div className="p-3 bg-white/1 border-t border-white/5 flex gap-2">
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(img.url);
                            triggerNotification("Image path successfully copied to clipboard!");
                          }}
                          className="flex-1 py-1.5 bg-[#121216] border border-white/5 hover:border-brand-red/30 rounded text-[10px] font-mono font-bold tracking-wider text-brand-gray hover:text-white uppercase transition-all cursor-pointer"
                        >
                          Copy URL
                        </button>
                        <button
                          onClick={async () => {
                            if (window.confirm(`Remove image "${img.title}" from library?`)) {
                              await deleteProvidedImage(img.id);
                              triggerNotification("Image asset deleted.");
                            }
                          }}
                          className="p-1.5 bg-brand-red/10 border border-brand-red/30 hover:bg-brand-red hover:text-white text-brand-red transition-all cursor-pointer rounded"
                          title="Delete Asset"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 3. STATIC CONTENT EDITOR */}
            {activeTab === "content" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest">
                    SYSTEM WORKSPACE CONTENT EDITOR
                  </h2>
                  <p className="text-xs text-brand-gray font-mono mt-1">Direct read-write bindings to Firestore biography data.</p>
                </div>

                <div className="grid grid-cols-1 gap-6">
                  
                  {/* HERO LANDING FORM */}
                  <form onSubmit={handleSaveHero} className="p-5 bg-white/2 border border-white/5 rounded-xl space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp size={16} className="text-brand-red" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        Landing Page (Hero Section)
                      </h3>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Title Name</label>
                      <input 
                        type="text" 
                        value={heroTitle} 
                        onChange={(e) => setHeroTitle(e.target.value)} 
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>
                    
                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Tagline Job Description</label>
                      <input 
                        type="text" 
                        value={heroTagline} 
                        onChange={(e) => setHeroTagline(e.target.value)} 
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Hero Biopic Hook</label>
                      <textarea 
                        value={heroBio} 
                        onChange={(e) => setHeroBio(e.target.value)} 
                        rows={3}
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">
                        Dynamic Technology Focus (Comma-separated list, e.g., Python, vibe coding, Firebase, n8n, Make.com, Automations)
                      </label>
                      <input 
                        type="text" 
                        value={heroTech} 
                        onChange={(e) => setHeroTech(e.target.value)} 
                        placeholder="Python, vibe coding, Firebase, n8n, Make.com, Automations"
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>

                    <div className="flex justify-end pt-1">
                      <button 
                        type="submit"
                        className="px-5 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        SYNC HERO COPY
                      </button>
                    </div>
                  </form>

                  {/* ABOUT BIOGRAPHY FORM */}
                  <form onSubmit={handleSaveAbout} className="p-5 bg-white/2 border border-white/5 rounded-xl space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <User size={16} className="text-brand-red" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        Biography Page (About Section)
                      </h3>
                    </div>

                    <div>
                      <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Heading Title</label>
                      <input 
                        type="text" 
                        value={aboutTitle} 
                        onChange={(e) => setAboutTitle(e.target.value)} 
                        className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Paragraph One</label>
                        <textarea 
                          value={aboutDesc1} 
                          onChange={(e) => setAboutDesc1(e.target.value)} 
                          rows={4}
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red resize-none"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Paragraph Two</label>
                        <textarea 
                          value={aboutDesc2} 
                          onChange={(e) => setAboutDesc2(e.target.value)} 
                          rows={4}
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red resize-none"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button 
                        type="submit"
                        className="px-5 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        SYNC BIOGRAPHY COPY
                      </button>
                    </div>
                  </form>

                  {/* CONNECTING SOCIAL HANDLES */}
                  <form onSubmit={handleSaveSocials} className="p-5 bg-white/2 border border-white/5 rounded-xl space-y-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Settings size={16} className="text-brand-red" />
                      <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                        External Integration Link connections
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">LinkedIn Profile Url</label>
                        <input 
                          type="text" 
                          value={socialLinkedIn} 
                          onChange={(e) => setSocialLinkedIn(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">GitHub Developer Profile Url</label>
                        <input 
                          type="text" 
                          value={socialGithub} 
                          onChange={(e) => setSocialGithub(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Instagram Handle Profile Url</label>
                        <input 
                          type="text" 
                          value={socialInstagram} 
                          onChange={(e) => setSocialInstagram(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Webmail Contact Inbox Address</label>
                        <input 
                          type="email" 
                          value={socialEmail} 
                          onChange={(e) => setSocialEmail(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase font-mono tracking-widest text-[#71717a] block mb-1">Printed CV Document PDF Url</label>
                        <input 
                          type="text" 
                          value={socialCvUrl} 
                          onChange={(e) => setSocialCvUrl(e.target.value)} 
                          className="w-full px-4 py-2.5 bg-[#0d0d10] border border-[#202027] rounded text-sm text-white focus:outline-none focus:border-brand-red"
                        />
                      </div>
                    </div>

                    <div className="flex justify-end pt-1">
                      <button 
                        type="submit"
                        className="px-5 py-2 bg-brand-red text-white rounded-lg text-xs font-bold font-mono tracking-wider cursor-pointer hover:bg-[#c92727]"
                      >
                        SYNC EXTERN_CHANNELS
                      </button>
                    </div>
                  </form>

                </div>
              </div>
            )}

            {/* 4. INBOX CONTACT MESSAGES */}
            {activeTab === "messages" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest">
                    INBOUND CONTACT FORM INBOX
                  </h2>
                  <p className="text-xs text-brand-gray font-mono mt-1">Direct pipeline feedback submitted by visitors.</p>
                </div>

                <div className="space-y-4">
                  {messages.length === 0 ? (
                    <div className="text-center py-12 p-5 bg-white/2 border border-white/5 rounded-xl">
                      <Mail size={32} className="mx-auto text-brand-gray opacity-30 mb-3" />
                      <p className="text-xs text-brand-gray font-mono">NO INBOUND MESSAGES DETECTED IN WEB PORTAL</p>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div key={msg.id} className="p-5 bg-white/2 border border-white/5 rounded-xl space-y-3 relative hover:border-white/10 transition-all">
                        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/5 pb-2.5">
                          <div>
                            <span className="text-xs text-[#eee] font-bold font-sans">{msg.name}</span>
                            <span className="text-[10px] text-brand-gray ml-2 text-indigo-400 font-mono tracking-wider">{msg.email}</span>
                          </div>
                          <span className="text-[9px] font-mono text-brand-gray">{msg.createdAt ? new Date(msg.createdAt).toLocaleString() : "Recently"}</span>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-[10px] font-mono text-brand-gray bg-[#0d0d11]/80 p-2.5 rounded">
                          <div><span className="text-white/40 block">COMPANY</span>{msg.company || "None outlined"}</div>
                          <div><span className="text-white/40 block">SERVICE WANTED</span>{msg.service || "None specified"}</div>
                          <div><span className="text-white/40 block">BUDGET RANGE</span>{msg.budget || "Not defined"}</div>
                        </div>

                        <p className="text-xs leading-relaxed text-[#eee] whitespace-pre-wrap pt-1 font-sans">
                          {msg.message}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* 5. SYSTEM ENGINE LOGS */}
            {activeTab === "logs" && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-md md:text-lg font-bold font-display uppercase tracking-widest">
                    AUTHENTIC ENGINE SYSTEM LOGS
                  </h2>
                  <p className="text-xs text-brand-gray font-mono mt-1">Direct system hooks and operational events loops.</p>
                </div>

                <div className="bg-[#040406] border border-white/10 rounded-xl p-4 font-mono text-[10px] text-brand-gray h-[360px] overflow-y-auto space-y-2.5">
                  <div className="text-emerald-400 border-b border-emerald-500/10 pb-2 flex items-center justify-between">
                    <span>DRAGONIX KERNEL v4.12.0</span>
                    <span className="animate-pulse">● FEED ONLINE</span>
                  </div>

                  <div className="space-y-1.5 leading-relaxed">
                    {systemLogs.map((log) => (
                      <div key={log.id} className="flex gap-2.5">
                        <span className="text-white/20 select-none">[{log.time}]</span>
                        <span className={`font-bold shrink-0 ${
                          log.status === "success" ? "text-emerald-400" :
                          log.status === "warn" ? "text-brand-red animate-pulse" :
                          "text-[#4395ff]"
                        }`}>
                          {log.source}:
                        </span>
                        <span className="text-white/80">{log.event}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </main>

        </div>

      </div>
    </div>
  );
}
