"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Clock,
  CreditCard,
  ArrowRight,
  Zap,
  CheckCircle,
  Truck,
  FileText,
  Wrench,
  Users,
  PhoneCall,
  DollarSign,
  MapPin,
  TrendingDown,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4, ease: "easeOut" },
};

export default function FleetPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#050505] text-gray-900 dark:text-white transition-colors duration-500">
      {/* 🏎️ Hero Section: Deep Rose Dark Theme */}
      <header className="relative pt-28 pb-20 px-4 text-center overflow-hidden bg-[#0a0204]">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-rose-900/60 via-black to-black z-0" />
        <div className="absolute top-0 left-0 w-full h-[1px] bg-rose-500/30 animate-scan z-20" />

        <div className="relative z-30 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}>
            <div className="inline-flex items-center gap-2 bg-rose-600 text-white px-4 py-1 rounded-full mb-6 shadow-lg shadow-rose-600/20">
              <Truck size={14} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Business & Fleet Program
              </span>
            </div>

            <h1 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter text-white leading-tight mb-6">
              Spend Less Time in the Shop, <br />
              <span className="text-rose-600">More Time on the Road.</span>
            </h1>

            <p className="max-w-2xl mx-auto text-sm md:text-base font-medium text-gray-400 leading-relaxed mb-10">
              TiresDash Fleet provides businesses with 5 or more vehicles a
              hassle-free way to manage tires. Get wholesale pricing, priority
              service, and pay later with our flexible billing.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/fleet-portal/register">
                <button className="px-8 py-4 bg-rose-600 hover:bg-white hover:text-rose-600 text-white font-black uppercase italic tracking-widest text-sm transition-all duration-300 shadow-xl">
                  Join the Fleet Program
                </button>
              </Link>
              <Link
                href="/fleet-portal/login"
                className="text-sm font-bold text-gray-400 hover:text-white transition-all underline underline-offset-4">
                Already a member? Login here
              </Link>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 🛠️ How It Works (Simple Steps) */}
      <section className="py-20 max-w-7xl mx-auto px-4 text-center">
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-black uppercase italic tracking-tighter">
            How It <span className="text-rose-600">Works</span>
          </h2>
          <p className="text-gray-500 mt-2 font-medium italic">
            Setting up your fleet account is quick and easy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              step: "01",
              title: "Apply Online",
              desc: "Fill out our simple form with your business details and fleet size (minimum 5 vehicles).",
            },
            {
              step: "02",
              title: "Get Approved",
              desc: "Our team will review your application and verify your business within 24 hours.",
            },
            {
              step: "03",
              title: "Start Saving",
              desc: "Access your dashboard, add your vehicles, and book services at wholesale rates.",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="relative group p-8 bg-gray-50 dark:bg-[#0f1115] rounded-3xl border border-transparent hover:border-rose-600/20 transition-all">
              <span className="text-6xl font-black text-rose-600/10 absolute top-4 right-8 group-hover:text-rose-600/20">
                {item.step}
              </span>
              <h3 className="text-xl font-bold uppercase italic mb-4 text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 📊 Detailed Benefits Section */}
      <section className="py-20 bg-gray-50 dark:bg-[#08090a] border-y border-gray-100 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase italic tracking-tighter leading-none mb-6">
                Why Choose <br />
                <span className="text-rose-600">TiresDash Fleet?</span>
              </h2>
              <p className="text-gray-500 font-medium mb-10 italic">
                We understand that every minute your vehicle sits in a shop is
                money lost. Our program is built to eliminate that friction.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: DollarSign,
                    t: "Wholesale Pricing",
                    d: "Save 5% on tires and get special labor rates.",
                  },
                  {
                    icon: Clock,
                    t: "Priority Service",
                    d: "Skip the line. Fleet vehicles get the next available bay.",
                  },
                  {
                    icon: CreditCard,
                    t: "Flexible Billing",
                    d: "Net-30 payment options. No need for driver credit cards.",
                  },
                  {
                    icon: Wrench,
                    t: "Mobile Service",
                    d: "We come to your yard or job site to service tires.",
                  },
                  {
                    icon: FileText,
                    t: "Service History",
                    d: "Digital records for every vehicle in your fleet.",
                  },
                  {
                    icon: PhoneCall,
                    t: "Dedicated Rep",
                    d: "One person to handle all your bookings and billing.",
                  },
                ].map((f, i) => (
                  <div
                    key={i}
                    className="flex gap-3">
                    <div className="shrink-0 size-10 rounded-lg bg-rose-600/10 flex items-center justify-center text-rose-600">
                      <f.icon size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase italic">
                        {f.t}
                      </h4>
                      <p className="text-[11px] text-gray-500 font-bold uppercase leading-tight">
                        {f.d}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-rose-600/5 rounded-full blur-3xl" />
              <div className="relative bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-white/5 shadow-2xl">
                <h3 className="text-2xl font-black uppercase italic mb-6">
                  The Savings <span className="text-rose-600">Calculator</span>
                </h3>
                <div className="space-y-4">
                  <div className="flex justify-between p-4 bg-gray-50 dark:bg-black rounded-2xl">
                    <span className="text-xs font-bold uppercase">
                      Average Downtime Save
                    </span>
                    <span className="text-rose-600 font-black italic">
                      15.5 Hours/Mo
                    </span>
                  </div>
                  <div className="flex justify-between p-4 bg-gray-50 dark:bg-black rounded-2xl">
                    <span className="text-xs font-bold uppercase">
                      Program Tire Discount
                    </span>
                    <span className="text-rose-600 font-black italic">
                      5% - 10% OFF
                    </span>
                  </div>
                  <div className="flex justify-between p-4 bg-gray-50 dark:bg-black rounded-2xl">
                    <span className="text-xs font-bold uppercase">
                      Billing Cycle
                    </span>
                    <span className="text-rose-600 font-black italic">
                      30 Days (Net-30)
                    </span>
                  </div>
                </div>
                <p className="mt-6 text-[10px] text-gray-400 uppercase font-bold italic">
                  *Based on average fleet of 10 delivery vans.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🛡️ Requirements (Clear & Simple) */}
      <section className="py-20 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-black uppercase italic mb-10">
          Program Requirements
        </h2>
        <div className="grid sm:grid-cols-3 gap-8">
          <div className="space-y-2">
            <Truck
              className="mx-auto text-rose-600"
              size={32}
            />
            <h4 className="font-bold uppercase italic text-sm">5+ Vehicles</h4>
            <p className="text-xs text-gray-500 font-medium">
              Business must own/lease 5 or more vehicles.
            </p>
          </div>
          <div className="space-y-2">
            <ShieldCheck
              className="mx-auto text-rose-600"
              size={32}
            />
            <h4 className="font-bold uppercase italic text-sm">
              Verified Business
            </h4>
            <p className="text-xs text-gray-500 font-medium">
              A valid EIN (Tax ID) is required for billing.
            </p>
          </div>
          <div className="space-y-2">
            <MapPin
              className="mx-auto text-rose-600"
              size={32}
            />
            <h4 className="font-bold uppercase italic text-sm">Service Area</h4>
            <p className="text-xs text-gray-500 font-medium">
              Available nationwide at all participating centers.
            </p>
          </div>
        </div>
      </section>

      {/* 🏁 Final CTA */}
      <section className="py-32 px-4 bg-gradient-to-br from-rose-700 via-rose-900 to-black text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
        <div className="relative z-10 max-w-4xl mx-auto text-white">
          <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 leading-none">
            Ready to Streamline <br /> Your Fleet?
          </h2>
          <p className="text-sm md:text-base font-bold uppercase italic mb-12 opacity-80">
            Join hundreds of businesses saving time and money every day.
          </p>
          <Link href="/fleet-portal/register">
            <button className="px-10 py-5 bg-white text-rose-600 hover:bg-black hover:text-white font-black uppercase italic tracking-[0.2em] text-sm transition-all shadow-2xl">
              Apply for Fleet Account Now
            </button>
          </Link>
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
