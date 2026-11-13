"use client";

import React, { useMemo } from "react";
import { useGetAllOrders } from "@/src/hooks/order.hook";
import OrderTable from "./_components/OrderTable";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../../../(admin)/admin/_components/DataFetchingStates";
import { PackageCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

const Page = () => {
  // 🏎️ Fetching data
  const { data: orders, isLoading, isError } = useGetAllOrders({});

  // 📊 Memoized Stats Calculation
  const stats = useMemo(() => {
    if (!orders?.data) return { total: 0, pending: 0, completed: 0 };
    return {
      total: orders.data.length,
      pending: orders.data.filter(
        (o: any) => o.status === "pending" || o.status === "processing"
      ).length,
      completed: orders.data.filter((o: any) => o.status === "delivered")
        .length,
    };
  }, [orders?.data]);

  if (isLoading) return <DataLoading />;
  if (isError) return <DataError />;
  if (!orders?.data || orders.data.length === 0) return <DataEmpty />;

  return (
    <div className="max-w-7xl mx-auto space-y-10 p-4 md:p-6 lg:p-10 transition-colors duration-300">
      {/* 🏁 Header & Performance Stats Section */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 border-b border-gray-100 dark:border-slate-800 pb-10">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-rose-600 mb-1">
            <Zap
              size={18}
              className="fill-rose-600 animate-pulse"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Personal Archives
            </span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Purchase <span className="text-rose-600">History</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium italic">
            Track your high-performance gear deployments.
          </p>
        </div>

        {/* 📊 Adaptive Stats Bar (No Scrollbar Issue) */}
        <div className="flex flex-wrap sm:flex-nowrap gap-4 w-full lg:w-auto">
          <QuickStat
            label="Total Orders"
            value={stats.total}
            color="rose"
          />
          <QuickStat
            label="Active"
            value={stats.pending}
            color="amber"
          />
          <QuickStat
            label="Delivered"
            value={stats.completed}
            color="emerald"
          />
        </div>
      </div>

      {/* 🛡️ Order Manifest Container */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="bg-white dark:bg-[#0f1115] rounded-[40px] border border-gray-100 dark:border-slate-800 shadow-2xl shadow-gray-200/50 dark:shadow-none overflow-hidden transition-all hover:shadow-rose-500/5">
        <OrderTable orders={orders} />
      </motion.div>

      {/* 📦 Security Note */}
      <div className="flex items-center justify-center gap-3 p-10 bg-gray-50 dark:bg-slate-900/30 rounded-[40px] border border-dashed border-gray-200 dark:border-slate-800">
        <PackageCheck
          className="text-gray-400"
          size={24}
        />
        <p className="text-xs font-bold text-gray-400 uppercase tracking-[0.2em] italic text-center leading-relaxed">
          All transactions are encrypted and verified for secure gear
          deployment.
        </p>
      </div>
    </div>
  );
};

// 🧱 Premium Stat Component
const QuickStat = ({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) => {
  const colors: any = {
    rose: "text-rose-600 border-rose-100 bg-rose-50 dark:bg-rose-900/10 dark:border-rose-900/20",
    amber:
      "text-amber-600 border-amber-100 bg-amber-50 dark:bg-amber-900/10 dark:border-amber-900/20",
    emerald:
      "text-emerald-600 border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-900/20",
  };

  return (
    <div
      className={`
      flex-1 sm:flex-none px-8 py-5 rounded-[24px] border 
      flex flex-col justify-center min-w-[150px]
      transition-all duration-300 
      hover:shadow-lg hover:-translate-y-1 group
      ${colors[color]}
    `}>
      <span className="text-[10px] font-black uppercase italic tracking-widest opacity-60 mb-2 group-hover:opacity-100 transition-opacity">
        {label}
      </span>
      <span className="text-3xl font-black italic tracking-tighter leading-none transition-transform group-hover:scale-110">
        {value}
      </span>
    </div>
  );
};

export default Page;
