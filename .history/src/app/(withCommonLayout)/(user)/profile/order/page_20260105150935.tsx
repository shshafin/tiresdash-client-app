"use client";

import React, { useMemo } from "react";
import { useGetAllOrders } from "@/src/hooks/order.hook";
import OrderTable from "./_components/OrderTable";
import {
  DataEmpty,
  DataError,
  DataLoading,
} from "../../../(admin)/admin/_components/DataFetchingStates";
import { ShoppingBag, TrendingUp, PackageCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";

const Page = () => {
  // 🏎️ Fetching with cache-first approach
  const { data: orders, isLoading, isError } = useGetAllOrders({});

  // 📊 Optimized Stats Calculation (Memoized)
  const stats = useMemo(() => {
    if (!orders?.data) return { total: 0, pending: 0, completed: 0 };
    return {
      total: orders.data.length,
      pending: orders.data.filter((o: any) => o.status === "pending").length,
      completed: orders.data.filter((o: any) => o.status === "delivered")
        .length,
    };
  }, [orders?.data]);

  if (isLoading) return <DataLoading />;
  if (isError) return <DataError />;
  if (!orders?.data || orders.data.length === 0) return <DataEmpty />;

  return (
    <div className="max-w-7xl mx-auto space-y-10 p-4 md:p-6 lg:p-8">
      {/* 🏁 Adaptive Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-gray-100 dark:border-slate-800 pb-8 transition-colors">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-rose-600 mb-1">
            <Zap
              size={18}
              className="fill-rose-600"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] italic text-gray-400">
              Personal Archives
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Purchase <span className="text-rose-600">History</span>
          </h1>
          <p className="text-sm text-gray-500 font-medium italic">
            Track your gear deployments and transactions.
          </p>
        </div>

        {/* 📊 Performance Stats Bar */}
        <div className="flex gap-3 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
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

      {/* 🛡️ Order Table Container */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-[#0f1115] rounded-[32px] border border-gray-100 dark:border-slate-800 shadow-xl overflow-hidden transition-all hover:shadow-rose-500/5">
        <OrderTable orders={orders} />
      </motion.div>

      {/* 📦 Footer Note */}
      <div className="flex items-center justify-center gap-3 p-8 bg-gray-50 dark:bg-slate-900/30 rounded-[32px] border border-dashed border-gray-200 dark:border-slate-800">
        <PackageCheck
          className="text-gray-400"
          size={20}
        />
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest italic">
          All deployments are verified and logged for high-performance tracking.
        </p>
      </div>
    </div>
  );
};

// 🧱 Sub-component for clean header stats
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
      className={`px-6 py-3 rounded-2xl border flex flex-col min-w-[120px] transition-transform hover:scale-105 ${colors[color]}`}>
      <span className="text-[9px] font-black uppercase italic tracking-wider opacity-70">
        {label}
      </span>
      <span className="text-xl font-black italic tracking-tighter">
        {value}
      </span>
    </div>
  );
};

export default Page;
