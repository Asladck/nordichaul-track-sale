import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/ui/PageTransition";
import FloatingAdvisorButton from "@/components/ai/FloatingAdvisorButton";

export const metadata: Metadata = {
  title: {
    default: "NordicHaul — Driving the Future of Transport",
    template: "%s | NordicHaul",
  },
  description:
    "NordicHaul builds world-class trucks for long-haul, regional, heavy-duty, and electric transport. Premium performance meets Scandinavian precision.",
  keywords: ["trucks", "heavy transport", "electric trucks", "fleet", "logistics"],
};

export const viewport: Viewport = {
  themeColor: "#080A0D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-nh-black text-nh-light font-body antialiased">
        <Navbar />
        <PageTransition>
          <main>{children}</main>
        </PageTransition>
        <Footer />
        <FloatingAdvisorButton />
      </body>
    </html>
  );
}
