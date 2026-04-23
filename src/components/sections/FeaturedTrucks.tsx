"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { trucks } from "@/data/trucks";
import TruckCard from "@/components/ui/TruckCard";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

export default function FeaturedTrucks() {
  const featured = trucks.slice(0, 3);

  return (
    <section className="py-28 bg-nh-black relative overflow-hidden">
      {/* Background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-nh-blue-glow/5 to-transparent pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div>
            <AnimateOnScroll>
              <span className="section-label mb-4 block">— Featured Models</span>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.1}>
              <h2
                className="font-display font-black uppercase text-nh-white leading-none"
                style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
              >
                Built for
                <br />
                <span className="gradient-text">Every Mission</span>
              </h2>
            </AnimateOnScroll>
          </div>
          <AnimateOnScroll delay={0.2} direction="right">
            <Link
              href="/trucks"
              className="flex items-center gap-2 font-display font-700 text-sm uppercase tracking-widest text-nh-silver hover:text-nh-accent transition-colors group"
            >
              View All Trucks
              <ArrowRight
                size={16}
                className="group-hover:translate-x-2 transition-transform"
              />
            </Link>
          </AnimateOnScroll>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((truck, i) => (
            <TruckCard key={truck.id} truck={truck} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
