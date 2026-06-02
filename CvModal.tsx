import React from "react";
import { X, Mail, MapPin, Cpu, Briefcase, FileText, Printer, Award, ExternalLink, Sparkles, BookOpen } from "lucide-react";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CvModal({ isOpen, onClose }: CvModalProps) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/95 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:relative print:block select-text">
      {/* Printable Paper Wrapper Container */}
      <div className="relative w-full max-w-4xl bg-[#09090c] border border-white/10 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh] print:max-h-none print:h-auto print:border-none print:shadow-none print:bg-white print:text-black print:rounded-none">
        
        {/* Top Sticky Header bar */}
        <div className="flex items-center justify-between p-4 md:px-8 border-b border-white/5 bg-[#0b0b0f] print:hidden shrink-0 select-none">
          <div className="flex items-center gap-2">
            <FileText className="text-brand-red animate-pulse" size={16} />
            <span className="text-xs font-mono font-bold text-white tracking-widest uppercase">
              DRAGONIX CORE: SYSTEM_CV.pdf
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-red hover:bg-brand-red-dark text-white text-[11px] font-mono font-bold tracking-wider uppercase rounded-md transition-colors cursor-pointer"
            >
              <Printer size={13} />
              Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:border-brand-red/40 transition-colors cursor-pointer"
            >
              <X size={15} />
            </button>
          </div>
        </div>

        {/* CV Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 text-left print:overflow-visible print:p-0 bg-[#09090c] print:bg-white">
          
          <div className="print:text-black">
            
            {/* Header Area */}
            <div className="border-b border-white/5 pb-6 mb-8 print:border-black/15 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div>
                <h1 className="text-4xl md:text-5xl font-black font-display text-white tracking-tight uppercase leading-none mb-2 print:text-black">
                  ZAIN <span className="text-brand-red print:text-[#111111] print:underline">KHAN</span>
                </h1>
                <p className="text-xs font-mono font-black text-brand-red uppercase tracking-widest mb-3 print:text-black/80">
                  AI Automation Specialist | n8n • Make.com • Zapier • Python • GenAI
                </p>
                
                {/* Contact row */}
                <div className="flex flex-wrap gap-y-2 gap-x-4 text-xs font-mono text-brand-gray/80 print:text-black/80">
                  <a href="mailto:dragonixassets@gmail.com" className="hover:text-brand-red transition-colors flex items-center gap-1">
                    <Mail size={12} className="text-brand-red print:text-black shrink-0" />
                    dragonixassets@gmail.com
                  </a>
                  <span className="text-white/10 print:text-black/20">|</span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} className="text-brand-red print:text-black shrink-0" />
                    Mirpur Khas, Pakistan
                  </span>
                  <span className="text-white/10 print:text-black/20">|</span>
                  <span className="flex items-center gap-1 font-bold text-white/90 print:text-black">
                    dragonix.app
                  </span>
                </div>
              </div>
            </div>

            {/* Profile Summary */}
            <div className="mb-8">
              <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-3 flex items-center gap-2 print:text-black/60 print:border-b print:border-black/10 print:pb-1 select-none">
                <Sparkles size={12} className="text-brand-red print:text-black" />
                PROFESSIONAL SUMMARY
              </h3>
              <p className="text-brand-gray text-xs md:text-sm leading-relaxed max-w-4xl print:text-black/90 font-medium">
                Self-taught AI Automation Specialist with hands-on experience building production-level automation workflows using n8n, Make.com, Zapier, and Python. Skilled in integrating AI models (Gemini, OpenAI, Claude) into real business systems — from webhook-triggered pipelines and CRM automation to AI agents with memory and multi-step Gmail workflows. Built 15+ websites and 10+ automation systems across operations, marketing, lead management, and customer support. Highly analytical, systems-driven, and execution-focused — I don't just plan automations, I ship them.
              </p>
            </div>

            {/* Two Column Layout: Main Details / Right Sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 print:block">
              
              {/* Left Column: Projects & Experience */}
              <div className="lg:col-span-8 space-y-8 print:w-full">
                
                {/* Core Skills & Tools Categories (Grid Layout) */}
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-4 flex items-center gap-2 print:text-black/60 print:border-b print:border-black/10 print:pb-1 select-none">
                    <Cpu size={12} className="text-brand-red print:text-black" />
                    CORE SKILLS &amp; TOOLS
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">Automation</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">n8n • Make.com • Zapier • Power Automate</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">AI &amp; LLM</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">OpenAI API • Claude • Gemini • AI Agents</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">APIs</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">REST API • Webhooks • HTTP • OAuth • Integrations</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">Programming</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">Python • JavaScript (basics) • Code Nodes</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">Data &amp; CRM</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">Google Sheets • Airtable • Notion • CRM Workflows</p>
                    </div>
                    <div className="p-3 rounded-lg bg-white/5 border border-white/5 print:bg-none print:border-none print:p-0">
                      <p className="font-bold text-white mb-1 print:text-black">Web &amp; Design</p>
                      <p className="text-brand-gray/90 print:text-black/80 font-mono">WordPress • HTML/CSS • Landing Pages • Funnels</p>
                    </div>
                  </div>
                </div>

                {/* Automation Projects */}
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-4 flex items-center gap-2 print:text-black/60 print:border-b print:border-black/10 print:pb-1 select-none">
                    <FileText size={12} className="text-brand-red print:text-black" />
                    AUTOMATION PROJECTS
                  </h3>
                  
                  <div className="space-y-6">
                    {/* Project 1 */}
                    <div className="relative pl-5 border-l border-brand-red/30 print:border-black/20">
                      <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-brand-red print:bg-black" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5 gap-1">
                        <h4 className="text-sm font-bold text-white print:text-black">
                          AI Inbox Manager — Multi-Agent Email System <span className="text-xs text-brand-gray/50 print:text-black/50 font-normal">| Personal Build</span>
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red/10 border border-brand-red/25 px-2 py-0.5 rounded print:bg-black/5 print:text-black print:border-black/10">
                          2026
                        </span>
                      </div>
                      <ul className="text-xs text-brand-gray/90 space-y-1 list-disc pl-4 print:text-black leading-relaxed font-sans font-medium">
                        <li>Built production-level Gmail automation in n8n with 5 parallel AI agents — each handles a different email category (support, sales, billing, general, urgent).</li>
                        <li>Integrated Google Gemini with Simple Memory — agents maintain conversation context across sessions.</li>
                        <li>Automated full inbox pipeline: email received → AI classifies → auto-labeled → personalized reply sent via Gmail — zero manual intervention.</li>
                        <li>Tested across 1000+ executions with consistent uptime and reliability.</li>
                      </ul>
                    </div>

                    {/* Project 2 */}
                    <div className="relative pl-5 border-l border-brand-red/30 print:border-black/20">
                      <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-brand-red print:bg-black" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5 gap-1">
                        <h4 className="text-sm font-bold text-white print:text-black">
                          Dental Clinic AI Lead Agent <span className="text-xs text-brand-gray/50 print:text-black/50 font-normal">| Client Project</span>
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red/10 border border-brand-red/25 px-2 py-0.5 rounded print:bg-black/5 print:text-black print:border-black/10">
                          2026
                        </span>
                      </div>
                      <ul className="text-xs text-brand-gray/90 space-y-1 list-disc pl-4 print:text-black leading-relaxed font-sans font-medium">
                        <li>End-to-end pipeline: Lovable landing page → Webhook → Python validation node → Gemini subject line generator → AI Agent → Gmail.</li>
                        <li>Python code node validates lead data (email format check) before passing to AI pipeline — reduces bad data entry.</li>
                        <li>AI agent generates personalized patient responses — reduced manual follow-up to zero.</li>
                        <li>Google Sheets logging for all leads — full CRM visibility for clinic staff.</li>
                      </ul>
                    </div>

                    {/* Project 3 */}
                    <div className="relative pl-5 border-l border-brand-red/30 print:border-black/20">
                      <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-brand-red print:bg-black" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5 gap-1">
                        <h4 className="text-sm font-bold text-white print:text-black">
                          CRM Lead Automation Pipeline <span className="text-xs text-brand-gray/50 print:text-black/50 font-normal">| Freelance</span>
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red/10 border border-brand-red/25 px-2 py-0.5 rounded print:bg-black/5 print:text-black print:border-black/10">
                          2025 - 2026
                        </span>
                      </div>
                      <ul className="text-xs text-brand-gray/90 space-y-1 list-disc pl-4 print:text-black leading-relaxed font-sans font-medium">
                        <li>Webhook-triggered: form submission → validation → CRM entry → email sequence (Day 1, Day 3, Day 7).</li>
                        <li>Lead scoring via If/Switch nodes — hot leads auto-routed to priority pipeline.</li>
                        <li>Telegram notifications for real-time lead alerts to business owner.</li>
                      </ul>
                    </div>

                    {/* Project 4 */}
                    <div className="relative pl-5 border-l border-brand-red/30 print:border-black/20">
                      <div className="absolute -left-[4.5px] top-1.5 w-2 h-2 rounded-full bg-brand-red print:bg-black" />
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-1.5 gap-1">
                        <h4 className="text-sm font-bold text-white print:text-black">
                          WordPress Auto-Publishing Automation <span className="text-xs text-brand-gray/50 print:text-black/50 font-normal">| Freelance</span>
                        </h4>
                        <span className="text-[10px] font-mono font-bold text-brand-red bg-brand-red/10 border border-brand-red/25 px-2 py-0.5 rounded print:bg-black/5 print:text-black print:border-black/10">
                          2025 - 2026
                        </span>
                      </div>
                      <ul className="text-xs text-brand-gray/90 space-y-1 list-disc pl-4 print:text-black leading-relaxed font-sans font-medium">
                        <li>Content input → AI writes full blog post → auto-publishes to WordPress via API.</li>
                        <li>RSS feed monitoring → AI rewrite → multi-platform social posting (Instagram, Facebook, LinkedIn).</li>
                        <li>Reduced client content publishing time from 2 hours to under 5 minutes per post.</li>
                      </ul>
                    </div>
                  </div>
                </div>

              </div>

              {/* Right Column: Work Experience, Certs, and Keywords */}
              <div className="lg:col-span-4 space-y-8 print:w-full print:mt-6">
                
                {/* Work Experience */}
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-4 flex items-center gap-2 print:text-black/60 print:border-b print:border-black/10 print:pb-1 select-none">
                    <Briefcase size={12} className="text-brand-red print:text-black" />
                    WORK HISTORY
                  </h3>
                  
                  <div className="space-y-5">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-bold text-white text-xs print:text-black">AI Automation Specialist</h4>
                        <span className="text-[9px] font-mono text-white/40 shrink-0 print:text-black">Feb 2025 - Pres</span>
                      </div>
                      <p className="text-[10px] font-mono text-brand-red uppercase font-bold tracking-wide mt-0.5 print:text-black">Freelance | Self-Employed</p>
                      <ul className="text-[11px] text-brand-gray/80 space-y-1 mt-1 pl-3 list-disc print:text-black leading-normal font-medium">
                        <li>Designed and deployed 10+ automation workflows using n8n and Make.</li>
                        <li>Integrated APIs into secure business logic structures saving 10+ hrs/week.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-bold text-white text-xs print:text-black">Web Designer</h4>
                        <span className="text-[9px] font-mono text-white/40 shrink-0 print:text-black">Jan 2024 - Feb 2026</span>
                      </div>
                      <p className="text-[10px] font-mono text-brand-red uppercase font-bold tracking-wide mt-0.5 print:text-black">Think Media</p>
                      <ul className="text-[11px] text-brand-gray/80 space-y-1 mt-1 pl-3 list-disc print:text-black leading-normal font-medium">
                        <li>Built 15+ websites with lead validation and automation pipelines.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-bold text-white text-xs print:text-black">Social Media Manager</h4>
                        <span className="text-[9px] font-mono text-white/40 shrink-0 print:text-black">Aug 2021 - Pres</span>
                      </div>
                      <p className="text-[10px] font-mono text-brand-red uppercase font-bold tracking-wide mt-0.5 print:text-black">Freelance</p>
                      <ul className="text-[11px] text-brand-gray/80 space-y-1 mt-1 pl-3 list-disc print:text-black leading-normal font-medium">
                        <li>Managed social posting schedules, saving 10+ hrs/week per client.</li>
                      </ul>
                    </div>

                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h4 className="font-bold text-white text-xs print:text-black">Junior Accountant</h4>
                        <span className="text-[9px] font-mono text-white/40 shrink-0 print:text-black">Nov 2025 - Feb 2026</span>
                      </div>
                      <p className="text-[10px] font-mono text-brand-red uppercase font-bold tracking-wide mt-0.5 print:text-black">KALSON PLAST</p>
                      <ul className="text-[11px] text-brand-gray/80 space-y-1 mt-1 pl-3 list-disc print:text-black leading-normal font-medium">
                        <li>Optimized accounting workflows with robust spreadsheet automation tools.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-3 flex items-center gap-1.5 print:text-black print:border-b print:pb-1 select-none">
                    <Award size={12} className="text-brand-red print:text-black" />
                    CERTIFICATIONS
                  </h3>
                  <div className="space-y-2.5 text-xs text-brand-gray/90 print:text-black font-medium leading-relaxed">
                    <div>
                      <p className="font-bold text-white print:text-black">Career Essentials in Generative AI</p>
                      <p className="text-[10px] font-mono text-brand-red print:text-black">Microsoft x LinkedIn • 2024</p>
                    </div>
                    <div>
                      <p className="font-bold text-white print:text-black">Introduction to Prompt Engineering</p>
                      <p className="text-[10px] font-mono text-brand-red print:text-black">Simplilearn • 2024</p>
                    </div>
                    <div>
                      <p className="font-bold text-white print:text-black">WordPress Development</p>
                      <p className="text-[10px] font-mono text-brand-red print:text-black">Coursera • 2024</p>
                    </div>
                    <div>
                      <p className="font-bold text-white print:text-black">Design &amp; Visual Communications</p>
                      <p className="text-[10px] font-mono text-brand-red print:text-black">Coursera • 2024</p>
                    </div>
                  </div>
                </div>

                {/* Technical Keywords (Continuous inline list as requested) */}
                <div>
                  <h3 className="text-xs font-mono font-bold tracking-[0.2em] text-white/50 uppercase mb-3 flex items-center gap-1.5 print:text-black print:border-b print:pb-1 select-none">
                    <BookOpen size={12} className="text-brand-red print:text-black" />
                    SYSTEM LOGS &amp; KEYWORDS
                  </h3>
                  <p className="text-[10px] font-mono text-brand-gray/70 leading-relaxed print:text-black/70 bg-white/5 p-3 rounded-lg border border-white/5 print:bg-none print:border-none print:p-0">
                    n8n • Make.com • Zapier • Power Automate • Python • JavaScript • OpenAI API • Anthropic API • Claude • Gemini • ChatGPT • REST API • Webhooks • API Integration • CRM Automation • Lead Management • Workflow Automation • AI Agents • Prompt Engineering • Google Sheets • Airtable • Notion • WordPress • Data Scraping • Email Automation • Process Automation • Business Process Optimization • No-Code • Low-Code • MCP • GenAI • LLM • AI Integration • Operational Efficiency • SOPs • Documentation • Scalable Automation
                  </p>
                </div>

              </div>

            </div>

            {/* Print Footer Watermark */}
            <div className="mt-12 pt-6 border-t border-white/5 text-center text-[10px] font-mono text-white/30 print:text-black/50 print:border-black/10 print:mt-10 print:pt-4 select-none">
              SECURE DRAGONIX PORTFOLIO DATABASE COMPILER • AUTOMATION SYSTEMS SYNCED • PORT 3000
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
