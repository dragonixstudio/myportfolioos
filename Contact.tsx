import React, { useState } from "react";
import { Mail, MapPin, CheckCircle, Send, Github, Linkedin, Twitter, Instagram } from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function Contact() {
  const { addMessage, socialLinks } = usePortfolio();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Identifier signature required";
    if (!formData.email.trim()) {
      newErrors.email = "Webmail address required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Syntactically invalid webmail address";
    }
    if (!formData.subject.trim()) newErrors.subject = "Subject header required";
    if (!formData.message.trim() || formData.message.length < 10) {
      newErrors.message = "Payload message must be at least 10 characters";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate standard webhook transmission delay
    setTimeout(() => {
      addMessage({
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: "", email: "", subject: "", message: "" });

      // Clear success notification alert banner after 15s
      setTimeout(() => {
        setIsSuccess(false);
      }, 15000);
    }, 1500);
  };

  return (
    <section id="contact" className="relative py-20 bg-brand-bg-dark border-t border-[#13131c] select-none">
      <div className="absolute right-[5%] bottom-1/4 w-[250px] h-[250px] rounded-full bg-brand-red/5 blur-[90px] pointer-events-none" />

      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        
        {/* Left Column: Form */}
        <div className="flex flex-col items-start bg-[#08080b]/60 border border-[#1b1b24] rounded-2xl p-6 md:p-10 text-left relative glass-panel">
          <span className="text-[10px] uppercase font-mono tracking-widest text-[#ea3838] mb-3 font-black">
            LET'S CONNECT
          </span>
          <h2 className="text-2xl md:text-3xl font-black font-display text-white mb-2 uppercase">
            Have a project in mind?
          </h2>
          <h3 className="text-xl md:text-2xl font-black font-display text-brand-red mb-3 uppercase">
            Let's build something amazing.
          </h3>
          <p className="text-xs text-[#89899c] font-mono mb-8">
            Send me a message and my automated routing core will flag it for instant appraisal.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 bg-[#0d0d10] border rounded-lg text-sm text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-red/80 transition-colors ${
                    errors.name ? "border-brand-red" : "border-[#202027]"
                  }`}
                />
                {errors.name && <span className="text-[10px] font-mono text-brand-red mt-1 block">{errors.name}</span>}
              </div>

              <div>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isSubmitting}
                  className={`w-full px-4 py-3 bg-[#0d0d10] border rounded-lg text-sm text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-red/80 transition-colors ${
                    errors.email ? "border-brand-red" : "border-[#202027]"
                  }`}
                />
                {errors.email && <span className="text-[10px] font-mono text-brand-red mt-1 block">{errors.email}</span>}
              </div>
            </div>

            <div>
              <input
                type="text"
                name="subject"
                placeholder="Subject Header"
                value={formData.subject}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full px-4 py-2.5 bg-[#0d0d10] border rounded-lg text-sm text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-red/80 transition-colors ${
                  errors.subject ? "border-brand-red" : "border-[#202027]"
                }`}
              />
              {errors.subject && <span className="text-[10px] font-mono text-brand-red mt-1 block">{errors.subject}</span>}
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Detailed Project Payload..."
                rows={4}
                value={formData.message}
                onChange={handleChange}
                disabled={isSubmitting}
                className={`w-full px-4 py-3 bg-[#0d0d10] border rounded-lg text-sm text-white placeholder-brand-gray/50 focus:outline-none focus:border-brand-red/80 transition-colors resize-none ${
                  errors.message ? "border-brand-red" : "border-[#202027]"
                }`}
              />
              {errors.message && <span className="text-[10px] font-mono text-brand-red mt-1 block">{errors.message}</span>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="group relative flex items-center justify-center gap-2 py-3 px-8 bg-brand-red hover:bg-brand-red-dark disabled:bg-neutral-800 disabled:text-neutral-500 rounded-lg text-sm font-bold tracking-wider font-display text-white transition-all w-full md:w-auto overflow-hidden shadow-md cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin inline-block" />
                  <span>DISPATCHING WEBHOOK...</span>
                </>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Success Dialog Modal */}
          {isSuccess && (
            <div className="mt-6 p-4 w-full bg-[#112419] border border-emerald-500/35 rounded-xl flex gap-3 items-center text-left">
              <CheckCircle className="text-emerald-400 shrink-0" size={18} />
              <div className="flex-1">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">MESSAGE SENT SUCCESSFULLY!</h4>
                <p className="text-[11px] font-mono text-[#a1cca8]">
                  Thank you for reaching out. I will get back to you shortly.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Physical indicators */}
        <div className="flex flex-col justify-between items-start text-left bg-[#07070a]/30 border border-[#121217] p-8 rounded-2xl">
          <div className="space-y-6">
            <h3 className="text-xl font-bold font-display text-white mb-2 uppercase">
              Operational Matrix
            </h3>
            
            {/* Availability Pulser */}
            <div className="flex items-center gap-3 p-3.5 bg-[#0e0e13] border border-white/3 rounded-xl max-w-sm">
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-emerald-500 animate-ping opacity-75" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wide">AVAILABLE FOR PROJECTS</h4>
                <p className="text-[10px] font-mono text-brand-gray">Accepting booking queries for Q3-Q4 2026.</p>
              </div>
            </div>

            {/* Inbound Info */}
            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-3 text-brand-gray">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-[#202027] flex items-center justify-center text-brand-red shrink-0">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-white/50 block">WEBMAIL LINK</span>
                  <a href={`mailto:${socialLinks.email}`} className="text-sm font-bold text-white hover:text-brand-red transition-colors">
                    {socialLinks.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 text-brand-gray">
                <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-[#202027] flex items-center justify-center text-brand-red shrink-0">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-white/50 block">PHYSICAL NODE</span>
                  <span className="text-sm font-bold text-white">Pakistan (GMT+5)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social connections */}
          <div className="w-full border-t border-[#14141d] pt-8 mt-8">
            <h4 className="text-[10px] font-mono font-bold tracking-widest text-[#71717a] uppercase mb-4">
              SECURE CHANNELS
            </h4>
            <div className="flex gap-4">
              {[
                { icon: Github, link: socialLinks.github, label: "Github" },
                { icon: Linkedin, link: socialLinks.linkedin, label: "LinkedIn" },
                { icon: Twitter, link: "https://twitter.com", label: "Twitter" },
                { icon: Instagram, link: socialLinks.instagram, label: "Instagram" },
              ].map((social, idx) => {
                const Icon = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.link}
                    target="_blank"
                    rel="noreferrer"
                    className="w-10 h-10 bg-[#0c0c10] border border-[#202027] hover:border-brand-red text-brand-gray hover:text-brand-red rounded-xl flex items-center justify-center transition-all duration-300"
                    title={social.label}
                  >
                    <Icon size={16} className="stroke-[1.5]" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* FOOTER COOLDOWN BRANDING */}
      <div className="w-full max-w-7xl mx-auto px-6 lg:px-12 border-t border-[#151520] pt-10 flex flex-col md:flex-row items-center justify-between text-brand-gray text-xs font-mono gap-4">
        <div className="flex items-center gap-1.5 font-display text-base font-black text-white">
          <span>DRAGONI</span>
          <span 
            onClick={() => {
              window.location.hash = "#admin";
            }}
            title="Core Access"
            className="text-brand-red cursor-pointer select-none hover:brightness-125 hover:scale-105 active:scale-95 transition-all"
          >
            X
          </span>
        </div>
        <p className="text-[11px] select-none">
          &copy; {new Date().getFullYear()} Dragonix (Zain Khan). All rights reserved.<span
            onClick={() => { window.location.hash = "#admin"; }}
            className="cursor-pointer text-[#181822]/40 hover:text-brand-red/50 transition-colors ml-0.5"
            title="Database Console Bypass"
          >.</span>
        </p>
      </div>
    </section>
  );
}
