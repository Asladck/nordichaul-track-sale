"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Leaf, Lightbulb, Users } from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const values = [
  {
    icon: <Shield size={32} />,
    title: "Safety First",
    description:
      "Every design decision begins with safety. We hold ourselves to standards that exceed legal requirements because the people who drive our trucks deserve nothing less.",
  },
  {
    icon: <Leaf size={32} />,
    title: "Sustainability",
    description:
      "A carbon-neutral fleet by 2035. Not a marketing promise — a binding commitment backed by our electric roadmap, renewable manufacturing, and circular economy strategy.",
  },
  {
    icon: <Lightbulb size={32} />,
    title: "Innovation",
    description:
      "We employ 4,800 engineers globally. Our R&D investment is 7% of revenue because we believe the trucks of tomorrow must be designed today.",
  },
  {
    icon: <Users size={32} />,
    title: "Driver-Centric",
    description:
      "We design with drivers, not for them. Thousands of hours of cab ergonomics research, driver interviews, and real-world testing shape every vehicle we build.",
  },
];

const timeline = [
  { year: "2001", event: "NordicHaul founded in Oslo by three engineers with a vision for smarter transport." },
  { year: "2007", event: "First NH X-Series long-haul model rolls off the line. Named Truck of the Year." },
  { year: "2012", event: "NordicHaul Connect telematics platform launched. 50,000 connected trucks in year one." },
  { year: "2016", event: "Global expansion into 80 countries. Manufacturing begins in Germany and Poland." },
  { year: "2019", event: "First prototype electric truck unveiled at IAA. 600 km range demonstrated." },
  { year: "2022", event: "NH E50 Electric enters production. Full electric range launched across Europe." },
  { year: "2024", event: "NordicHaul crosses 2.4 million trucks on the road. Carbon-neutral manufacturing pledge made." },
  { year: "2025", event: "NH X90 launched — our most powerful, efficient, and connected truck ever built." },
];

export default function AboutClient() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden bg-nh-black">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1504439904031-93ded9f93e4e?w=1600&q=85')",
          }}
        />
        <div className="absolute inset-0 hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-nh-black/80 to-transparent" />
        <div className="absolute inset-0 grid-lines opacity-20" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 w-full pb-20 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label mb-5 block">— Est. Oslo, 2001</span>
            <h1
              className="font-display font-black uppercase text-nh-white leading-none"
              style={{ fontSize: "clamp(52px, 9vw, 120px)" }}
            >
              Built on
              <br />
              <span className="gradient-text">Purpose</span>
            </h1>
          </motion.div>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-28 bg-nh-black">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <AnimateOnScroll>
                <span className="section-label mb-4 block">— Our Story</span>
              </AnimateOnScroll>
              <AnimateOnScroll delay={0.1}>
                <h2
                  className="font-display font-black uppercase text-nh-white leading-none mb-8"
                  style={{ fontSize: "clamp(36px, 4vw, 60px)" }}
                >
                  Scandinavian
                  <br />
                  <span className="gradient-text">Precision</span>
                  <br />
                  Meets Global
                  <br />
                  Ambition
                </h2>
              </AnimateOnScroll>
              <AnimateOnScroll delay={0.2}>
                <div className="space-y-4 text-nh-silver leading-relaxed">
                  <p>
                    NordicHaul was born in an Oslo workshop in 2001. Three engineers,
                    convinced that the trucking industry was settling for mediocrity,
                    set out to build the truck they always wanted to drive.
                  </p>
                  <p>
                    Today we are one of the world's leading commercial vehicle manufacturers,
                    with trucks on every continent and a workforce of 28,000 people who
                    share one obsession: building the finest trucks on the road.
                  </p>
                  <p>
                    Our Scandinavian heritage defines us — we believe in honesty, durability,
                    and doing things properly the first time. These are not values we market.
                    They are the way we build.
                  </p>
                </div>
              </AnimateOnScroll>
            </div>

            {/* Stats column */}
            <AnimateOnScroll delay={0.2} direction="right">
              <div className="grid grid-cols-2 gap-px bg-nh-steel/20">
                {[
                  { value: "28,000", label: "Employees Worldwide" },
                  { value: "2.4M", label: "Trucks in Service" },
                  { value: "120+", label: "Countries" },
                  { value: "7%", label: "Revenue in R&D" },
                ].map((stat) => (
                  <div key={stat.label} className="bg-nh-dark p-8">
                    <p className="font-display font-black text-4xl lg:text-5xl text-nh-white mb-2">
                      {stat.value}
                    </p>
                    <p className="font-mono text-xs text-nh-steel uppercase tracking-widest leading-tight">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-nh-dark relative overflow-hidden" id="sustainability">
        <div className="absolute inset-0 grid-lines opacity-20" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <AnimateOnScroll>
              <span className="section-label mb-4 block">— What We Stand For</span>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.1}>
              <h2
                className="font-display font-black uppercase text-nh-white"
                style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
              >
                Our Core
                <br />
                <span className="gradient-text">Values</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-nh-steel/20">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                whileHover={{ backgroundColor: "rgba(30, 144, 255, 0.04)" }}
                className="bg-nh-dark p-8 lg:p-10 transition-colors duration-300 group"
              >
                <div className="text-nh-accent mb-5 group-hover:scale-110 transition-transform duration-300 w-fit">
                  {v.icon}
                </div>
                <h3 className="font-display font-black text-xl uppercase text-nh-white mb-3 tracking-wide">
                  {v.title}
                </h3>
                <p className="text-nh-silver text-sm leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-28 bg-nh-black" id="innovation">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="mb-16">
            <AnimateOnScroll>
              <span className="section-label mb-4 block">— Our Journey</span>
            </AnimateOnScroll>
            <AnimateOnScroll delay={0.1}>
              <h2
                className="font-display font-black uppercase text-nh-white leading-none"
                style={{ fontSize: "clamp(36px, 5vw, 72px)" }}
              >
                Two Decades of
                <br />
                <span className="gradient-text">Progress</span>
              </h2>
            </AnimateOnScroll>
          </div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[68px] top-0 bottom-0 w-px bg-gradient-to-b from-nh-accent/60 via-nh-blue/30 to-transparent hidden md:block" />

            <div className="space-y-0">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                  className="flex gap-8 md:gap-12 py-7 border-b border-nh-steel/15 group"
                >
                  {/* Year */}
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <span className="font-display font-black text-xl text-nh-accent w-16 text-right">
                      {item.year}
                    </span>
                  </div>
                  {/* Dot */}
                  <div className="hidden md:flex flex-col items-center relative">
                    <div className="w-3 h-3 rounded-full border-2 border-nh-accent bg-nh-black group-hover:bg-nh-accent transition-colors duration-300 mt-1.5 z-10" />
                  </div>
                  {/* Event */}
                  <p className="text-nh-silver leading-relaxed group-hover:text-nh-white transition-colors duration-200 max-w-xl">
                    {item.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
