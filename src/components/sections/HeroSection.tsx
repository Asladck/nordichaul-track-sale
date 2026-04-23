"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden bg-nh-black flex items-center"
    >
      {/* Background Image with Parallax */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{ y: imageY }}
      >
        <div
          className="w-full h-[115%] bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=1920&q=90')",
          }}
        />
      </motion.div>

      {/* Overlay layers */}
      <div className="absolute inset-0 z-10 hero-overlay" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-nh-black via-nh-black/60 to-transparent" />

      {/* Grid lines */}
      <div className="absolute inset-0 z-10 grid-lines opacity-40" />

      {/* Diagonal accent line */}
      <div
        className="absolute left-0 top-0 bottom-0 z-20 w-1 bg-gradient-to-b from-transparent via-nh-accent to-transparent"
        style={{ left: "calc(50% - 2px)", opacity: 0.15 }}
      />

      {/* Content */}
      <motion.div
        style={{ y: textY, opacity }}
        className="relative z-30 max-w-[1440px] mx-auto px-6 lg:px-12 w-full"
      >
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-6"
        >
          <span className="section-label">— Est. 2001 · Oslo, Norway</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display font-black uppercase text-nh-white leading-[0.9] mb-8"
          style={{ fontSize: "clamp(56px, 10vw, 140px)", letterSpacing: "-0.01em" }}
        >
          Driving the
          <br />
          <span className="gradient-text">Future of</span>
          <br />
          Transport
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="text-nh-silver text-lg max-w-md mb-10 leading-relaxed"
        >
          Scandinavian precision. Relentless performance. Built for the roads of tomorrow.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.7 }}
          className="flex flex-wrap gap-4"
        >
          <Link href="/trucks" className="btn-primary text-sm">
            Explore Trucks <ArrowRight size={16} />
          </Link>
          <Link href="/services" className="btn-secondary text-sm">
            Find a Dealer
          </Link>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.8 }}
          className="absolute bottom-16 left-6 lg:left-12 right-6 lg:right-12"
        >
          <div className="divider mb-8" />
          <div className="grid grid-cols-3 lg:grid-cols-3 gap-8 max-w-xl">
            {[
              { value: "120+", label: "Countries" },
              { value: "2.4M", label: "Trucks on the Road" },
              { value: "#1", label: "Nordic Manufacturer" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display font-black text-2xl lg:text-3xl text-nh-white">
                  {stat.value}
                </p>
                <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mt-1">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 right-8 lg:right-12 z-30 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-nh-steel uppercase tracking-widest rotate-90 mb-4">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-nh-accent" />
        </motion.div>
      </motion.div>
    </section>
  );
}
