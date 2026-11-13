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
  Globe,
  BarChart3,
  CheckCircle,
  Truck,
  Users,
  Briefcase,
  FileText,
  Calendar,
  Wrench,
  Download,
} from "lucide-react";

// 🏎️ Tactical Variants for smooth reveal
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: "easeOut" },
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
};

// 🛰️ Fleet-Specific Button
const CTAButton = ({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => (
  <Link href="/fleet-portal/register">
    <motion.span
      className={`inline-flex items-center px-8 py-4 bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black uppercase italic tracking-widest text-xs rounded-none skew-x-[-12deg] shadow-lg transition-all duration-500 cursor-pointer ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}>
      <span className="skew-x-[12deg] flex items-center gap-2">
        {children} <ArrowRight size={16} />
      </span>
    </motion.span>
  </Link>
);

const ServiceCard = ({ icon: Icon, title, description }: any) => (
  <motion.div
    className="group relative bg-white dark:bg-[#0f1115] p-8 rounded-3xl border border-gray-100 dark:border-white/5 transition-all duration-500 hover:shadow-2xl hover:shadow-rose-600/10 hover:-translate-y-2 overflow-hidden"
    variants={fadeInUp}>
    <div className="absolute top-0 right-0 p-4 opacity-[0.05] rotate-12 group-hover:opacity-10 transition-opacity">
      <Icon size={100} />
    </div>
    <div className="size-14 rounded-2xl bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center mb-6 text-rose-600 group-hover:bg-rose-600 group-hover:text-white transition-all">
      <Icon size={28} />
    </div>
    <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase italic tracking-tighter mb-3">
      {title}
    </h3>
    <p className="text-sm font-medium text-gray-500 dark:text-gray-400 leading-relaxed italic">
      {description}
    </p>
  </motion.div>
);

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-[#fafafa] dark:bg-[#050505] text-gray-900 dark:text-white">
      {/* 🏎️ Hero Section: Enterprise Focus */}
      <header className="relative pt-32 pb-40 px-4 text-center overflow-hidden bg-gradient-to-br from-gray-900 via-[#0a0c10] to-black">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />

        <div className="relative z-20 max-w-7xl mx-auto">
          <motion.div
            initial="initial"
            animate="whileInView"
            variants={staggerContainer}>
            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 bg-rose-600 text-white px-5 py-2 transform -skew-x-12 mb-8">
              <Truck
                size={16}
                className="animate-pulse fill-current"
              />
              <span className="font-black uppercase italic text-[10px] tracking-[0.4em]">
                Enterprise Fleet Management
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-white leading-none mb-8">
              KEEP YOUR BUSINESS <br />
              <span className="text-rose-600">IN MOTION.</span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="max-w-3xl mx-auto text-sm md:text-base font-bold uppercase italic text-gray-400 tracking-widest leading-relaxed mb-12">
              The only fleet program that combines nationwide mobile tire
              service,
              <br className="hidden md:block" />
              preferential pricing, and real-time asset management in one
              portal.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <CTAButton>Apply for Fleet Account</CTAButton>
              <Link
                href="/fleet-portal/login"
                className="text-white font-black uppercase italic tracking-widest text-xs hover:text-rose-600 transition-colors">
                Already a partner? Sign In
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </header>

      {/* 📊 Core Value Grid */}
      <section className="py-32 max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-6">
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter mb-4 leading-none">
              Strategic <span className="text-rose-600">Benefits</span>
            </h2>
            <p className="text-sm font-bold text-gray-500 uppercase italic tracking-[0.2em]">
              Designed for fleets of 5+ vehicles. Scaling with your growth.
            </p>
          </div>
          <div className="h-1 w-32 bg-rose-600 transform -skew-x-12" />
        </div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView">
          <ServiceCard
            icon={CreditCard}
            title="Consolidated Billing"
            description="Access Net-15 or Net-30 billing cycles. Pay per vehicle or via a single monthly statement for your entire fleet."
          />
          <ServiceCard
            icon={BarChart3}
            title="Fixed Pricing"
            description="Forget market fluctuations. Benefit from 5% off better/best tires and wholesale labor rates nationwide."
          />
          <ServiceCard
            icon={Wrench}
            title="Mobile pit stops"
            description="Our mobile units come to your yard or job site. Minimize driver downtime and maximize operational hours."
          />
          <ServiceCard
            icon={FileText}
            title="Simplified Reporting"
            description="Bulk upload vehicle manifests (CSV) and track tire wear patterns across your entire business ecosystem."
          />
          <ServiceCard
            icon={Calendar}
            title="Priority Scheduling"
            description="Dedicated service slots for fleet vehicles. Submit POs directly through the portal for instant authorization."
          />
          <ServiceCard
            icon={Users}
            title="Assigned Rep"
            description="A direct line to a dedicated fleet specialist who manages your account and handles emergency requests."
          />
        </motion.div>
      </section>

      {/* 🛠️ Tactical Comparison */}
      <section className="py-32 bg-gray-100 dark:bg-[#0a0c10] border-y border-gray-200 dark:border-white/5">
        <div className="max-w-5xl mx-auto px-4">
          <div className="bg-white dark:bg-[#0f1115] rounded-[40px] shadow-2xl overflow-hidden">
            <div className="p-10 border-b border-gray-100 dark:border-white/5 text-center">
              <h2 className="text-3xl font-black uppercase italic tracking-tighter">
                Fleet Portal vs Retail
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 dark:bg-white/5 uppercase italic text-[10px] font-black tracking-widest text-gray-500">
                    <th className="p-8">Feature Protocol</th>
                    <th className="p-8">Retail Customer</th>
                    <th className="p-8 text-rose-600">Fleet Partner</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-bold uppercase italic tracking-widest">
                  {[
                    ["Pricing Logic", "Market Retail", "Preferential/Fixed"],
                    ["Payment Mode", "Instant Payment", "Net-30 / Credit Line"],
                    ["Maintenance", "In-Store Only", "On-Site Mobile Service"],
                    ["Service Slot", "Standard Queue", "VIP Priority Access"],
                    [
                      "Account Dashboard",
                      "Simple Orders",
                      "Full Asset Management",
                    ],
                  ].map(([f, s, fl], i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-50 dark:border-white/5 last:border-0">
                      <td className="p-8 text-gray-400">{f}</td>
                      <td className="p-8 text-gray-500">{s}</td>
                      <td className="p-8 text-rose-600 flex items-center gap-2">
                        <CheckCircle size={16} /> {fl}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 🏁 Final CTA */}
      <section className="py-40 px-4 text-center relative bg-rose-600">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="relative z-10 max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-none mb-10">
            OPTIMIZE YOUR <br />
            FLEET TODAY.
          </h2>
          <CTAButton className="bg-white text-rose-600 hover:bg-black hover:text-white border-0 py-6 px-12 text-lg">
            Create Fleet Manifest
          </CTAButton>
          <div className="mt-12 flex flex-wrap justify-center gap-8 opacity-60">
            <p className="flex items-center gap-2 text-[10px] font-black text-white uppercase italic tracking-widest">
              <ShieldCheck size={16} /> Secure Enrollment
            </p>
            <p className="flex items-center gap-2 text-[10px] font-black text-white uppercase italic tracking-widest">
              <Clock size={16} /> 24-Hour Approval
            </p>
            <p className="flex items-center gap-2 text-[10px] font-black text-white uppercase italic tracking-widest">
              <Download size={16} /> Digital Fleet Card
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
