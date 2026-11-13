"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  CreditCard,
  ArrowRight,
  Zap,
  BarChart3,
  CheckCircle,
  Truck,
  FileText,
  Calendar,
  Wrench,
  Download,
  Target,
} from "lucide-react";

// 🏎️ Animation Variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, ease: "easeOut" },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
};

const CTAButton = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <Link href="/fleet-portal/register">
    <motion.span
      className={`inline-flex items-center px-6 py-3 bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black uppercase italic tracking-widest text-[11px] rounded-none skew-x-[-12deg] shadow-[0_0_20px_rgba(225,29,72,0.3)] transition-all duration-500 cursor-pointer ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}>
      <span className="skew-x-[12deg] flex items-center gap-2">
        {children} <ArrowRight size={14} />
      </span>
    </motion.span>
  </Link>
);

const ServiceCard = ({ icon: Icon, title, description }: any) => (
  <motion.div
    className="group relative bg-white dark:bg-[#0f1115] p-6 rounded-none border border-gray-100 dark:border-white/5 transition-all duration-500 hover:border-rose-600/50 overflow-hidden"
    variants={fadeInUp}>
    <div className="size-12 rounded-xl bg-rose-50 dark:bg-rose-900/10 flex items-center justify-center mb-4 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-all">
      <Icon size={22} />
    </div>
    <h3 className="text-base font-black text-gray-900 dark:text-white uppercase italic tracking-tighter mb-2">
      {title}
    </h3>
    <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase italic leading-relaxed tracking-wider">
      {description}
    </p>
  </motion.div>
);

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-500 overflow-x-hidden">
      {/* 🏎️ Tactical Hero with Animated Lighting & Mesh */}
      <header className="relative pt-20 pb-24 px-4 text-center overflow-hidden bg-black">
        {/* Animated Background Layers */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-900/20 via-transparent to-black" />

        {/* Animated Lighting Blobs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-rose-900/10 rounded-full blur-[100px]" />

        {/* Tactical Scan Line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-rose-500/30 animate-scan pointer-events-none" />

        <div className="relative z-20 max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            animate="whileInView"
            variants={staggerContainer}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-rose-600 text-white px-4 py-1 transform -skew-x-12 mb-6 border border-rose-400/50">
              <Target
                size={14}
                className="animate-spin-slow"
              />
              <span className="font-black uppercase italic text-[9px] tracking-[0.4em]">
                Enterprise Fleet Protocol
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-9xl font-black uppercase italic tracking-tighter text-white leading-[0.8] mb-6">
              FORCE{" "}
              <span className="text-rose-600 drop-shadow-[0_0_30px_rgba(225,29,72,0.6)]">
                MULTIPLIER.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-2xl mx-auto text-[10px] md:text-xs font-black uppercase italic text-gray-400 tracking-[0.25em] leading-relaxed mb-10">
              Nationwide Mobile Service. Preferential Net-Billing.
              <br />
              One Dashboard to Command Your Entire Asset Manifest.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <CTAButton>Initialize Fleet Access</CTAButton>
              <Link
                href="/fleet-portal/login"
                className="text-[10px] font-black uppercase italic text-gray-500 hover:text-rose-600 tracking-widest transition-all">
                Existing Partner Login
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* 🛠️ Strategic Advantages (Tighter Spacing) */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-2">
            Operational <span className="text-rose-600">Assets</span>
          </h2>
          <div className="w-16 h-1 bg-rose-600 mx-auto transform -skew-x-12" />
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView">
          <ServiceCard
            icon={CreditCard}
            title="Line of Credit"
            description="Access Net-30 billing cycles. Consolidated monthly statements for fluid capital management."
          />
          <ServiceCard
            icon={Zap}
            title="Price Lock"
            description="5% off Better/Best tiers and fixed wholesale labor rates across our entire partner network."
          />
          <ServiceCard
            icon={Wrench}
            title="Mobile Service"
            description="Yard-based tire replacement. Our mobile units deploy to your location to eliminate downtime."
          />
          <ServiceCard
            icon={Download}
            title="Digital Manifest"
            description="Bulk vehicle upload via CSV. Instant card generation for every driver in your organization."
          />
        </motion.div>
      </section>

      {/* 📊 The Command Table (Compact Style) */}
      <section className="py-20 bg-[#0a0c10] border-y border-white/5 relative">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter">
              System Comparison
            </h2>
            <p className="text-[9px] font-bold text-gray-600 uppercase tracking-[0.3em] mt-1 italic">
              Fleet Protocol vs Standard Retail
            </p>
          </div>

          <div className="bg-black border border-white/5 shadow-2xl overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-rose-600/5 border-b border-white/5">
                  <th className="p-4 text-[9px] font-black uppercase tracking-widest text-rose-500">
                    Metric
                  </th>
                  <th className="p-4 text-[9px] font-black uppercase tracking-widest text-gray-600">
                    Standard
                  </th>
                  <th className="p-4 text-[9px] font-black uppercase tracking-widest text-white">
                    Fleet
                  </th>
                </tr>
              </thead>
              <tbody className="text-[10px] font-bold uppercase italic tracking-widest text-gray-500">
                {[
                  ["Asset Pricing", "Market Rate", "Wholesale Fixed"],
                  ["Deploy Mode", "In-Store Queue", "Mobile Priority"],
                  ["Billing Term", "Due at Service", "Net-30 Options"],
                  ["Support", "Standard Sync", "Dedicated Rep"],
                ].map(([f, s, fl], i) => (
                  <tr
                    key={i}
                    className="border-b border-white/5 hover:bg-rose-600/5 transition-colors">
                    <td className="p-4 text-gray-300">{f}</td>
                    <td className="p-4">{s}</td>
                    <td className="p-4 text-rose-600 flex items-center gap-2">
                      <CheckCircle size={12} /> {fl}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 🏁 Deployment Footer */}
      <section className="py-24 px-4 bg-gradient-to-t from-black to-rose-950/20 text-center relative">
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none mb-8">
            READY FOR <span className="text-rose-600">DEPLOYMENT?</span>
          </h2>
          <CTAButton className="bg-rose-600 py-5 px-10 text-sm">
            Launch Fleet Portal
          </CTAButton>
          <div className="mt-10 flex flex-wrap justify-center gap-6 opacity-40">
            {["Secure Sync", "24h Approval", "Dedicated Support"].map((tag) => (
              <p
                key={tag}
                className="text-[9px] font-black text-white uppercase italic tracking-[0.3em] flex items-center gap-1">
                <ShieldCheck size={12} /> {tag}
              </p>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes scan {
          0% {
            top: 0%;
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }
        .animate-scan {
          animation: scan 4s linear infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
}
