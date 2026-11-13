"use client";

import Sidebar from "@/src/components/UI/sidebar";
import { ReactNode, useState, useEffect } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { usePathname } from "next/navigation";

export default function FleetLayout({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // 🚀 রাউট চেঞ্জ হলে মোবাইল মেনু অটো ক্লোজ হবে
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#08090a] flex flex-col md:flex-row font-sans">
      {/* 📱 Mobile Top Bar (Fleet Dashboard) */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] border-b border-gray-100 dark:border-gray-800 sticky top-0 z-[100] shadow-sm">
        <div className="flex items-center gap-2">
          <div className="bg-rose-600 p-1.5 rounded-lg">
            <ChevronRight
              className="text-white"
              size={16}
            />
          </div>
          <h2 className="font-black italic uppercase text-sm tracking-tighter dark:text-white text-rose-600">
            Fleet Portal
          </h2>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors">
          {isOpen ? (
            <X
              size={24}
              className="text-rose-600"
            />
          ) : (
            <Menu
              size={24}
              className="text-gray-600"
            />
          )}
        </button>
      </div>

      {/* 🏎️ Desktop Sidebar (Fixed width, no overflow) */}
      <div className="hidden md:block w-72 lg:w-85 bg-white dark:bg-[#0f1115] border-r border-gray-100 dark:border-gray-800">
        {/* এখানে তোর Sidebar কম্পোনেন্টে fleetLinks পাস করিস যদি ডাইনামিক করা থাকে */}
        <Sidebar />
      </div>

      {/* 📱 Mobile Sidebar Overlay (Drawer) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md z-[110] md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[85%] max-w-[320px] bg-white dark:bg-[#0f1115] z-[120] md:hidden overflow-y-auto shadow-2xl">
              <div className="p-6 flex items-center justify-between border-b border-gray-50 dark:border-gray-800">
                <span className="font-black italic uppercase text-rose-600 tracking-tighter">
                  Fleet Enterprise
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-gray-400 hover:text-rose-600">
                  <X size={20} />
                </button>
              </div>
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 🏁 Main Content Area */}
      <div className="flex-1 min-w-0">
        <main className="p-4 md:p-10 w-full max-w-[1920px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
