"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { trucks, categoryLabels, type TruckCategory } from "@/data/trucks";
import TruckCard from "@/components/ui/TruckCard";
import { SlidersHorizontal } from "lucide-react";
import clsx from "clsx";

const categories: Array<{ id: TruckCategory | "all"; label: string }> = [
  { id: "all", label: "All Models" },
  { id: "long-haul", label: "Long Haul" },
  { id: "regional", label: "Regional" },
  { id: "electric", label: "Electric" },
  { id: "heavy-duty", label: "Heavy Duty" },
];

export default function TrucksPage() {
  const [active, setActive] = useState<TruckCategory | "all">("all");

  const filtered =
    active === "all" ? trucks : trucks.filter((t) => t.category === active);

  return (
    <>
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-nh-dark overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-b from-nh-black/80 to-transparent" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label mb-4 block">— Our Range</span>
            <h1
              className="font-display font-black uppercase text-nh-white leading-none"
              style={{ fontSize: "clamp(48px, 8vw, 100px)" }}
            >
              All
              <br />
              <span className="gradient-text">Truck Models</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="sticky top-16 lg:top-20 z-30 bg-nh-dark/95 backdrop-blur border-b border-nh-steel/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-4 flex items-center gap-6">
          <div className="flex items-center gap-2 text-nh-steel mr-2">
            <SlidersHorizontal size={14} />
            <span className="font-mono text-xs uppercase tracking-widest">Filter</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                className={clsx(
                  "font-display font-600 text-xs uppercase tracking-widest px-4 py-2 transition-all duration-200 border",
                  active === cat.id
                    ? "bg-nh-accent text-nh-black border-nh-accent"
                    : "bg-transparent text-nh-silver border-nh-steel/40 hover:border-nh-accent/50 hover:text-nh-white"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <span className="font-mono text-xs text-nh-steel ml-auto">
            {filtered.length} model{filtered.length !== 1 ? "s" : ""}
          </span>
        </div>
      </section>

      {/* Grid */}
      <section className="py-16 bg-nh-black min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((truck, i) => (
              <TruckCard key={truck.id} truck={truck} index={i} />
            ))}
          </motion.div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <p className="font-display font-black text-4xl text-nh-steel uppercase">
                No models found
              </p>
              <p className="text-nh-silver mt-3">Try a different filter</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
