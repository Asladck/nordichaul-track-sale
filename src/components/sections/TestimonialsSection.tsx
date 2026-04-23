"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const testimonials = [
  {
    quote:
      "Switching our entire fleet to NordicHaul was the best operational decision we've made in a decade. Fuel costs down 12%, driver satisfaction through the roof.",
    name: "Lars Eriksson",
    role: "Fleet Director",
    company: "ScandiFreight AB",
    country: "Sweden",
  },
  {
    quote:
      "The NH X90 handles our 2,000 km overnight runs like nothing else on the market. I've driven every major brand — this is on another level.",
    name: "Katarina Mäkinen",
    role: "Senior Long-Haul Driver",
    company: "Arctic Transport OY",
    country: "Finland",
  },
  {
    quote:
      "We transitioned 40 trucks to the E50 Electric for our urban distribution. Zero breakdowns in 14 months. The ROI was faster than projected.",
    name: "Björn Haugen",
    role: "Operations Manager",
    company: "Oslo City Logistics",
    country: "Norway",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  return (
    <section className="py-28 bg-nh-dark relative overflow-hidden">
      <div className="absolute inset-0 diagonal-stripes opacity-50" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="text-center mb-16">
          <AnimateOnScroll>
            <span className="section-label mb-4 block">— Customer Stories</span>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <h2
              className="font-display font-black uppercase text-nh-white"
              style={{ fontSize: "clamp(36px, 5vw, 64px)" }}
            >
              Trusted by the
              <br />
              <span className="gradient-text">Best in the Business</span>
            </h2>
          </AnimateOnScroll>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-3xl mx-auto">
          <div className="relative min-h-64">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="bg-nh-gray border border-nh-steel/30 p-10 lg:p-14 relative"
                style={{
                  clipPath:
                    "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
                }}
              >
                <Quote
                  size={48}
                  className="absolute top-8 right-10 text-nh-accent/10"
                  strokeWidth={1}
                />

                <p className="text-nh-white text-lg lg:text-xl leading-relaxed mb-10 italic">
                  "{testimonials[current].quote}"
                </p>

                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 bg-nh-accent/20 border border-nh-accent/30 flex items-center justify-center font-display font-black text-nh-accent"
                    style={{ fontSize: 18 }}
                  >
                    {testimonials[current].name[0]}
                  </div>
                  <div>
                    <p className="font-display font-700 text-nh-white tracking-wide">
                      {testimonials[current].name}
                    </p>
                    <p className="font-mono text-xs text-nh-steel">
                      {testimonials[current].role} · {testimonials[current].company},{" "}
                      {testimonials[current].country}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-px transition-all duration-300 ${
                    i === current ? "w-10 bg-nh-accent" : "w-5 bg-nh-steel"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={prev}
                className="w-10 h-10 border border-nh-steel/40 flex items-center justify-center text-nh-silver hover:border-nh-accent hover:text-nh-accent transition-colors"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="w-10 h-10 border border-nh-steel/40 flex items-center justify-center text-nh-silver hover:border-nh-accent hover:text-nh-accent transition-colors"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
