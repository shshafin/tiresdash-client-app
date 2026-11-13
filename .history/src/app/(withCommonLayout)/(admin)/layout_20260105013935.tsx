import Sidebar from "@/src/components/UI/sidebar";
import { ReactNode } from "react";

const layout = ({ children }: { children: ReactNode }) => {
  return (
    // কন্টেইনারের বদলে এখানে ডিরেক্ট ফুল উইডথ র‍্যাপার ইউজ করা বেস্ট
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#08090a]">
      <div className="flex w-full min-h-screen">
        {/* 🏎️ Sidebar: Fixed width on Desktop, Hidden/Toggle on Mobile */}
        <div className="hidden md:block w-72 lg:w-80 h-screen sticky top-0 overflow-y-auto border-r border-gray-100 dark:border-gray-800">
          <Sidebar />
        </div>

        {/* 🏁 Main Content: Takes all remaining space */}
        <div className="flex-1 flex flex-col min-w-0">
          <main className="p-4 md:p-8 w-full max-w-[1920px] mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default layout;
