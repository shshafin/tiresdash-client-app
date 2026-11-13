"use client";

import { useState, useEffect } from "react";
import { SidebarOptions } from "./SidebarOptions";
import { useUser } from "@/src/context/user.provider";
import { adminLinks, userLinks } from "./constants";
import SidebarLoading from "./Loading";
import { motion } from "framer-motion";
import { Mail, ShieldCheck, User as UserIcon, Zap } from "lucide-react";
import Link from "next/link";

const Sidebar = () => {
  const { user, isLoading } = useUser();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      setLoading(false);
    }
  }, [isLoading]);

  if (loading) {
    return <SidebarLoading />;
  }

  const getInitials = () => {
    const first = user?.firstName?.[0] || "";
    const last = user?.lastName?.[0] || "";
    return `${first}${last}`.toUpperCase();
  };

  return (
    <aside className="space-y-4 p-4 w-full font-sans bg-transparent">
      {/* 🏎️ Performance User Card */}
      <div className="relative overflow-hidden rounded-[32px] border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115] shadow-xl p-8 transition-all group">
        {/* Decorative Sporty Accent */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-orange-600/10 rounded-bl-full pointer-events-none group-hover:bg-orange-600/20 transition-all duration-500" />

        <div className="relative z-10 flex flex-col items-center">
          {/* Avatar with Initials (Racing Badge Style) */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="w-24 h-24 mb-5 rounded-3xl bg-gradient-to-br from-orange-600 to-rose-700 text-white text-4xl font-black italic flex items-center justify-center shadow-lg shadow-orange-600/30 border-2 border-white dark:border-gray-900">
            {getInitials() || <UserIcon size={40} />}
          </motion.div>

          {/* Name & Identity */}
          <div className="space-y-1 text-center">
            <h2 className="text-xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white leading-tight">
              {user?.firstName} {user?.lastName}
            </h2>

            <div className="flex items-center justify-center gap-1.5 text-gray-400">
              <Mail
                size={12}
                className="text-orange-600"
              />
              <p className="text-[11px] font-bold truncate max-w-[180px] tracking-tight">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Role Badge (USA Performance Style) */}
          <div className="mt-5 w-full">
            <div className="flex items-center justify-center gap-2 bg-orange-600/10 border-orange-600/20  dark:bg-orange-600/10 border border-gray-800 dark:border-orange-600/20 py-2.5 px-4 rounded-2xl transition-all">
              <ShieldCheck
                size={14}
                className="text-orange-600"
              />
              <span className="text-[10px] font-black uppercase italic tracking-[0.15em] text-orange-500 dark:text-orange-500">
                {user?.role || "GUEST"} ACCESS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 🏁 Navigation Menu (Natural Height) */}
      <div className="rounded-[32px] bg-white dark:bg-[#0f1115] shadow-xl p-3 border border-gray-100 dark:border-gray-800">
        <div className="px-5 py-4 border-b border-gray-50 dark:border-gray-800/50 mb-3">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">
            Command Center
          </p>
        </div>
        <SidebarOptions
          groups={user?.role === "user" ? userLinks : adminLinks}
        />
      </div>

      {/* 🛠️ Support Section */}
      {/* 🛠️ Compact Support Card */}
      <motion.div
        whileHover={{ x: 5 }}
        className="mx-2 p-4 bg-orange-600 rounded-2xl text-white relative overflow-hidden group cursor-pointer shadow-md shadow-orange-600/20">
        <Link
          href="/contact"
          className="flex items-center gap-3">
          <div className="relative z-10 bg-white/20 p-2 rounded-xl backdrop-blur-md">
            <Zap
              size={18}
              className="fill-white"
            />
          </div>
          <div className="relative z-10">
            <p className="text-[9px] font-black uppercase tracking-widest opacity-80 italic leading-none">
              Support
            </p>
            <p className="font-bold text-xs mt-0.5 tracking-tight">
              Help Center
            </p>
          </div>
          {/* Subtle Background Icon */}
          <div className="absolute -right-1 -bottom-1 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <Zap size={40} />
          </div>
        </Link>
      </motion.div>
    </aside>
  );
};

export default Sidebar;
