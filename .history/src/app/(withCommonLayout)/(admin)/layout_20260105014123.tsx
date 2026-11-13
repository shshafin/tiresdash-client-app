"use client";

import Sidebar from "@/src/components/UI/sidebar";
import { ReactNode, useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Layout = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-slate-50 dark:bg-[#08090a] flex flex-col md:flex-row">
      {/* 📱 Mobile Header (Only visible on mobile) */}
      <div className="md:hidden flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] border-b border-gray-100 dark:border-gray-800 sticky top-0 z-50">
        <h2 className="font-black italic uppercase text-orange-600">
          TiresDash
        </h2>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 bg-orange-600 text-white rounded-lg">
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* 🏎️ Sidebar: Desktop (Natural height, no scrollbar) */}
      <div className="hidden md:block w-72 lg:w-85 border-r border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115]">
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
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] md:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white dark:bg-[#0f1115] z-[70] md:hidden overflow-y-auto">
              <div className="p-4 flex justify-end">
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-gray-500">
                  <X size={24} />
                </button>
              </div>
              <Sidebar />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* 🏁 Main Content: Takes all remaining space */}
      <div className="flex-1 min-w-0">
        <main className="p-4 md:p-10 w-full max-w-[1920px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
