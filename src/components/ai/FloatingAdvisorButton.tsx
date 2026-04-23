"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, MessageSquare, ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";

export default function FloatingAdvisorButton() {
  const [isExpanded, setIsExpanded] = useState(false);
  const pathname = usePathname();

  // Don't show on the advisor page itself
  if (pathname === "/advisor") return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3">
      {/* Expanded tooltip / mini CTA */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            className="bg-nh-dark border border-nh-accent/30 p-4 w-64"
            style={{
              clipPath:
                "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))",
            }}
          >
            <div className="flex items-center gap-2 mb-2">
              <MessageSquare size={14} className="text-nh-accent" />
              <p className="font-display font-black text-xs uppercase tracking-widest text-nh-white">
                NH Advisor
              </p>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse ml-auto" />
            </div>
            <p className="font-mono text-xs text-nh-steel mb-3 leading-relaxed">
              Ask about trucks, compare models, or find the right fit for your operation.
            </p>
            <Link
              href="/advisor"
              className="flex items-center gap-2 font-display font-700 text-xs uppercase tracking-widest text-nh-accent hover:gap-3 transition-all duration-200"
            >
              Open Advisor <ArrowRight size={11} />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB button */}
      <motion.button
        onClick={() => setIsExpanded((v) => !v)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-14 h-14 bg-nh-accent flex items-center justify-center text-nh-black shadow-lg"
        style={{
          clipPath:
            "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
        }}
        aria-label="Open AI Advisor"
      >
        <AnimatePresence mode="wait">
          {isExpanded ? (
            <motion.span
              key="x"
              initial={{ opacity: 0, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
              transition={{ duration: 0.2 }}
            >
              <X size={20} />
            </motion.span>
          ) : (
            <motion.span
              key="bot"
              initial={{ opacity: 0, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
              transition={{ duration: 0.2 }}
            >
              <Bot size={20} />
            </motion.span>
          )}
        </AnimatePresence>

        {/* Pulse ring */}
        <motion.span
          className="absolute inset-0 border border-nh-accent/40"
          animate={{ scale: [1, 1.4], opacity: [0.6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
        />
      </motion.button>
    </div>
  );
}
