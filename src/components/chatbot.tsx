"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bot, Loader2, MessageCircle, Send, User, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const SUGGESTIONS = [
  "What services do you offer?",
  "Tell me about the founders",
  "What are your prices?",
  "Show me your projects",
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Hey! 👋 I\'m GlassBot, your GlassCode assistant. Ask me anything about our services, projects, or pricing!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread] = useState(1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text?: string) => {
    const msg = text || input.trim();
    if (!msg || loading) return;
    setInput("");
    const userMsg: Message = { role: "user", content: msg };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });
      const data = await res.json();
      setMessages(m => [...m, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages(m => [...m, { role: "assistant", content: "Oops! Something went wrong. Try again!" }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-4 md:right-6 z-[200] w-[calc(100vw-2rem)] max-w-sm"
          >
            <div className="flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-black/20 border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-900" style={{ height: 480 }}>

              {/* Header */}
              <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-[#8B00FF] to-[#1E3A73]">
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot size={16} className="text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-white font-bold text-sm leading-none">GlassBot</p>
                  <p className="text-white/70 text-[10px] mt-0.5">GlassCode AI Assistant</p>
                </div>
                <div className="flex items-center gap-1.5 mr-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-white/70 text-[10px]">Online</span>
                </div>
                <button onClick={() => setOpen(false)}
                  className="w-7 h-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <X size={14} className="text-white" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
                {messages.map((m, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                    className={`flex gap-2 ${m.role === "user" ? "flex-row-reverse" : ""}`}>
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                      m.role === "assistant"
                        ? "bg-gradient-to-br from-[#8B00FF] to-[#1E3A73]"
                        : "bg-gray-200 dark:bg-zinc-700"
                    }`}>
                      {m.role === "assistant"
                        ? <Bot size={12} className="text-white" />
                        : <User size={12} className="text-gray-600 dark:text-zinc-300" />}
                    </div>
                    <div className={`max-w-[80%] px-3 py-2 rounded-2xl text-[13px] leading-relaxed ${
                      m.role === "assistant"
                        ? "bg-gray-100 dark:bg-zinc-800 text-gray-800 dark:text-zinc-200 rounded-tl-sm"
                        : "bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] text-white rounded-tr-sm"
                    }`}>
                      {m.content}
                    </div>
                  </motion.div>
                ))}

                {/* Typing indicator */}
                {loading && (
                  <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#8B00FF] to-[#1E3A73] flex items-center justify-center shrink-0">
                      <Bot size={12} className="text-white" />
                    </div>
                    <div className="bg-gray-100 dark:bg-zinc-800 px-4 py-3 rounded-2xl rounded-tl-sm flex items-center gap-1">
                      {[0,1,2].map(i => (
                        <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-[#8B00FF]"
                          animate={{ y: [0, -4, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }} />
                      ))}
                    </div>
                  </motion.div>
                )}
                <div ref={bottomRef} />
              </div>

              {/* Suggestions */}
              {messages.length === 1 && (
                <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                  {SUGGESTIONS.map(s => (
                    <button key={s} onClick={() => send(s)}
                      className="px-2.5 py-1 text-[10px] rounded-full border border-[#8B00FF]/30 bg-[#8B00FF]/5 text-[#8B00FF] hover:bg-[#8B00FF]/10 transition-colors font-semibold">
                      {s}
                    </button>
                  ))}
                </div>
              )}

              {/* Input */}
              <div className="px-3 py-3 border-t border-gray-100 dark:border-zinc-800 flex gap-2">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && send()}
                  placeholder="Ask me anything..."
                  suppressHydrationWarning
                  className="flex-1 text-sm px-3 py-2 rounded-xl bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-[#8B00FF]/50"
                />
                <button onClick={() => send()} disabled={!input.trim() || loading}
                  className="w-9 h-9 rounded-xl bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] flex items-center justify-center disabled:opacity-40 transition-opacity hover:opacity-90">
                  {loading ? <Loader2 size={14} className="text-white animate-spin" /> : <Send size={14} className="text-white" />}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-5 right-4 md:right-6 z-[200] w-14 h-14 rounded-full bg-gradient-to-r from-[#8B00FF] to-[#1E3A73] flex items-center justify-center shadow-lg shadow-[#8B00FF]/30 hover:shadow-[#8B00FF]/50 transition-shadow"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
      >
        <AnimatePresence mode="wait">
          <motion.div key={open ? "x" : "chat"}
            initial={{ rotate: -30, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 30, opacity: 0 }} transition={{ duration: 0.2 }}>
            {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
          </motion.div>
        </AnimatePresence>

        {/* Unread badge */}
        {!open && unread > 0 && (
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 border-2 border-white dark:border-zinc-950 flex items-center justify-center">
            <span className="text-[9px] font-black text-white">{unread}</span>
          </motion.div>
        )}
      </motion.button>
    </>
  );
}