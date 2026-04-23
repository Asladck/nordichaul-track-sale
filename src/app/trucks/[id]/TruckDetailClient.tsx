"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { Truck, categoryLabels } from "@/data/trucks";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";
import ExplainSpecs from "@/components/ai/ExplainSpecs";
import clsx from "clsx";
import * as LucideIcons from "lucide-react";

const navSections = ["Overview", "Features", "Specifications", "Gallery"];

interface Props {
  truck: Truck;
}

export default function TruckDetailClient({ truck }: Props) {
  const [activeSection, setActiveSection] = useState("Overview");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    navSections.forEach((section) => {
      const el = sectionRefs.current[section];
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(section); },
        { rootMargin: "-30% 0px -60% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (section: string) => {
    sectionRefs.current[section]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Helper: resolve icon from string name
  const getIcon = (name: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      brain: <LucideIcons.Brain size={24} />,
      home: <LucideIcons.Home size={24} />,
      shield: <LucideIcons.Shield size={24} />,
      zap: <LucideIcons.Zap size={24} />,
      navigation: <LucideIcons.Navigation size={24} />,
      user: <LucideIcons.User size={24} />,
      "bar-chart": <LucideIcons.BarChart size={24} />,
      wifi: <LucideIcons.Wifi size={24} />,
      leaf: <LucideIcons.Leaf size={24} />,
      "refresh-cw": <LucideIcons.RefreshCw size={24} />,
      "battery-charging": <LucideIcons.BatteryCharging size={24} />,
      "volume-x": <LucideIcons.VolumeX size={24} />,
      activity: <LucideIcons.Activity size={24} />,
      layers: <LucideIcons.Layers size={24} />,
      settings: <LucideIcons.Settings size={24} />,
      map: <LucideIcons.Map size={24} />,
      "trending-down": <LucideIcons.TrendingDown size={24} />,
      tool: <LucideIcons.Wrench size={24} />,
      clock: <LucideIcons.Clock size={24} />,
      minimize: <LucideIcons.Minimize size={24} />,
      moon: <LucideIcons.Moon size={24} />,
      monitor: <LucideIcons.Monitor size={24} />,
    };
    return iconMap[name] || <LucideIcons.Truck size={24} />;
  };

  return (
    <>
      {/* ── HERO ── */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden bg-nh-black flex items-end">
        <Image
          src={truck.heroImage}
          alt={truck.name}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-nh-black/70 via-nh-black/30 to-transparent" />

        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="absolute top-24 left-6 lg:left-12 z-20"
        >
          <Link
            href="/trucks"
            className="flex items-center gap-2 font-mono text-xs text-nh-silver hover:text-nh-accent transition-colors uppercase tracking-widest"
          >
            <ArrowLeft size={14} /> All Trucks
          </Link>
        </motion.div>

        {/* Hero content */}
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 w-full pb-16">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-nh-accent uppercase tracking-widest border border-nh-accent/30 px-3 py-1">
                {categoryLabels[truck.category]}
              </span>
              {truck.badge && (
                <span className="font-mono text-xs bg-nh-accent text-nh-black font-bold px-3 py-1 uppercase tracking-widest">
                  {truck.badge}
                </span>
              )}
            </div>
            <h1
              className="font-display font-black uppercase text-nh-white leading-none mb-2"
              style={{ fontSize: "clamp(52px, 8vw, 110px)" }}
            >
              {truck.name}
            </h1>
            <p className="font-mono text-nh-accent text-base tracking-widest">
              {truck.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── BODY LAYOUT ── */}
      <div className="bg-nh-black min-h-screen">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="lg:grid lg:grid-cols-[220px_1fr] lg:gap-16 pt-12">

            {/* ── STICKY SIDEBAR ── */}
            <aside className="hidden lg:block">
              <nav className="sticky top-28 space-y-1">
                <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mb-5">
                  On This Page
                </p>
                {navSections.map((section) => (
                  <button
                    key={section}
                    onClick={() => scrollTo(section)}
                    className={clsx(
                      "w-full flex items-center justify-between text-left px-4 py-3 font-display font-600 text-sm uppercase tracking-widest border-l-2 transition-all duration-200",
                      activeSection === section
                        ? "border-nh-accent text-nh-accent bg-nh-accent/5"
                        : "border-transparent text-nh-silver hover:text-nh-white hover:border-nh-steel"
                    )}
                  >
                    {section}
                    {activeSection === section && <ChevronRight size={12} />}
                  </button>
                ))}

                {/* CTA in sidebar */}
                <div className="pt-8">
                  <Link href="/services" className="btn-primary w-full justify-center text-xs py-3">
                    Request Quote
                  </Link>
                </div>
              </nav>
            </aside>

            {/* ── MAIN CONTENT ── */}
            <main className="pb-24 space-y-24 min-w-0">

              {/* ── OVERVIEW ── */}
              <section
                ref={(el) => { sectionRefs.current["Overview"] = el; }}
                id="overview"
              >
                <AnimateOnScroll>
                  <span className="section-label mb-4 block">— Overview</span>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.1}>
                  <h2
                    className="font-display font-black uppercase text-nh-white leading-none mb-6"
                    style={{ fontSize: "clamp(32px, 4vw, 56px)" }}
                  >
                    About the
                    <br />
                    <span className="gradient-text">{truck.name}</span>
                  </h2>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.2}>
                  <p className="text-nh-silver text-lg leading-relaxed max-w-2xl mb-8">
                    {truck.description}
                  </p>
                </AnimateOnScroll>
                {/* Top specs preview */}
                <AnimateOnScroll delay={0.3}>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-nh-steel/20 border border-nh-steel/20">
                    {truck.specs.slice(0, 4).map((spec) => (
                      <div key={spec.label} className="bg-nh-black p-5">
                        <p className="font-mono text-xs text-nh-steel uppercase tracking-widest mb-1">
                          {spec.label}
                        </p>
                        <p className="font-display font-black text-lg text-nh-white">
                          {spec.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </AnimateOnScroll>
              </section>

              {/* ── FEATURES ── */}
              <section
                ref={(el) => { sectionRefs.current["Features"] = el; }}
                id="features"
              >
                <AnimateOnScroll>
                  <span className="section-label mb-4 block">— Key Features</span>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.1}>
                  <h2
                    className="font-display font-black uppercase text-nh-white leading-none mb-10"
                    style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
                  >
                    What Sets It
                    <br />
                    <span className="gradient-text">Apart</span>
                  </h2>
                </AnimateOnScroll>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-nh-steel/20 border border-nh-steel/20">
                  {truck.features.map((feature, i) => (
                    <motion.div
                      key={feature.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="bg-nh-black p-7 group hover:bg-nh-gray/50 transition-colors duration-300"
                    >
                      <div className="text-nh-accent mb-4 group-hover:scale-110 transition-transform duration-300 w-fit">
                        {getIcon(feature.icon)}
                      </div>
                      <h3 className="font-display font-black text-xl uppercase text-nh-white mb-2 tracking-wide">
                        {feature.title}
                      </h3>
                      <p className="text-nh-silver text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </section>

              {/* ── SPECIFICATIONS ── */}
              <section
                ref={(el) => { sectionRefs.current["Specifications"] = el; }}
                id="specifications"
              >
                <AnimateOnScroll>
                  <span className="section-label mb-4 block">— Technical Data</span>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.1}>
                  <h2
                    className="font-display font-black uppercase text-nh-white leading-none mb-10"
                    style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
                  >
                    Full
                    <br />
                    <span className="gradient-text">Specifications</span>
                  </h2>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.2}>
                  <div className="border border-nh-steel/30 overflow-hidden">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-nh-gray border-b border-nh-steel/30">
                          <th className="text-left px-6 py-4 font-mono text-xs text-nh-steel uppercase tracking-widest">
                            Parameter
                          </th>
                          <th className="text-left px-6 py-4 font-mono text-xs text-nh-steel uppercase tracking-widest">
                            Value
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {truck.specs.map((spec, i) => (
                          <tr
                            key={spec.label}
                            className={clsx(
                              "border-b border-nh-steel/20 transition-colors duration-150 hover:bg-nh-blue/5",
                              i % 2 === 0 ? "bg-nh-black" : "bg-nh-gray/30"
                            )}
                          >
                            <td className="px-6 py-4 font-mono text-xs text-nh-steel uppercase tracking-wider">
                              {spec.label}
                            </td>
                            <td className="px-6 py-4 font-display font-600 text-nh-white">
                              {spec.value}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </AnimateOnScroll>

                {/* ── AI Explain Specs ── */}
                <AnimateOnScroll delay={0.3}>
                  <div className="mt-6 flex items-center gap-4">
                    <ExplainSpecs truck={truck} />
                    <p className="font-mono text-xs text-nh-steel leading-tight max-w-xs">
                      Not sure what these numbers mean? Let AI translate them into plain English.
                    </p>
                  </div>
                </AnimateOnScroll>
              </section>
              <section
                ref={(el) => { sectionRefs.current["Gallery"] = el; }}
                id="gallery"
              >
                <AnimateOnScroll>
                  <span className="section-label mb-4 block">— Gallery</span>
                </AnimateOnScroll>
                <AnimateOnScroll delay={0.1}>
                  <h2
                    className="font-display font-black uppercase text-nh-white leading-none mb-10"
                    style={{ fontSize: "clamp(32px, 4vw, 52px)" }}
                  >
                    See It in
                    <br />
                    <span className="gradient-text">Detail</span>
                  </h2>
                </AnimateOnScroll>

                {/* Main image */}
                <AnimateOnScroll delay={0.15}>
                  <div className="relative aspect-video overflow-hidden mb-3 bg-nh-mid">
                    <Image
                      src={truck.gallery[galleryIndex]}
                      alt={`${truck.name} gallery ${galleryIndex + 1}`}
                      fill
                      className="object-cover transition-all duration-500"
                      sizes="(max-width: 1024px) 100vw, 75vw"
                    />
                  </div>
                </AnimateOnScroll>

                {/* Thumbnails */}
                <div className="flex gap-3">
                  {truck.gallery.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setGalleryIndex(i)}
                      className={clsx(
                        "relative flex-1 aspect-video overflow-hidden transition-all duration-200",
                        i === galleryIndex
                          ? "ring-2 ring-nh-accent"
                          : "opacity-50 hover:opacity-80"
                      )}
                    >
                      <Image
                        src={img}
                        alt={`Thumbnail ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="120px"
                      />
                    </button>
                  ))}
                </div>
              </section>

              {/* ── BOTTOM CTA ── */}
              <AnimateOnScroll>
                <div
                  className="bg-nh-dark border border-nh-steel/30 p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
                  style={{
                    clipPath:
                      "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))",
                  }}
                >
                  <div>
                    <h3 className="font-display font-black text-2xl uppercase text-nh-white mb-1">
                      Ready to Move?
                    </h3>
                    <p className="text-nh-silver text-sm">
                      Get a personalised quote or speak to a specialist.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <Link href="/services" className="btn-primary text-xs py-3 px-6">
                      Request Quote
                    </Link>
                    <Link href="/trucks" className="btn-secondary text-xs py-3 px-6">
                      Back to Trucks
                    </Link>
                  </div>
                </div>
              </AnimateOnScroll>
            </main>
          </div>
        </div>
      </div>
    </>
  );
}
