"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";
import clsx from "clsx";

const navLinks = [
  { href: "/trucks", label: "Trucks" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/advisor", label: "AI Advisor" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-nh-dark/95 backdrop-blur-md border-b border-nh-steel/30"
            : "bg-transparent"
        )}
      >
        <nav className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 lg:h-20 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className="w-8 h-8 border-2 border-nh-accent rotate-45 group-hover:rotate-[225deg] transition-transform duration-700" />
              <div className="absolute inset-0 w-8 h-8 border border-nh-accent/30 rotate-12 scale-90" />
            </div>
            <span
              className="font-display font-black text-xl tracking-widest text-nh-white uppercase"
              style={{ letterSpacing: "0.15em" }}
            >
              Nordic
              <span className="text-nh-accent">Haul</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={clsx(
                  "font-display font-500 text-sm tracking-widest uppercase transition-colors duration-200 relative group",
                  link.href === "/advisor"
                    ? "text-nh-accent hover:text-nh-white flex items-center gap-1.5"
                    : pathname === link.href || pathname.startsWith(link.href)
                    ? "text-nh-accent"
                    : "text-nh-silver hover:text-nh-white"
                )}
              >
                {link.href === "/advisor" && (
                  <span className="w-1.5 h-1.5 rounded-full bg-nh-accent animate-pulse" />
                )}
                {link.label}
                <span
                  className={clsx(
                    "absolute -bottom-1 left-0 h-px bg-nh-accent transition-all duration-300",
                    pathname.startsWith(link.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  )}
                />
              </Link>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <Link href="/trucks" className="btn-primary text-xs py-3 px-6">
              Find a Truck
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-nh-white p-2 hover:text-nh-accent transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-nh-dark/98 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col h-full pt-24 px-8">
              <div className="space-y-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 + 0.1 }}
                  >
                    <Link
                      href={link.href}
                      className="flex items-center justify-between py-5 border-b border-nh-steel/30 group"
                    >
                      <span className="font-display font-700 text-4xl uppercase tracking-wide text-nh-white group-hover:text-nh-accent transition-colors">
                        {link.label}
                      </span>
                      <ChevronRight
                        size={20}
                        className="text-nh-accent group-hover:translate-x-2 transition-transform"
                      />
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-12"
              >
                <Link href="/trucks" className="btn-primary w-full justify-center">
                  Find a Truck
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
