"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { useAI } from "@/lib/useAI";
import type { Truck } from "@/data/trucks";

interface Props {
  truck: Truck;
}

export default function ExplainSpecs({ truck }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const [explanation, setExplanation] = useState<string | null>(null);
  const { loading, error, ask, clearError } = useAI();

  const handleOpen = async () => {
    setIsOpen(true);
    // Only fetch once — cache result in state
    if (explanation) return;
    fetchExplanation();
  };

  const fetchExplanation = async () => {
    clearError();
    const result = await ask({
      mode: "explain-specs",
      truckName: truck.name,
      truckDescription: truck.description,
      specs: truck.specs,
      features: truck.features,
    });
    if (result) setExplanation(result);
  };

  const handleRetry = () => {
    setExplanation(null);
    fetchExplanation();
  };

  const handleClose = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* ── Trigger Button ── */}
      <button
        onClick={handleOpen}
        className="flex items-center gap-2 font-display font-700 text-sm uppercase tracking-widest px-5 py-3 border border-nh-accent/40 text-nh-accent hover:bg-nh-accent/10 hover:border-nh-accent transition-all duration-200 group"
        style={{
          clipPath:
            "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))",
        }}
      >
        <Sparkles
          size={15}
          className="group-hover:rotate-12 transition-transform duration-300"
        />
        Explain Specs with AI
      </button>

      {/* ── Modal Overlay ── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-50 bg-nh-black/80 backdrop-blur-sm"
              onClick={handleClose}
            />

            {/* Panel */}
            <motion.div
              key="panel"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.97 }}
              transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="fixed inset-x-4 bottom-0 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 z-50 w-full md:max-w-xl bg-nh-dark border border-nh-steel/40 overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
                maxHeight: "85vh",
              }}
            >
              {/* Modal header */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-nh-steel/25">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-nh-accent/15 border border-nh-accent/30 flex items-center justify-center">
                    <Sparkles size={14} className="text-nh-accent" />
                  </div>
                  <div>
                    <p className="font-display font-black text-sm uppercase tracking-widest text-nh-white">
                      AI Spec Explainer
                    </p>
                    <p className="font-mono text-xs text-nh-steel">{truck.name}</p>
                  </div>
                </div>
                <button
                  onClick={handleClose}
                  className="text-nh-steel hover:text-nh-white transition-colors p-1"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Modal body */}
              <div className="px-6 py-6 overflow-y-auto" style={{ maxHeight: "60vh" }}>
                {/* Loading state */}
                {loading && !explanation && (
                  <div className="flex flex-col items-center justify-center py-12 gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 border border-nh-accent/30 flex items-center justify-center">
                        <Loader2
                          size={20}
                          className="text-nh-accent animate-spin"
                        />
                      </div>
                      {/* Pulsing ring */}
                      <motion.div
                        className="absolute inset-0 border border-nh-accent/20"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      />
                    </div>
                    <div className="text-center">
                      <p className="font-display font-700 text-sm uppercase tracking-widest text-nh-white mb-1">
                        Analysing Specs
                      </p>
                      <p className="font-mono text-xs text-nh-steel">
                        Gemini is reading the technical data…
                      </p>
                    </div>
                  </div>
                )}

                {/* Error state */}
                {error && !loading && (
                  <div className="flex flex-col items-center gap-4 py-8">
                    <div className="flex items-center gap-3 p-4 bg-red-500/10 border border-red-500/20 w-full">
                      <AlertCircle size={16} className="text-red-400 flex-shrink-0" />
                      <p className="text-red-400 text-sm">{error}</p>
                    </div>
                    <button
                      onClick={handleRetry}
                      className="flex items-center gap-2 font-display font-700 text-xs uppercase tracking-widest text-nh-accent border border-nh-accent/30 px-4 py-2 hover:bg-nh-accent/10 transition-colors"
                    >
                      <RefreshCw size={12} /> Try Again
                    </button>
                  </div>
                )}

                {/* Success: explanation text */}
                {explanation && !loading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    {/* Accent bar */}
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-px flex-1 bg-gradient-to-r from-nh-accent/40 to-transparent" />
                      <span className="font-mono text-xs text-nh-accent uppercase tracking-widest">
                        Plain English Summary
                      </span>
                      <div className="h-px flex-1 bg-gradient-to-l from-nh-accent/40 to-transparent" />
                    </div>

                    <p className="text-nh-light text-sm leading-[1.8] whitespace-pre-line">
                      {explanation}
                    </p>

                    {/* Refresh */}
                    <button
                      onClick={handleRetry}
                      className="mt-6 flex items-center gap-2 font-mono text-xs text-nh-steel hover:text-nh-silver transition-colors"
                    >
                      <RefreshCw size={11} /> Regenerate explanation
                    </button>
                  </motion.div>
                )}
              </div>

              {/* Modal footer */}
              <div className="px-6 py-4 border-t border-nh-steel/20 flex items-center justify-between">
                <p className="font-mono text-xs text-nh-steel">
                  Powered by Google Gemini · For guidance only
                </p>
                <button
                  onClick={handleClose}
                  className="font-display font-700 text-xs uppercase tracking-widest text-nh-silver hover:text-nh-white transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
