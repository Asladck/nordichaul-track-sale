"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  BarChart2, CreditCard, Wrench, Headphones, GraduationCap, Globe,
  ArrowRight, CheckCircle2,
} from "lucide-react";
import AnimateOnScroll from "@/components/ui/AnimateOnScroll";

const services = [
  {
    id: "fleet",
    icon: <BarChart2 size={36} />,
    title: "Fleet Management",
    tagline: "Total visibility. Zero surprises.",
    description:
      "NordicHaul Connect gives you real-time insight into every truck in your fleet. Live location, fuel consumption, driver behaviour, maintenance alerts, and performance benchmarking — all in one intelligent platform.",
    bullets: [
      "Live tracking & geofencing",
      "Driver performance scoring",
      "Fuel efficiency analytics",
      "Predictive maintenance alerts",
      "Custom reporting & API",
    ],
    accent: "#1E90FF",
  },
  {
    id: "financing",
    icon: <CreditCard size={36} />,
    title: "Financing",
    tagline: "Own, lease, or flex — your terms.",
    description:
      "NH Financial Services offers competitive financing across purchase, operating lease, and flexible subscription models. We work with fleets of 1 to 1,000+, and our advisors will structure a package that fits your cash flow and growth plan.",
    bullets: [
      "Purchase finance from 2.9% APR",
      "Full operating lease (maintenance included)",
      "NH Flex: pay-per-km subscription",
      "Green vehicle incentives & grants",
      "Fleet renewal planning support",
    ],
    accent: "#00D4FF",
  },
  {
    id: "maintenance",
    icon: <Wrench size={36} />,
    title: "Maintenance",
    tagline: "Kept on the road. Not in the workshop.",
    description:
      "Extended service intervals and predictive diagnostics mean your trucks spend less time in the workshop. Our 2,400-point European service network guarantees same-day response times on all critical repairs.",
    bullets: [
      "Extended 150,000 km service intervals",
      "OTA software & parameter updates",
      "2,400+ authorised workshops in Europe",
      "Mobile technician service",
      "Genuine NH parts with 3-year warranty",
    ],
    accent: "#58A6FF",
  },
  {
    id: "support",
    icon: <Headphones size={36} />,
    title: "24/7 Support",
    tagline: "We're awake when you are.",
    description:
      "Round-the-clock technical support via phone, app, or live chat. Remote diagnostics means our engineers can often solve issues before a technician is needed on-site. Breakdown response time guaranteed within 4 hours.",
    bullets: [
      "24/7 remote diagnostics centre",
      "4-hour breakdown response guarantee",
      "NH Driver app with live support",
      "Multilingual support in 18 languages",
      "Dedicated fleet account managers",
    ],
    accent: "#1E90FF",
  },
  {
    id: "training",
    icon: <GraduationCap size={36} />,
    title: "Driver Training",
    tagline: "Better drivers. Better business.",
    description:
      "NH Academy combines in-cab coaching, simulator training, and certified courses to raise driver performance. Fleets that complete our programme see an average 9% reduction in fuel costs and a 30% drop in at-fault incidents.",
    bullets: [
      "CPC-accredited training modules",
      "In-cab AI coaching feedback",
      "Simulator training centres in 12 cities",
      "Fleet-wide performance benchmarking",
      "Certificate of Excellence programme",
    ],
    accent: "#00D4FF",
  },
  {
    id: "global",
    icon: <Globe size={36} />,
    title: "Global Network",
    tagline: "Wherever your routes take you.",
    description:
      "With authorised dealers and service points in 120+ countries, NordicHaul support travels with your fleet. Our international service agreements ensure consistent standards and pricing wherever you operate.",
    bullets: [
      "3,800+ global service locations",
      "International parts guarantee",
      "Cross-border fleet management",
      "Local regulatory compliance guidance",
      "Global fleet pricing agreements",
    ],
    accent: "#58A6FF",
  },
];

export default function ServicesClient() {
  return (
    <>
      {/* ── HERO ── */}
      <section className="relative pt-40 pb-24 bg-nh-black overflow-hidden">
        <div className="absolute inset-0 grid-lines opacity-25" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-nh-blue-glow/8 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="section-label mb-5 block">— Total Truck Lifecycle</span>
            <h1
              className="font-display font-black uppercase text-nh-white leading-none mb-8"
              style={{ fontSize: "clamp(52px, 9vw, 120px)" }}
            >
              Beyond the
              <br />
              <span className="gradient-text">Truck</span>
            </h1>
            <p className="text-nh-silver text-lg max-w-xl leading-relaxed">
              Owning a NordicHaul is the beginning, not the end. Our services ecosystem
              covers every aspect of fleet life — from financing through to retirement.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SERVICE CARDS ── */}
      <section className="py-8 bg-nh-black">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 space-y-px">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6 }}
              className="bg-nh-dark border border-nh-steel/20 hover:border-nh-steel/40 transition-colors duration-300"
            >
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-0">
                {/* Left: header */}
                <div className="p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-nh-steel/20">
                  <div
                    className="mb-6"
                    style={{ color: service.accent }}
                  >
                    {service.icon}
                  </div>
                  <span className="font-mono text-xs text-nh-steel uppercase tracking-widest mb-2 block">
                    0{i + 1}
                  </span>
                  <h2 className="font-display font-black text-3xl lg:text-4xl uppercase text-nh-white leading-tight mb-2">
                    {service.title}
                  </h2>
                  <p className="font-mono text-sm tracking-wide" style={{ color: service.accent }}>
                    {service.tagline}
                  </p>
                </div>

                {/* Right: content */}
                <div className="p-10 lg:p-12">
                  <p className="text-nh-silver leading-relaxed mb-8 max-w-xl">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <CheckCircle2
                          size={16}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: service.accent }}
                        />
                        <span className="text-nh-light text-sm">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="flex items-center gap-2 font-display font-700 text-sm uppercase tracking-widest hover:gap-4 transition-all duration-300 group"
                    style={{ color: service.accent }}
                  >
                    Learn More <ArrowRight size={14} className="group-hover:translate-x-2 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CONTACT BAND ── */}
      <section className="py-28 bg-nh-dark relative overflow-hidden">
        <div className="absolute inset-0 diagonal-stripes opacity-40" />
        <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
          <AnimateOnScroll>
            <span className="section-label mb-5 block">— Talk to Us</span>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.1}>
            <h2
              className="font-display font-black uppercase text-nh-white leading-none mb-6"
              style={{ fontSize: "clamp(40px, 6vw, 80px)" }}
            >
              Let&apos;s Build
              <br />
              <span className="gradient-text">Your Fleet</span>
            </h2>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.2}>
            <p className="text-nh-silver max-w-lg mx-auto mb-10 leading-relaxed">
              Our fleet specialists are ready to help you find the right trucks,
              financing, and services for your operation.
            </p>
          </AnimateOnScroll>
          <AnimateOnScroll delay={0.3}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/trucks" className="btn-primary">
                Explore Trucks <ArrowRight size={16} />
              </Link>
              <Link href="/about" className="btn-secondary">
                About NordicHaul
              </Link>
            </div>
          </AnimateOnScroll>
        </div>
      </section>
    </>
  );
}
