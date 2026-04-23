"use client";

import { Brain, Shield, Wifi, Gauge } from "lucide-react";
import { motion } from "framer-motion";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const techPillars = [
  {
    icon: <Brain size={28} />,
    title: "AI Co-Pilot",
    description:
      "Predictive cruise, fatigue monitoring, and intelligent route optimization. Your truck thinks ahead so you don't have to.",
    stat: "8%",
    statLabel: "Fuel savings",
  },
  {
    icon: <Shield size={28} />,
    title: "360° Safety",
    description:
      "Full perimeter radar, automatic emergency braking, pedestrian detection. Safety architecture that never sleeps.",
    stat: "−42%",
    statLabel: "Collision risk",
  },
  {
    icon: <Wifi size={28} />,
    title: "NH Connect",
    description:
      "Real-time telematics, over-the-air updates, and fleet intelligence platform. Your entire fleet in one view.",
    stat: "24/7",
    statLabel: "Uptime monitoring",
  },
  {
    icon: <Gauge size={28} />,
    title: "I-Shift Transmission",
    description:
      "Dual-clutch precision shifting engineered to match torque to terrain. Maximum efficiency, every gear change.",
    stat: "0.3s",
    statLabel: "Shift time",
  },
];

export default function TechnologySection() {
  return (
    <section className="py-28 bg-nh-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-lines opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-nh-blue/3 blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <AnimateOnScroll>
            <span className="section-label mb-4 block text-center">— Innovation Platform</span>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <h2
              className="font-display font-black uppercase text-nh-white leading-none"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              Technology That
              <br />
              <span className="gradient-text">Works Harder</span>
            </h2>
          </AnimateOnScroll>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-nh-steel/20">
          {techPillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ backgroundColor: "rgba(30, 144, 255, 0.04)" }}
              className="bg-nh-black p-8 lg:p-10 flex flex-col transition-colors duration-300 group"
            >
              {/* Icon */}
              <div className="text-nh-accent mb-6 group-hover:scale-110 transition-transform duration-300">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="font-display font-black text-xl uppercase tracking-wide text-nh-white mb-3">
                {pillar.title}
              </h3>

              {/* Description */}
              <p className="text-nh-silver text-sm leading-relaxed mb-8 flex-1">
                {pillar.description}
              </p>

              {/* Stat */}
              <div className="border-t border-nh-steel/30 pt-5">
                <p className="font-display font-black text-3xl text-nh-accent">
                  {pillar.stat}
                </p>
                <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mt-1">
                  {pillar.statLabel}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
