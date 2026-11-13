"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type LinkItem = {
  href: string;
  label: string;
  icon?: React.ReactNode;
};

type SidebarGroup = {
  label: string;
  links: LinkItem[];
};

export const SidebarOptions = ({ groups }: { groups: SidebarGroup[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0); // প্রথমটা ডিফল্ট ওপেন রাখলাম

  const handleFolderToggle = (index: number) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="flex flex-col gap-2 w-full px-1">
      {groups.map((group, idx) => (
        <Folder
          key={idx}
          index={idx}
          label={group.label}
          links={group.links}
          isOpen={openIndex === idx}
          onToggle={handleFolderToggle}
        />
      ))}
    </div>
  );
};

const Folder = ({ label, links, isOpen, onToggle, index }: any) => {
  const pathname = usePathname();

  return (
    <div className="mb-2">
      {/* 🏎️ Folder Header */}
      <button
        onClick={() => onToggle(index)}
        className={`w-full flex justify-between items-center px-4 py-3 text-[11px] font-black uppercase italic tracking-widest transition-all rounded-xl ${
          isOpen
            ? "text-orange-600 bg-orange-50 dark:bg-orange-600/5"
            : "text-gray-500 hover:text-gray-900 dark:hover:text-white"
        }`}>
        <div className="flex items-center gap-2">
          <Zap
            size={14}
            className={isOpen ? "fill-orange-600" : "opacity-0"}
          />
          <span>{label}</span>
        </div>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}>
          <ChevronDown size={16} />
        </motion.div>
      </button>

      {/* 🏁 Collapsible Links */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden">
            <ul className="flex flex-col gap-1 mt-1 ml-4 border-l-2 border-gray-100 dark:border-gray-800">
              {links.map((link: LinkItem) => {
                const isActive = pathname === link.href;
                return (
                  <li
                    key={link.href}
                    className="relative">
                    <Link
                      href={link.href}
                      className={`flex items-center gap-3 px-6 py-2.5 text-xs font-bold transition-all relative group ${
                        isActive
                          ? "text-orange-600 italic"
                          : "text-gray-500 dark:text-zinc-400 hover:text-orange-600"
                      }`}>
                      {/* Active Indicator Line */}
                      {isActive && (
                        <motion.div
                          layoutId="activeTab"
                          className="absolute left-[-2px] top-1/4 bottom-1/4 w-[3px] bg-orange-600 rounded-full"
                        />
                      )}

                      {link.icon && (
                        <span
                          className={`transition-transform duration-300 ${isActive ? "scale-110 text-orange-600" : "group-hover:scale-110"}`}>
                          {link.icon}
                        </span>
                      )}

                      <span
                        className={
                          isActive ? "tracking-tight" : "tracking-normal"
                        }>
                        {link.label}
                      </span>

                      {isActive && (
                        <motion.div
                          initial={{ x: -10, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          className="ml-auto">
                          <Zap
                            size={10}
                            className="fill-orange-600 text-orange-600"
                          />
                        </motion.div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
