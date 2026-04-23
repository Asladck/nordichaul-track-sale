"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, AlertCircle, RotateCcw, X } from "lucide-react";
import { useAI } from "@/lib/useAI";
import type { ChatMessage } from "@/lib/ai-types";
import clsx from "clsx";

// ─── Preset prompts ───────────────────────────────────────────────────────────

const PRESET_PROMPTS = [
  "Which truck is best for long haul?",
  "Compare NH X90 vs NH H120",
  "Best truck for city delivery?",
  "Tell me about the electric range",
  "What's the most fuel-efficient model?",
];

// ─── Unique ID helper ─────────────────────────────────────────────────────────

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// ─── Typing animation dots ────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 px-4 py-3">
      {[0, 1, 2].map((i) => (
        <motion.span
          key={i}
          className="w-1.5 h-1.5 rounded-full bg-nh-accent"
          animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
        />
      ))}
    </div>
  );
}

// ─── Single message bubble ────────────────────────────────────────────────────

function MessageBubble({ msg }: { msg: ChatMessage }) {
  const isUser = msg.role === "user";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={clsx("flex gap-3", isUser ? "flex-row-reverse" : "flex-row")}
    >
      {/* Avatar */}
      <div
        className={clsx(
          "flex-shrink-0 w-7 h-7 flex items-center justify-center border",
          isUser
            ? "border-nh-steel/50 bg-nh-mid text-nh-silver"
            : "border-nh-accent/40 bg-nh-accent/10 text-nh-accent"
        )}
        style={{
          clipPath:
            "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))",
        }}
      >
        {isUser ? <User size={13} /> : <Bot size={13} />}
      </div>

      {/* Bubble */}
      <div
        className={clsx(
          "max-w-[82%] px-4 py-3 text-sm leading-relaxed",
          isUser
            ? "bg-nh-blue/20 text-nh-white border border-nh-blue/25 ml-auto"
            : "bg-nh-gray border border-nh-steel/30 text-nh-light"
        )}
        style={{
          clipPath: isUser
            ? "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)"
            : "polygon(0 0, 100% 0, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
        }}
      >
        {msg.content}
      </div>
    </motion.div>
  );
}

// ─── Main Chat Component ──────────────────────────────────────────────────────

export default function AIChatAdvisor() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm your NordicHaul truck advisor. Ask me anything — which model fits your operation, how trucks compare, or what our electric range offers. How can I help?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showPresets, setShowPresets] = useState(true);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const { ask, error, clearError } = useAI();

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = useCallback(
    async (text: string) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      clearError();
      setShowPresets(false);
      setInput("");

      const userMsg: ChatMessage = { id: uid(), role: "user", content: trimmed };
      const newMessages = [...messages, userMsg];
      setMessages(newMessages);
      setIsTyping(true);

      const response = await ask({
        mode: "chat",
        // Only send last 10 messages to keep context window lean
        messages: newMessages.slice(-10),
      });

      setIsTyping(false);

      if (response) {
        setMessages((prev) => [
          ...prev,
          { id: uid(), role: "assistant", content: response },
        ]);
      }
    },
    [messages, ask, clearError]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  const resetChat = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        content:
          "Hello! I'm your NordicHaul truck advisor. Ask me anything — which model fits your operation, how trucks compare, or what our electric range offers. How can I help?",
      },
    ]);
    setInput("");
    setShowPresets(true);
    clearError();
  };

  return (
    <div className="flex flex-col h-full bg-nh-black">
      {/* ── Header ── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-nh-steel/25 bg-nh-dark flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-8 h-8 bg-nh-accent/15 border border-nh-accent/40 flex items-center justify-center">
              <Bot size={16} className="text-nh-accent" />
            </div>
            {/* Online dot */}
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-nh-dark" />
          </div>
          <div>
            <p className="font-display font-700 text-sm uppercase tracking-widest text-nh-white">
              NH Advisor
            </p>
            <p className="font-mono text-xs text-nh-steel">AI-powered · Always available</p>
          </div>
        </div>
        <button
          onClick={resetChat}
          title="Reset conversation"
          className="p-2 text-nh-steel hover:text-nh-silver transition-colors"
        >
          <RotateCcw size={15} />
        </button>
      </div>

      {/* ── Messages ── */}
      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5 scrollbar-thin">
        {messages.map((msg) => (
          <MessageBubble key={msg.id} msg={msg} />
        ))}

        {/* Typing indicator */}
        <AnimatePresence>
          {isTyping && (
            <motion.div
              key="typing"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex gap-3"
            >
              <div
                className="w-7 h-7 flex items-center justify-center border border-nh-accent/40 bg-nh-accent/10 text-nh-accent flex-shrink-0"
                style={{
                  clipPath:
                    "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))",
                }}
              >
                <Bot size={13} />
              </div>
              <div className="bg-nh-gray border border-nh-steel/30">
                <TypingIndicator />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Error message */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-3 p-3 bg-red-500/10 border border-red-500/25 text-red-400"
            >
              <AlertCircle size={15} className="flex-shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed flex-1">{error}</p>
              <button onClick={clearError}>
                <X size={13} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div ref={bottomRef} />
      </div>

      {/* ── Preset prompts ── */}
      <AnimatePresence>
        {showPresets && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-5 pb-3 overflow-hidden flex-shrink-0"
          >
            <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mb-2">
              Quick questions
            </p>
            <div className="flex flex-wrap gap-2">
              {PRESET_PROMPTS.map((p) => (
                <button
                  key={p}
                  onClick={() => sendMessage(p)}
                  className="font-mono text-xs px-3 py-1.5 border border-nh-steel/40 text-nh-silver hover:border-nh-accent hover:text-nh-accent transition-all duration-200"
                >
                  {p}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Input bar ── */}
      <div className="px-5 pb-5 flex-shrink-0 border-t border-nh-steel/20 pt-4 bg-nh-dark">
        <div className="flex gap-3 items-end">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask about trucks, specs, use cases..."
            rows={1}
            disabled={isTyping}
            className={clsx(
              "flex-1 bg-nh-gray border border-nh-steel/40 text-nh-white placeholder-nh-steel",
              "text-sm px-4 py-3 resize-none outline-none transition-colors duration-200",
              "focus:border-nh-accent/60 disabled:opacity-50",
              "font-body leading-relaxed"
            )}
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 0 100%)",
              maxHeight: "120px",
            }}
          />
          <button
            onClick={() => sendMessage(input)}
            disabled={!input.trim() || isTyping}
            className={clsx(
              "w-11 h-11 flex items-center justify-center flex-shrink-0 transition-all duration-200",
              input.trim() && !isTyping
                ? "bg-nh-accent text-nh-black hover:bg-nh-blue-bright"
                : "bg-nh-gray text-nh-steel cursor-not-allowed"
            )}
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
            }}
          >
            <Send size={16} />
          </button>
        </div>
        <p className="font-mono text-xs text-nh-steel mt-2 text-right">
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
