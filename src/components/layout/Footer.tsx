import Link from "next/link";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  Trucks: [
    { label: "Long Haul", href: "/trucks?category=long-haul" },
    { label: "Regional", href: "/trucks?category=regional" },
    { label: "Electric", href: "/trucks?category=electric" },
    { label: "Heavy Duty", href: "/trucks?category=heavy-duty" },
    { label: "All Models", href: "/trucks" },
  ],
  Services: [
    { label: "Fleet Management", href: "/services#fleet" },
    { label: "Financing", href: "/services#financing" },
    { label: "Maintenance", href: "/services#maintenance" },
    { label: "24/7 Support", href: "/services#support" },
    { label: "Driver Training", href: "/services#training" },
  ],
  Company: [
    { label: "About NordicHaul", href: "/about" },
    { label: "Sustainability", href: "/about#sustainability" },
    { label: "Innovation Lab", href: "/about#innovation" },
    { label: "Careers", href: "/about#careers" },
    { label: "Press", href: "/about#press" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-nh-dark border-t border-nh-steel/20 mt-0">
      {/* Top CTA Band */}
      <div className="border-b border-nh-steel/20">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div>
            <p className="section-label mb-3">Ready to Move Forward?</p>
            <h2 className="font-display font-black text-4xl lg:text-5xl uppercase tracking-tight text-nh-white">
              Find Your
              <br />
              <span className="gradient-text">Perfect Truck</span>
            </h2>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/trucks" className="btn-primary">
              Explore Models <ArrowRight size={16} />
            </Link>
            <Link href="/services" className="btn-secondary">
              Talk to an Expert
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 group mb-6">
              <div className="w-7 h-7 border-2 border-nh-accent rotate-45" />
              <span className="font-display font-black text-lg tracking-widest text-nh-white uppercase">
                Nordic<span className="text-nh-accent">Haul</span>
              </span>
            </Link>
            <p className="text-nh-silver text-sm leading-relaxed max-w-xs mb-8">
              Scandinavian precision engineering. Built for those who transport the world forward.
            </p>
            <div className="space-y-3">
              {[
                { icon: <Mail size={14} />, text: "contact@nordichaul.com" },
                { icon: <Phone size={14} />, text: "+47 800 NORDIC" },
                { icon: <MapPin size={14} />, text: "Oslo, Norway · Global Operations" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-nh-silver text-xs">
                  <span className="text-nh-accent">{item.icon}</span>
                  {item.text}
                </div>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="font-display font-700 text-xs tracking-widest uppercase text-nh-white mb-5">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-nh-silver text-sm hover:text-nh-accent transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="divider mt-16 mb-8" />
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="font-mono text-xs text-nh-steel">
            © {new Date().getFullYear()} NordicHaul AS. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Use", "Cookie Settings"].map((item) => (
              <Link
                key={item}
                href="#"
                className="font-mono text-xs text-nh-steel hover:text-nh-silver transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
