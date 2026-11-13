export const dynamic = "force-dynamic";

import { Suspense } from "react";
import {
  Building2,
  Activity,
  Bell,
  ShieldCheck,
  Download,
  Phone,
  CreditCard,
} from "lucide-react";
import { Button } from "@heroui/button";
import { Card, CardBody } from "@heroui/card";
import { useGetMyFleetProfile } from "@/src/hooks/fleet.hook"; // এটা সার্ভার সাইড হলে সার্ভিস কল হবে

const Page = async () => {
  // দ্রষ্টব্য: সার্ভার কম্পোনেন্টে হুক কাজ করবে না, এখানে সরাসরি সার্ভিস কল করতে হবে।
  // আমি আপাতত তোর UI স্ট্রাকচারটা দিচ্ছি।

  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-8 md:space-y-10 pb-10 overflow-x-hidden">
      {/* 🏎️ Fleet Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-rose-600 mb-1">
            <ShieldCheck size={16} />
            <span className="text-[9px] font-black uppercase tracking-[0.3em] italic">
              Enterprise Command
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Fleet <span className="text-rose-600">Dashboard</span>
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Welcome back. Manage your business fleet and deployment manifests.
          </p>
        </div>

        <div className="flex items-center gap-4 self-start md:self-center">
          <div className="flex flex-col items-end">
            <p className="text-[10px] font-black uppercase text-gray-400 leading-none">
              Account Status
            </p>
            <p className="text-xs font-bold text-emerald-600 italic uppercase">
              Verified Partner
            </p>
          </div>
          <button className="relative p-3 bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:text-rose-600 transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-600 rounded-full border-2 border-white dark:border-[#0f1115]"></span>
          </button>
        </div>
      </div>

      {/* 📊 Fleet Info Grid (The 4 Boxes from your Brief) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* 🔐 Account Info & Fleet Card */}
        <Card className="rounded-[32px] border-none bg-white dark:bg-[#0f1115] shadow-xl p-6">
          <CardBody className="p-0 space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase italic">
                  Fleet Account
                </p>
                <h3 className="text-lg font-black italic uppercase dark:text-white leading-tight mt-1">
                  FAST & RELIABLE MECHANIC
                </h3>
                <p className="text-xs font-mono text-rose-600 font-bold mt-1">
                  #TD-FLT-895
                </p>
              </div>
              <div className="p-3 bg-rose-500/10 rounded-2xl text-rose-600">
                <Building2 size={24} />
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button
                size="sm"
                color="danger"
                variant="flat"
                className="font-bold uppercase italic text-[10px] flex-1 rounded-xl"
                startContent={<Download size={14} />}>
                Download Card
              </Button>
            </div>
          </CardBody>
        </Card>

        {/* 🔧 Product Preferences & Pricing */}
        <Card className="rounded-[32px] border-none bg-rose-600 text-white shadow-xl shadow-rose-600/20 p-6">
          <CardBody className="p-0 space-y-4">
            <p className="text-[10px] font-black text-rose-200 uppercase italic">
              Preferred Pricing Rules
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <p className="text-sm font-black italic uppercase">
                  5% OFF BETTER & BEST TIRES
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <p className="text-sm font-black italic uppercase">
                  RETAIL PRICE ON LABOR
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                <p className="text-sm font-black italic uppercase">
                  CASH OR CREDIT ACCEPTED
                </p>
              </div>
            </div>
          </CardBody>
        </Card>

        {/* 📞 Assigned Fleet Representative */}
        <Card className="rounded-[32px] border-none bg-white dark:bg-[#0f1115] shadow-xl p-6 border-l-4 border-rose-600">
          <CardBody className="p-0 space-y-4">
            <p className="text-[10px] font-black text-gray-400 uppercase italic">
              Assigned Representative
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-100 dark:bg-slate-800 rounded-2xl flex items-center justify-center text-rose-600">
                <Phone size={20} />
              </div>
              <div>
                <p className="font-black italic uppercase text-sm dark:text-white">
                  Alex Johnson
                </p>
                <p className="text-xs font-bold text-gray-500">
                  (561) 232-3230
                </p>
              </div>
            </div>
            <Button
              size="sm"
              variant="light"
              className="w-full font-bold uppercase italic text-[10px] text-rose-600">
              Request Info Change
            </Button>
          </CardBody>
        </Card>
      </div>

      {/* 🛡️ Fleet Activity Logs */}
      <section className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-rose-500/5">
        <div className="p-6 md:p-8 border-b border-gray-50 dark:border-gray-800/50 flex items-center justify-between bg-gradient-to-r from-transparent to-rose-50/30 dark:to-rose-900/5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-rose-600 rounded-xl shadow-lg shadow-rose-600/20">
              <Activity
                size={20}
                className="text-white"
              />
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-gray-900 dark:text-white">
                Deployment <span className="text-rose-600">History</span>
              </h2>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                Monitor your fleet's recent activities
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 md:p-8">
          {/* এখানে তোর LatestSystemActivities কম্পোনেন্ট ইউজ করতে পারবি */}
          <div className="flex flex-col items-center justify-center py-10 text-gray-400 italic">
            <CreditCard
              size={40}
              className="mb-4 opacity-20"
            />
            <p className="text-sm">Fetching latest fleet manifests...</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
