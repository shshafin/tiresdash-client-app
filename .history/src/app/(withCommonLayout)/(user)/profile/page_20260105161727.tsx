export const dynamic = "force-dynamic";

import { Suspense } from "react";
import LatestSystemActivitiesSkeleton from "../../(admin)/admin/_components/LatestSystemActivitiesSkeleton";
import LatestSystemActivities from "../../(admin)/admin/_components/LatestSystemActivities";
import GlassCardsCollectionUser from "./_components/GlassCardCollection";
import { User, Activity, Bell } from "lucide-react";

const Page = async () => {
  return (
    <div className="w-full max-w-[1600px] mx-auto space-y-8 md:space-y-10 pb-10 overflow-x-hidden">
      {/* 🏎️ User Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 dark:border-gray-800 pb-8">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-600 mb-1">
            <User size={16} />
            <span className="text-[9px] font-black uppercase tracking-[0.3em] italic">
              Driver Central
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            User <span className="text-blue-600">Dashboard</span>
          </h1>
          <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 font-medium italic">
            Manage your fleet, track orders, and monitor vehicle health.
          </p>
        </div>

        {/* 🔔 Notifications/Status Toggle */}
        <div className="flex items-center gap-4 self-start md:self-center">
          <div className="flex flex-col items-end">
            <p className="text-[10px] font-black uppercase text-gray-400 leading-none">
              Status
            </p>
            <p className="text-xs font-bold text-blue-600 italic">
              Active Member
            </p>
          </div>
          <button className="relative p-3 bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-2xl shadow-sm hover:text-blue-600 transition-colors">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-[#0f1115]"></span>
          </button>
        </div>
      </div>

      {/* 📊 User Stats (Glass Cards) */}
      <section>
        <GlassCardsCollectionUser />
      </section>

      {/* 🛡️ Activity Logs Section */}
      <section className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden transition-all hover:shadow-2xl hover:shadow-blue-500/5">
        <div className="p-6 md:p-8 border-b border-gray-50 dark:border-gray-800/50 flex items-center justify-between bg-gradient-to-r from-transparent to-blue-50/30 dark:to-blue-900/5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/20">
              <Activity
                size={20}
                className="text-white"
              />
            </div>
            <div>
              <h2 className="text-xl font-black italic uppercase tracking-tight text-gray-900 dark:text-white">
                Recent <span className="text-blue-600">History</span>
              </h2>
              <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">
                Your latest interactions
              </p>
            </div>
          </div>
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
