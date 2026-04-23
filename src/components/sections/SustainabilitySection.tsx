"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Zap, BarChart2 } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const stats = [
  { icon: <Leaf size={20} />, value: "100%", label: "Carbon Neutral by 2035" },
  { icon: <Zap size={20} />, value: "490km", label: "Electric Range" },
  { icon: <BarChart2 size={20} />, value: "−8%", label: "Avg Fuel Reduction" },
];

export default function SustainabilitySection() {
  return (
    <section className="relative py-0 overflow-hidden bg-nh-dark">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        {/* Image Side */}
        <div className="relative h-80 lg:h-auto overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=1200&q=85"
            alt="NordicHaul Electric Truck"
            fill
            className="object-cover"
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-nh-dark/80 hidden lg:block" />
          <div className="absolute inset-0 bg-gradient-to-t from-nh-dark/90 to-transparent lg:hidden" />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="absolute bottom-8 left-8 bg-nh-black/90 backdrop-blur border border-nh-accent/30 p-4 blue-glow"
            style={{
              clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))",
            }}
          >
            <p className="font-mono text-xs text-nh-accent mb-1">ZERO EMISSIONS</p>
            <p className="font-display font-black text-2xl text-nh-white">NH E50 Electric</p>
          </motion.div>
        </div>

        {/* Content Side */}
        <div className="flex flex-col justify-center px-8 lg:px-16 py-16">
          <AnimateOnScroll>
            <span className="section-label mb-4 block">— Sustainability</span>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <h2
              className="font-display font-black uppercase text-nh-white leading-none mb-6"
              style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
            >
              The Electric
              <br />
              <span className="gradient-text">Revolution</span>
              <br />
              Is Here
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <p className="text-nh-silver mb-8 leading-relaxed max-w-sm">
              Our electric range delivers everything you expect from NordicHaul —
              raw power, reliability, and Nordic build quality — with zero tailpipe emissions.
            </p>
          </AnimateOnScroll>

          {/* Stats */}
          <AnimateOnScroll delay={0.3}>
            <div className="grid grid-cols-3 gap-4 mb-10 pb-8 border-b border-nh-steel/20">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-nh-accent mb-2">{stat.icon}</div>
                  <p className="font-display font-black text-xl text-nh-white">{stat.value}</p>
                  <p className="font-mono text-xs text-nh-steel mt-1 leading-tight">{stat.label}</p>
                </div>
              ))}
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll delay={0.4}>
            <Link
              href="/trucks?category=electric"
              className="flex items-center gap-2 font-display font-700 text-sm uppercase tracking-widest text-nh-accent hover:gap-4 transition-all group"
            >
              Discover Electric Trucks
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  );
}
