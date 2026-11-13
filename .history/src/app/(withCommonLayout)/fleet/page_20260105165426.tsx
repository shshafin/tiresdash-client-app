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
  UserCheck,
  ClipboardCheck,
  Activity,
  PhoneCall,
} from "lucide-react";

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
      className={`inline-flex items-center px-8 py-4 bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black uppercase italic tracking-widest text-xs rounded-none skew-x-[-12deg] shadow-[0_15px_30px_rgba(225,29,72,0.3)] transition-all duration-500 cursor-pointer ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}>
      <span className="skew-x-[12deg] flex items-center gap-2">
        {children} <ArrowRight size={16} />
      </span>
    </motion.span>
  </Link>
);

const FeatureItem = ({ icon: Icon, title, description }: any) => (
  <motion.div
    className="flex gap-4 p-4 bg-gray-50 dark:bg-white/5 border border-transparent hover:border-rose-600/30 transition-all"
    variants={fadeInUp}>
    <div className="shrink-0 size-10 rounded-lg bg-rose-600/10 flex items-center justify-center text-rose-600">
      <Icon size={20} />
    </div>
    <div>
      <h3 className="text-sm font-black uppercase italic text-gray-900 dark:text-white mb-1">
        {title}
      </h3>
      <p className="text-[11px] font-bold text-gray-500 dark:text-gray-400 uppercase italic leading-tight">
        {description}
      </p>
    </div>
  </motion.div>
);

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-500">
      {/* 🏎️ Hero Section: Ultra-Dark Rose Gradient */}
      <header className="relative pt-28 pb-24 px-4 text-center overflow-hidden bg-[#080103]">
        {/* Carbon Pattern Layer */}
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-10" />

        {/* Deep Multi-Layered Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-rose-950/80 via-black to-black z-0" />
        <div className="absolute inset-0 bg-gradient-to-tr from-rose-900/20 via-transparent to-transparent z-0" />

        {/* Dynamic Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[300px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-rose-900/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Tactical Scan Line (White-Rose) */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-rose-500/40 animate-scan z-20 pointer-events-none" />

        <div className="relative z-30 max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            animate="whileInView"
            variants={staggerContainer}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-rose-600/10 backdrop-blur-md text-rose-500 px-4 py-1.5 transform -skew-x-12 mb-6 border border-rose-500/20 shadow-[0_0_20px_rgba(225,29,72,0.1)]">
              <Truck
                size={14}
                className="animate-pulse"
              />
              <span className="font-black uppercase italic text-[9px] tracking-[0.4em]">
                Fleet Authorization Required
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-9xl font-black uppercase italic tracking-tighter text-white leading-[0.8] mb-8">
              MAXIMIZE <br />{" "}
              <span className="text-rose-600 drop-shadow-[0_0_35px_rgba(225,29,72,0.5)]">
                UPTIME.
              </span>
            </h1>

            <p className="max-w-2xl mx-auto text-[11px] md:text-[13px] font-black uppercase italic text-gray-400 tracking-[0.2em] leading-relaxed mb-12">
              The Intelligent Solution for Enterprise Logistics.
              <br />
              Nationwide Mobile Deployment & Preferential Corporate Rates.
            </p>

            <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
              <CTAButton>Request Manifest Access</CTAButton>
              <Link
                href="/fleet-portal/login"
                className="text-[10px] font-black uppercase italic text-gray-600 hover:text-rose-500 tracking-widest transition-all border-b border-transparent hover:border-rose-500/50 pb-1">
                Authorized Partner Login
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 🛠️ How it Works: Step-by-Step Guide */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
            The <span className="text-rose-600">Onboarding</span> Process
          </h2>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">
            Efficiency from Day 1
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          <div className="hidden md:block absolute top-10 left-0 w-full h-[1px] bg-gray-100 dark:bg-white/5 -z-10" />

          {[
            {
              icon: ClipboardCheck,
              t: "Register",
              d: "Submit your business and fleet profile (Min. 5 units).",
            },
            {
              icon: UserCheck,
              t: "Verification",
              d: "Our team clears your account for wholesale billing within 24h.",
            },
            {
              icon: Activity,
              t: "Asset Sync",
              d: "Upload your vehicle manifest and unlock preferential rates.",
            },
            {
              icon: Wrench,
              t: "Deployment",
              d: "Schedule on-site mobile service or in-store priority repairs.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="text-center group">
              <div className="size-20 rounded-2xl bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-white/5 flex items-center justify-center mx-auto mb-6 group-hover:border-rose-600 group-hover:shadow-[0_15px_30px_rgba(225,29,72,0.15)] transition-all">
                <step.icon
                  size={28}
                  className="text-rose-600"
                />
              </div>
              <h3 className="text-sm font-black uppercase italic mb-2 tracking-tight">
                {step.t}
              </h3>
              <p className="text-[10px] font-bold text-gray-500 uppercase italic px-4 leading-tight opacity-70">
                {step.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 📊 Strategic Benefits Grid */}
      <section className="py-20 bg-gray-50 dark:bg-[#08090a] border-y border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter leading-none">
                Enterprise <br />
                <span className="text-rose-600">Privileges.</span>
              </h2>
              <p className="text-xs font-bold text-gray-500 uppercase italic tracking-widest mb-6">
                Optimized for high-velocity operations.
              </p>
              <div className="p-6 bg-rose-600 text-white rounded-none skew-x-[-6deg] shadow-lg">
                <p className="skew-x-[6deg] text-[10px] font-black uppercase italic tracking-widest leading-tight">
                  "The mobile yard service changed our logistics game entirely."
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FeatureItem
                icon={CreditCard}
                title="Net-30 Billing"
                description="Flexible billing cycles and consolidated monthly statements."
              />
              <FeatureItem
                icon={Zap}
                title="Wholesale Rates"
                description="Fixed 5% tire discounts and preferential labor pricing."
              />
              <FeatureItem
                icon={Wrench}
                title="On-Site Mobile"
                description="We come to your yard. Eliminate driver downtime completely."
              />
              <FeatureItem
                icon={BarChart3}
                title="Asset Tracking"
                description="Full tire wear history and maintenance analytics for every unit."
              />
              <FeatureItem
                icon={FileText}
                title="Bulk Enrollment"
                description="Import manifests via CSV for high-speed deployment."
              />
              <FeatureItem
                icon={PhoneCall}
                title="Direct Line"
                description="Assigned fleet specialist to manage your account needs."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 🛡️ Enrollment Guidelines */}
      <section className="py-20 max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-white/10 p-10 rounded-[40px] shadow-2xl relative overflow-hidden text-center">
          <div className="absolute top-0 right-0 p-6 opacity-[0.03]">
            <ShieldCheck size={140} />
          </div>
          <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-10 inline-block border-b-2 border-rose-600 pb-1">
            Enrollment Guidelines
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                q: "Unit Count",
                a: "Minimum 5 commercial units required for account authorization.",
              },
              {
                q: "Entity Verification",
                a: "Business EIN / Tax ID required for credit line setup.",
              },
              {
                q: "Regional Access",
                a: "Nationwide store network with regional mobile deployment.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="space-y-2">
                <p className="text-[11px] font-black text-rose-600 uppercase italic tracking-widest">
                  {item.q}
                </p>
                <p className="text-[10px] font-bold text-gray-400 uppercase italic leading-tight">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🏁 Final Authorization CTA */}
      <section className="py-32 px-4 bg-gradient-to-br from-rose-800 via-rose-950 to-black text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-none mb-10">
            SYSTEMS <span className="text-rose-500">ONLINE.</span>
          </h2>
          <CTAButton className="bg-rose-600 text-white hover:bg-white hover:text-rose-600 border-0">
            Initiate Application
          </CTAButton>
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
      `}</style>
    </div>
  );
}
