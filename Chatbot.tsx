import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Sparkles, User, RefreshCw } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content: "Hi there! I am Dragonix, Zain's AI Intelligence assistant. 🤖\n\nI can help you explore Zain's skills, talk about his n8n & multi-agent automation projects, or guide you to download his printed CV. What would you like to know?",
  },
];

const SUGGESTIONS = [
  "What are your top automation skills?",
  "Tell me about the AI Inbox Manager project.",
  "How can I contact or hire you?",
  "Tell me about your freelance experience.",
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem("zain_portfolio_chat");
    return saved ? JSON.parse(saved) : INITIAL_MESSAGES;
  });
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Save conversation history locally
  useEffect(() => {
    localStorage.setItem("zain_portfolio_chat", JSON.stringify(messages));
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);
    setIsTyping(true);

    try {
      const chatHistory = [...messages, userMsg];
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: chatHistory }),
      });

      if (!response.ok) {
        let errorMsg = "";
        try {
          const errData = await response.json();
          errorMsg = errData.error || errData.message || "";
        } catch (_) {}
        throw new Error(errorMsg || "Chat request failed.");
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error("Could not initialize response stream reader in your browser environment.");
      }

      const decoder = new TextDecoder("utf-8");
      let done = false;
      let botContent = "";

      // Add a placeholder message for the assistant that we will update live
      setMessages((prev) => [...prev, { role: "assistant", content: "" }]);
      setIsTyping(false);

      let buffer = "";
      while (!done) {
        const { value, done: doneReading } = await reader.read();
        done = doneReading;
        if (value) {
          buffer += decoder.decode(value, { stream: !done });
          const lines = buffer.split("\n");
          // Hold the trailing potential partial string in the buffer 
          buffer = lines.pop() || "";

          for (const line of lines) {
            const cleanLine = line.trim();
            if (!cleanLine.startsWith("data: ")) continue;
            
            const rawData = cleanLine.slice(6);
            if (rawData === "[DONE]") {
              done = true;
              break;
            }

            try {
              const parsed = JSON.parse(rawData);
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                botContent += parsed.text;
                // Live update the last assistant message
                setMessages((prev) => {
                  const updated = [...prev];
                  if (updated.length > 0) {
                    updated[updated.length - 1] = {
                      role: "assistant",
                      content: botContent,
                    };
                  }
                  return updated;
                });
              }
            } catch (err) {
              console.error("SSE JSON parsing error:", err, cleanLine);
            }
          }
        }
      }
    } catch (error: any) {
      console.error("Chat error:", error);
      const detailedError = error.message ? `: ${error.message}` : "";
      
      // If we already added the assistant placeholder message and failed midway, update it.
      // Otherwise, add a new one.
      setMessages((prev) => {
        const updated = [...prev];
        const lastMsgObj = updated[updated.length - 1];
        
        const errorText = `⚠️ I'm having trouble reaching Zain's AI server right now${detailedError}. If the issue persists, feel free to drop him a line directly at **dragonixassets@gmail.com**!`;
        
        if (lastMsgObj && lastMsgObj.role === "assistant" && lastMsgObj.content === "") {
          updated[updated.length - 1] = {
            role: "assistant",
            content: errorText,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              role: "assistant",
              content: errorText,
            },
          ];
        }
      });
    } finally {
      setIsLoading(false);
      setIsTyping(false);
    }
  };

  const handleReset = () => {
    setShowConfirmReset(true);
  };

  return (
    <div className="fixed sm:bottom-6 sm:right-6 bottom-4 right-4 z-50 select-none print:hidden flex flex-col items-end max-w-[calc(100vw-32px)]">
      {/* Mini Floating Button */}
      {!isOpen && (
        <button
          id="chat-toggle-btn"
          onClick={() => setIsOpen(true)}
          className="relative group p-4 bg-[#0d0d10] hover:bg-[#15151b] border border-brand-red/30 hover:border-brand-red text-white rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center transform hover:scale-105 active:scale-95 cursor-pointer anim-neon-pulse"
          aria-label="Ask AI Assistant"
        >
          <div className="absolute -top-1 -right-1 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-red opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-red"></span>
          </div>
          <MessageSquare className="w-6 h-6 group-hover:rotate-6 transition-transform text-white group-hover:text-brand-red" />
        </button>
      )}

      {/* Expanded Chat Dialog Box */}
      {isOpen && (
        <div
          id="chat-dialog-panel"
          className="w-[calc(100vw-32px)] sm:w-[380px] h-[75vh] sm:h-[520px] bg-[#0c0c0f] border border-white/10 rounded-2xl shadow-[0_12px_40px_rgba(0,0,0,0.6)] flex flex-col overflow-hidden relative"
        >
          {showConfirmReset && (
            <div className="absolute inset-0 bg-black/90 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in">
              <div className="bg-[#111115] border border-white/10 p-5 rounded-2xl max-w-[90%] shadow-2xl flex flex-col items-center">
                <div className="w-12 h-12 rounded-full bg-[#ea3838]/10 border border-[#ea3838]/30 flex items-center justify-center mb-4">
                  <RefreshCw className="w-5 h-5 text-[#ea3838]" />
                </div>
                <h5 className="text-xs font-bold text-white mb-2 uppercase font-mono tracking-wider">Reset Conversation?</h5>
                <p className="text-[11px] text-white/60 mb-5 leading-relaxed max-w-[240px]">
                  This will permanently clear all your current chat history with Dragonix.
                </p>
                <div className="flex gap-2.5 w-full">
                  <button
                    type="button"
                    onClick={() => setShowConfirmReset(false)}
                    className="flex-1 px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-lg text-[10px] font-semibold cursor-pointer transition-colors uppercase font-mono tracking-wider"
                  >
                    Keep Chat
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMessages(INITIAL_MESSAGES);
                      setShowConfirmReset(false);
                    }}
                    className="flex-1 px-3 py-2 bg-[#ea3838] hover:bg-[#c92727] text-white rounded-lg text-[10px] font-semibold cursor-pointer transition-colors shadow-[0_4px_12px_rgba(234,56,56,0.3)] uppercase font-mono tracking-wider"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Header Panel */}
          <div className="p-4 bg-[#111115] border-b border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full bg-black/60 border border-brand-red/30 flex items-center justify-center">
                <Bot className="w-5 h-5 text-[#ea3838]" />
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border border-[#0c0c0f]" />
              </div>
              <div className="text-left">
                <h4 className="text-xs font-bold font-display tracking-wider text-white flex items-center gap-1.5 uppercase">
                  DRAGONIX
                  <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                </h4>
                <p className="text-[10px] font-mono text-white/50 tracking-wide uppercase">
                  Active &bull; Guide Bot
                </p>
              </div>
            </div>
 
            <div className="flex items-center gap-2">
              <button
                onClick={handleReset}
                className="py-1 px-2.5 rounded bg-white/5 border border-white/10 hover:border-[#ea3838]/50 text-white/70 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider font-semibold shadow-inner"
                title="Reset conversation"
              >
                <RefreshCw className="w-3 h-3 text-[#ea3838]" />
                <span>Reset</span>
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 px-1.5 rounded text-white/50 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
                aria-label="Close Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
            {messages.map((m, index) => (
              <div
                key={index}
                className={`flex gap-2 w-full ${
                  m.role === "user" ? "flex-row-reverse text-right" : "flex-row text-left"
                }`}
              >
                {/* Avatar Icon */}
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border uppercase text-[9px] font-mono font-bold ${
                    m.role === "user"
                      ? "bg-brand-red/10 border-brand-red/40 text-brand-red"
                      : "bg-white/5 border-white/10 text-white"
                  }`}
                >
                  {m.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>

                {/* Bubble content */}
                <div
                  className={`p-3 rounded-2xl max-w-[80%] break-words whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#ea3838] text-white rounded-tr-none"
                      : "bg-[#15151c] text-white/90 border border-white/5 rounded-tl-none leading-relaxed"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {/* Simulated AI Typing Loop */}
            {isTyping && (
              <div className="flex gap-2 text-left">
                <div className="w-7 h-7 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 text-white/45" />
                </div>
                <div className="p-3 bg-[#15151c] border border-white/5 rounded-2xl rounded-tl-none flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-red animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions bubble */}
          {messages.length === 1 && (
            <div className="p-3 pb-0 bg-transparent flex flex-col gap-1.5 select-none text-left">
              <span className="text-[9px] font-mono font-bold text-white/40 uppercase pl-1 tracking-wider">
                💡 Quick Questions:
              </span>
              <div className="flex flex-wrap gap-1">
                {SUGGESTIONS.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(s)}
                    className="text-[10px] bg-white/5 hover:bg-brand-red/10 text-white/70 hover:text-white border border-white/15 hover:border-brand-red/45 transition-all duration-200 px-2 py-1 rounded-md text-left truncate max-w-full cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input Panel Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(input);
            }}
            className="p-3 bg-[#111115] border-t border-white/5 flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Zain's skills, projects..."
              disabled={isLoading}
              className="flex-1 bg-black/40 text-white text-xs px-3.5 py-2.5 rounded-lg border border-white/10 focus:border-brand-red transition-all duration-200 placeholder-white/30 outline-none"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="p-2.5 bg-[#ea3838] hover:bg-[#c92727] text-white rounded-lg transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-[#ea3838]"
              aria-label="Send Message"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
