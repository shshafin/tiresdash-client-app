export const dynamic = "force-dynamic";

import { Suspense } from "react";
import GlassCardsCollection from "./_components/GlassCardsCollection";
import LatestSystemActivities from "./_components/LatestSystemActivities";
import LatestSystemActivitiesSkeleton from "./_components/LatestSystemActivitiesSkeleton";
import { Zap, Activity, LayoutDashboard } from "lucide-react";

const Page = async () => {
  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-10 pb-10">
      {/* 🏎️ Dashboard Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-orange-600 mb-1">
            <LayoutDashboard size={18} />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic">
              System Overview
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Performance <span className="text-orange-600">Dashboard</span>
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Monitoring Tiresdash system activities and fleet metrics.
          </p>
        </div>

        {/* 🏁 Quick Status Badge (USA Style) */}
        <div className="flex items-center gap-3 bg-white dark:bg-[#0f1115] p-3 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
            <Zap
              size={20}
              className="fill-green-500"
            />
          </div>
          <div>
            <p className="text-[9px] font-black uppercase text-gray-400 leading-none">
              System Status
            </p>
            <p className="text-sm font-black uppercase italic text-green-500">
              All Systems Go
            </p>
          </div>
        </div>
      </div>

      {/* 📊 Stats Section (Glass Cards) */}
      <section className="relative">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-600/5 rounded-full blur-[100px] pointer-events-none" />
        <GlassCardsCollection />
      </section>

      {/* 🛡️ Activity Logs Section */}
      <section className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden">
        <div className="p-6 md:p-8 border-b border-gray-50 dark:border-gray-800/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gray-900 dark:bg-orange-600 rounded-xl shadow-lg shadow-orange-600/20">
              <Activity
                size={20}
                className="text-white"
              />
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-gray-900 dark:text-white">
                Recent <span className="text-orange-600">Activities</span>
              </h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                Real-time system logs
              </p>
            </div>
          </div>

          <button className="hidden sm:block text-[10px] font-black uppercase italic text-gray-400 hover:text-orange-600 transition-colors tracking-widest border-b-2 border-transparent hover:border-orange-600">
            View All Logs
          </button>
        </div>

        <div className="p-2 md:p-6">
          <Suspense fallback={<LatestSystemActivitiesSkeleton />}>
            <LatestSystemActivities />
          </Suspense>
        </div>
      </section>
    </div>
  );
};

export default Page;
