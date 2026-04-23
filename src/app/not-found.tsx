import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "404 — Page Not Found" };

export default function NotFound() {
  return (
    <div className="min-h-screen bg-nh-black flex flex-col items-center justify-center text-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-lines opacity-20" />
      <div className="relative z-10">
        <p className="font-mono text-xs text-nh-accent uppercase tracking-widest mb-6">— Error 404</p>
        <h1
          className="font-display font-black uppercase text-nh-white leading-none mb-4"
          style={{ fontSize: "clamp(80px, 20vw, 200px)" }}
        >
          <span className="gradient-text">404</span>
        </h1>
        <p className="text-nh-silver text-lg mb-10 max-w-sm mx-auto">
          This road doesn&apos;t exist. Let us get you back on track.
        </p>
        <Link href="/" className="btn-primary">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
