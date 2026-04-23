"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Bot, ArrowRight, Sparkles } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const exampleQuestions = [
  "Which truck suits long-haul routes above 1,500 km?",
  "Compare NH X90 vs NH H120 for construction",
  "What's the ROI of switching to electric trucks?",
  "Best model for a 10-truck regional fleet?",
];

export default function AIAdvisorTeaser() {
  return (
    <section className="py-24 bg-nh-dark relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-nh-blue/5 blur-[100px] rounded-full" />
      </div>
      <div className="absolute inset-0 grid-lines opacity-20" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: copy */}
          <div>
            <AnimateOnScroll>
              <div className="flex items-center gap-2 mb-5">
                <span className="section-label">— AI-Powered</span>
                <span className="w-1.5 h-1.5 rounded-full bg-nh-accent animate-pulse" />
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.1}>
              <h2
                className="font-display font-black uppercase text-nh-white leading-none mb-5"
                style={{ fontSize: "clamp(36px, 5vw, 68px)" }}
              >
                Not Sure
                <br />
                <span className="gradient-text">Which Truck?</span>
              </h2>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.2}>
              <p className="text-nh-silver leading-relaxed mb-8 max-w-sm">
                Our AI Truck Advisor knows the entire NordicHaul range inside out.
                Ask it anything — routes, payloads, electric vs diesel, fleet size.
                Get an expert answer in seconds.
              </p>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.3}>
              <Link href="/advisor" className="btn-primary">
                Talk to AI Advisor <ArrowRight size={16} />
              </Link>
            </AnimateOnScroll>
          </div>

          {/* Right: mock chat preview */}
          <AnimateOnScroll delay={0.2} direction="right">
            <div
              className="bg-nh-black border border-nh-steel/30 overflow-hidden"
              style={{
                clipPath:
                  "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
              }}
            >
              {/* Mock chat header */}
              <div className="flex items-center gap-3 px-5 py-4 border-b border-nh-steel/25 bg-nh-dark">
                <div className="relative">
                  <div className="w-8 h-8 bg-nh-accent/15 border border-nh-accent/40 flex items-center justify-center">
                    <Bot size={15} className="text-nh-accent" />
                  </div>
                  <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-400 border border-nh-dark" />
                </div>
                <div>
                  <p className="font-display font-700 text-xs uppercase tracking-widest text-nh-white">
                    NH Advisor
                  </p>
                  <p className="font-mono text-xs text-nh-steel">Online · Powered by Gemini</p>
                </div>
              </div>

              {/* Mock messages */}
              <div className="p-5 space-y-4">
                {/* Assistant greeting */}
                <div className="flex gap-3">
                  <div className="w-6 h-6 flex-shrink-0 bg-nh-accent/10 border border-nh-accent/30 flex items-center justify-center">
                    <Bot size={11} className="text-nh-accent" />
                  </div>
                  <div className="bg-nh-gray border border-nh-steel/30 px-4 py-3 text-nh-light text-xs leading-relaxed max-w-[85%]"
                    style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
                  >
                    Hello! I&apos;m your NordicHaul advisor. Which truck can I help you find today?
                  </div>
                </div>

                {/* Example questions as clickable chips */}
                <div className="pl-9 space-y-2">
                  <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mb-2">
                    Try asking:
                  </p>
                  {exampleQuestions.map((q, i) => (
                    <motion.div
                      key={q}
                      initial={{ opacity: 0, x: 10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.08 }}
                    >
                      <Link
                        href={`/advisor`}
                        className="flex items-center gap-2 text-xs text-nh-silver border border-nh-steel/30 px-3 py-2 hover:border-nh-accent/50 hover:text-nh-white transition-all duration-200 group w-full text-left"
                      >
                        <Sparkles size={10} className="text-nh-accent flex-shrink-0 group-hover:rotate-12 transition-transform" />
                        {q}
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Mock input bar */}
              <div className="px-5 pb-5 pt-2 bg-nh-dark border-t border-nh-steel/20">
                <div className="flex gap-2 items-center opacity-60">
                  <div className="flex-1 bg-nh-gray border border-nh-steel/30 px-4 py-2.5 text-xs text-nh-steel font-mono">
                    Ask about trucks…
                  </div>
                  <div className="w-9 h-9 bg-nh-accent/40 flex items-center justify-center flex-shrink-0">
                    <ArrowRight size={14} className="text-nh-black" />
                  </div>
                </div>
              </div>
            </div>
          </AnimateOnScroll>

        </div>
      </div>
    </section>
  );
}
