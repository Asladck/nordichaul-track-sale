"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Truck, categoryLabels } from "@/data/trucks";
import clsx from "clsx";

interface Props {
  truck: Truck;
  index?: number;
}

const categoryColors: Record<string, string> = {
  "long-haul": "bg-nh-blue/20 text-nh-blue-bright border-nh-blue/30",
  regional: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  electric: "bg-nh-accent/20 text-nh-accent border-nh-accent/30",
  "heavy-duty": "bg-orange-500/20 text-orange-400 border-orange-500/30",
};

export default function TruckCard({ truck, index = 0 }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      className="group relative bg-nh-gray border border-nh-steel/30 overflow-hidden cursor-pointer"
      style={{
        clipPath: "polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))",
      }}
    >
      <Link href={`/trucks/${truck.id}`}>
        {/* Image */}
        <div className="relative h-56 overflow-hidden bg-nh-mid">
          <Image
            src={truck.image}
            alt={truck.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-nh-gray via-transparent to-transparent" />

          {/* Badge */}
          {truck.badge && (
            <div className="absolute top-4 right-4 bg-nh-accent text-nh-black font-mono text-xs font-bold px-3 py-1 tracking-widest uppercase">
              {truck.badge}
            </div>
          )}

          {/* Category tag */}
          <div
            className={clsx(
              "absolute top-4 left-4 text-xs font-mono border px-2.5 py-1 tracking-wider uppercase",
              categoryColors[truck.category]
            )}
          >
            {categoryLabels[truck.category]}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h3 className="font-display font-black text-2xl uppercase tracking-wide text-nh-white mb-1 group-hover:text-nh-accent transition-colors duration-300">
            {truck.name}
          </h3>
          <p className="font-mono text-xs text-nh-accent mb-3 tracking-wide">
            {truck.tagline}
          </p>
          <p className="text-nh-silver text-sm leading-relaxed line-clamp-2 mb-5">
            {truck.description}
          </p>

          {/* Specs preview */}
          <div className="grid grid-cols-2 gap-2 mb-5 pt-4 border-t border-nh-steel/30">
            {truck.specs.slice(0, 2).map((spec) => (
              <div key={spec.label}>
                <p className="font-mono text-xs text-nh-steel uppercase tracking-wider">{spec.label}</p>
                <p className="font-display font-600 text-sm text-nh-white mt-0.5">{spec.value}</p>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="flex items-center gap-2 text-nh-accent font-display font-700 text-sm uppercase tracking-widest group-hover:gap-4 transition-all duration-300">
            Discover More <ArrowRight size={14} />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
