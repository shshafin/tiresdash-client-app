"use client";

import { useState, useEffect } from "react";
import { SidebarOptions } from "./SidebarOptions";
import { useUser } from "@/src/context/user.provider";
import { adminLinks, userLinks, fleetLinks } from "./constants"; // ✅ fleetLinks added
import SidebarLoading from "./Loading";
import { motion } from "framer-motion";
import {
  Mail,
  ShieldCheck,
  User as UserIcon,
  Zap,
  Building2,
} from "lucide-react";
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

  // ✅ Get Initials (Handles Fleet Business Name or User Name)
  const getInitials = () => {
    if (user?.role === "fleet_user" && user?.buisnessName) {
      return user.buisnessName.substring(0, 2).toUpperCase();
    }
    const first = user?.firstName?.[0] || "";
    const last = user?.lastName?.[0] || "";
    return `${first}${last}`.toUpperCase();
  };

  // ✅ Determine which links to show
  const getSidebarLinks = () => {
    if (user?.role === "admin") return adminLinks;
    if (user?.role === "fleet_user") return fleetLinks;
    return userLinks;
  };

  // ✅ Dynamic Colors based on Role
  const isFleet = user?.role === "fleet_user";
  const accentColor = isFleet ? "rose-600" : "orange-600";
  const gradientClass = isFleet
    ? "from-rose-600 to-rose-800"
    : "from-orange-600 to-rose-700";

  return (
    <aside className="space-y-4 p-4 w-full font-sans bg-transparent h-full flex flex-col">
      {/* 🏎️ Performance User Card */}
      <div className="relative overflow-hidden rounded-[32px] border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115] shadow-xl p-8 transition-all group">
        {/* Decorative Accent */}
        <div
          className={`absolute top-0 right-0 w-24 h-24 bg-${accentColor}/10 rounded-bl-full pointer-events-none group-hover:bg-${accentColor}/20 transition-all duration-500`}
        />

        <div className="relative z-10 flex flex-col items-center">
          {/* Avatar / Badge */}
          <motion.div
            whileHover={{ scale: 1.05, rotate: -2 }}
            className={`w-24 h-24 mb-5 rounded-3xl bg-gradient-to-br ${gradientClass} text-white text-3xl font-black italic flex items-center justify-center shadow-lg shadow-${accentColor}/30 border-2 border-white dark:border-gray-900 uppercase`}>
            {getInitials() || <UserIcon size={40} />}
          </motion.div>

          {/* Identity Section */}
          <div className="space-y-1 text-center">
            <h2 className="text-xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white leading-tight">
              {isFleet
                ? user?.buisnessName
                : `${user?.firstName} ${user?.lastName}`}
            </h2>

            {isFleet && (
              <p className="text-[10px] font-bold text-rose-600 uppercase italic tracking-widest flex items-center justify-center gap-1">
                <Building2 size={10} /> Fleet Personnel
              </p>
            )}

            <div className="flex items-center justify-center gap-1.5 text-gray-400 mt-2">
              <Mail
                size={12}
                className={`text-${accentColor}`}
              />
              <p className="text-[11px] font-bold truncate max-w-[180px] tracking-tight">
                {user?.email}
              </p>
            </div>
          </div>

          {/* Role Badge */}
          <div className="mt-5 w-full">
            <div
              className={`flex items-center justify-center gap-2 bg-gray-900 dark:bg-${accentColor}/10 border border-gray-800 dark:border-${accentColor}/20 py-2.5 px-4 rounded-2xl transition-all`}>
              <ShieldCheck
                size={14}
                className={`text-${accentColor}`}
              />
              <span
                className={`text-[10px] font-black uppercase italic tracking-[0.15em] text-white dark:text-${isFleet ? "rose-500" : "orange-500"}`}>
                {user?.role?.replace("_", " ") || "GUEST"} ACCESS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 🏁 Navigation Menu */}
      <div className="rounded-[32px] bg-white dark:bg-[#0f1115] shadow-xl p-3 border border-gray-100 dark:border-gray-800 flex-1 overflow-y-auto">
        <div className="px-5 py-4 border-b border-gray-50 dark:border-gray-800/50 mb-3">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 italic">
            Command Center
          </p>
        </div>

        {/* ✅ Passing dynamic links based on role */}
        <SidebarOptions groups={getSidebarLinks()} />
      </div>

      {/* 🛠️ Support Section */}
      <motion.div
        whileHover={{ x: 5 }}
        className={`mx-2 p-4 bg-${accentColor} rounded-2xl text-white relative overflow-hidden group cursor-pointer shadow-md shadow-${accentColor}/20`}>
        <Link
          href={isFleet ? "/fleet-portal/support" : "/contact"}
          className="flex items-center gap-3">
          <div className="relative z-10 bg-white/20 p-2 rounded-xl backdrop-blur-md">
            <Zap
              size={18}
              className="fill-white"
            />
          </div>
          <div className="relative z-10">
            <p className="text-[9px] font-black uppercase tracking-widest opacity-80 italic leading-none">
              Assistance
            </p>
            <p className="font-bold text-xs mt-0.5 tracking-tight">
              {isFleet ? "Fleet Support" : "Help Center"}
            </p>
          </div>
          <div className="absolute -right-1 -bottom-1 opacity-10 group-hover:scale-110 transition-transform duration-500">
            <Zap size={40} />
          </div>
        </Link>
      </motion.div>
    </aside>
  );
};

export default Sidebar;
