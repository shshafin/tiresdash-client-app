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
      className={`inline-flex items-center px-8 py-4 bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black uppercase italic tracking-widest text-xs rounded-none skew-x-[-12deg] shadow-xl transition-all duration-500 cursor-pointer ${className}`}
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
      {/* 🏎️ Hero Section */}
      <header className="relative pt-24 pb-20 px-4 text-center overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-rose-500/30 animate-scan pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-rose-600/10 rounded-full blur-[120px] animate-pulse" />

        <div className="relative z-20 max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            animate="whileInView"
            variants={staggerContainer}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-rose-600 text-white px-4 py-1 transform -skew-x-12 mb-6">
              <Truck
                size={14}
                className="animate-pulse"
              />
              <span className="font-black uppercase italic text-[9px] tracking-[0.4em]">
                TiresDash Business Class
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-[0.85] mb-6">
              SMART FLEET <br />{" "}
              <span className="text-rose-600">MANAGEMENT.</span>
            </h1>

            <p className="max-w-2xl mx-auto text-[11px] md:text-sm font-bold uppercase italic text-gray-400 tracking-widest leading-relaxed mb-10">
              Stop wasting hours at the shop. Get preferential pricing, mobile
              on-site service, and a dedicated dashboard to track every vehicle
              in your fleet.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <CTAButton>Get Started for Free</CTAButton>
              <Link
                href="/fleet-portal/login"
                className="text-[10px] font-black uppercase italic text-gray-500 hover:text-rose-600 tracking-widest underline decoration-rose-600/30 underline-offset-4">
                Already a partner? Login
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 🛠️ How it Works: Step-by-Step Guide */}
      <section className="py-20 max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter mb-4">
            How it <span className="text-rose-600">Works</span>
          </h2>
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">
            Your journey from application to full deployment
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute top-10 left-0 w-full h-[1px] bg-gray-100 dark:bg-white/5 -z-10" />

          {[
            {
              icon: ClipboardCheck,
              t: "Submit Application",
              d: "Tell us about your business and fleet size (Min. 5 vehicles).",
            },
            {
              icon: UserCheck,
              t: "Admin Review",
              d: "Our team verifies your info and approves your account within 24 hours.",
            },
            {
              icon: Activity,
              t: "Portal Sync",
              d: "Gain access to wholesale pricing and upload your vehicle manifest.",
            },
            {
              icon: Wrench,
              t: "Service on Demand",
              d: "Book mobile services or in-store repairs with VIP priority.",
            },
          ].map((step, i) => (
            <div
              key={i}
              className="text-center group">
              <div className="size-20 rounded-full bg-white dark:bg-[#0f1115] border-2 border-gray-100 dark:border-white/5 flex items-center justify-center mx-auto mb-6 group-hover:border-rose-600 group-hover:shadow-[0_0_20px_rgba(225,29,72,0.2)] transition-all">
                <step.icon
                  size={30}
                  className="text-rose-600"
                />
              </div>
              <h3 className="text-sm font-black uppercase italic mb-2">
                {step.t}
              </h3>
              <p className="text-[10px] font-bold text-gray-500 uppercase italic px-4 leading-relaxed">
                {step.d}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 📊 Strategic Benefits Grid */}
      <section className="py-20 bg-gray-50 dark:bg-[#0a0c10] border-y border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-4xl font-black uppercase italic tracking-tighter leading-none">
                The Fleet <br />
                <span className="text-rose-600">Advantage.</span>
              </h2>
              <p className="text-xs font-bold text-gray-500 uppercase italic tracking-widest mb-6">
                Tailored for logistics, delivery, and service businesses.
              </p>
              <div className="p-6 bg-rose-600 text-white rounded-none skew-x-[-6deg]">
                <p className="skew-x-[6deg] text-[10px] font-black uppercase italic tracking-widest">
                  "TiresDash saved our delivery fleet 15 hours of shop-time in
                  the first month alone."
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <FeatureItem
                icon={CreditCard}
                title="Net-30 Billing"
                description="Pay via consolidated monthly statements instead of individual service transactions."
              />
              <FeatureItem
                icon={Zap}
                title="Preferential Pricing"
                description="Lock in 5% off tires and discounted labor rates across all certified locations."
              />
              <FeatureItem
                icon={Wrench}
                title="Mobile pit stops"
                description="We come to you. Service your fleet at your yard while your drivers are off-duty."
              />
              <FeatureItem
                icon={BarChart3}
                title="Asset Tracking"
                description="Monitor tire wear, service history, and upcoming maintenance for every unit."
              />
              <FeatureItem
                icon={FileText}
                title="Bulk Upload"
                description="Import your entire vehicle list via CSV for instant manifest generation."
              />
              <FeatureItem
                icon={PhoneCall}
                title="Dedicated Support"
                description="Direct access to a Fleet Specialist to handle your urgent scheduling needs."
              />
            </div>
          </div>
        </div>
      </section>

      {/* 🛡️ Fleet Requirements Section */}
      <section className="py-24 max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-white/10 p-10 rounded-[40px] shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-10">
            <ShieldCheck size={100} />
          </div>
          <h2 className="text-2xl font-black uppercase italic tracking-tighter mb-8 flex items-center gap-3">
            <Target className="text-rose-600" /> Enrollment Protocol
          </h2>

          <div className="space-y-6">
            {[
              {
                q: "Minimum Fleet Size",
                a: "You must operate at least 5 commercial vehicles to qualify for a Fleet Account.",
              },
              {
                q: "Documentation",
                a: "Valid Business Name and Tax ID (EIN) are required for Net-billing authorization.",
              },
              {
                q: "Approved Locations",
                a: "Mobile service availability depends on your regional yard coordinates.",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="border-b border-gray-50 dark:border-white/5 pb-4">
                <p className="text-[10px] font-black text-rose-600 uppercase italic tracking-widest mb-1">
                  {item.q}
                </p>
                <p className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase italic">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🏁 Final Authorization CTA */}
      <section className="py-32 px-4 bg-gradient-to-br from-rose-600 to-black text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none mb-10">
            START YOUR{" "}
            <span className="text-rose-600 bg-white px-2">MANIFEST.</span>
          </h2>
          <CTAButton className="bg-black text-white hover:bg-white hover:text-black">
            Authorize My Fleet
          </CTAButton>
          <div className="mt-10 flex flex-wrap justify-center gap-8 opacity-60">
            <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase italic tracking-[0.2em]">
              <Download size={14} /> Download Fleet Card
            </div>
            <div className="flex items-center gap-2 text-[10px] font-black text-white uppercase italic tracking-[0.2em]">
              <ShieldCheck size={14} /> 24h Verification
            </div>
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
      `}</style>
    </div>
  );
}
