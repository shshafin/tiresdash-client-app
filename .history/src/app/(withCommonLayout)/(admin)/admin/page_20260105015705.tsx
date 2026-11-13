export const dynamic = "force-dynamic";

import { Suspense } from "react";
import GlassCardsCollection from "./_components/GlassCardsCollection";
import LatestSystemActivities from "./_components/LatestSystemActivities";
import LatestSystemActivitiesSkeleton from "./_components/LatestSystemActivitiesSkeleton";
import { Activity, LayoutDashboard, Zap } from "lucide-react";

const Page = async () => {
  return (
    // overflow-x-hidden টাই মেইন ঔষধ যেন ডানে-বামে কোনো স্ক্রলবার না আসে
    <div className="w-full max-w-full overflow-x-hidden space-y-6 md:space-y-10 pb-10 font-sans">
      {/* 🏎️ Dashboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <LayoutDashboard size={16} />
            <span className="text-[9px] font-black uppercase tracking-[0.3em] italic">
              System Overview
            </span>
          </div>
          <h1 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Tiresdash <span className="text-orange-600">Performance</span>
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Live system metrics and operational logs.
          </p>
        </div>

        {/* 🏁 Minimal Status Badge */}
        <div className="flex items-center gap-3 bg-white dark:bg-[#0f1115] px-4 py-2.5 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm self-start sm:self-center">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </div>
          <p className="text-[10px] font-black uppercase italic text-gray-700 dark:text-gray-300 tracking-widest">
            System Active
          </p>
        </div>
      </div>

      {/* 📊 Stats Section */}
      <section className="w-full">
        <GlassCardsCollection />
      </section>

      {/* 🛡️ Activity Logs Section */}
      <section className="bg-white dark:bg-[#0f1115] rounded-[24px] md:rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-gray-50 dark:border-gray-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gray-900 dark:bg-orange-600 rounded-xl">
              <Activity
                size={20}
                className="text-white"
              />
            </div>
            <div>
              <h2 className="text-lg md:text-xl font-black italic uppercase tracking-tight text-gray-900 dark:text-white">
                Latest <span className="text-orange-600">Activities</span>
              </h2>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                Automated System Logs
              </p>
            </div>
          </div>
          {/* বাটন ফেলে দেওয়া হয়েছে */}
        </div>

        <div className="p-4 md:p-8">
          <Suspense fallback={<LatestSystemActivitiesSkeleton />}>
            <LatestSystemActivities />
          </Suspense>
        </div>
      </section>
    </div>
  );
};

export default Page;
