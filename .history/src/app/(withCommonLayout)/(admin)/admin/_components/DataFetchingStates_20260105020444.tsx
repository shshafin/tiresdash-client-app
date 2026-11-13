import {
  CloudAlert,
  LoaderCircle,
  SearchX,
  Zap,
  AlertTriangle,
  Database,
} from "lucide-react";
import { motion } from "framer-motion";

export const DataLoading = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 w-full h-[250px] rounded-[32px] bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 shadow-xl overflow-hidden relative">
      {/* 🏎️ Sporty Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-600/5 to-transparent animate-pulse" />

      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          className="text-orange-600">
          <LoaderCircle
            size={40}
            strokeWidth={3}
          />
        </motion.div>
        <Zap
          size={14}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-orange-600 fill-orange-600"
        />
      </div>

      <div className="text-center relative">
        <p className="text-xs font-black uppercase italic tracking-[0.2em] text-orange-600">
          Syncing Engine
        </p>
        <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
          Acquiring performance data...
        </p>
      </div>
    </div>
  );
};

export const DataError = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 w-full h-[250px] rounded-[32px] bg-red-50/30 dark:bg-red-950/10 border border-red-100 dark:border-red-900/20 shadow-xl">
      <div className="p-4 bg-red-100 dark:bg-red-600/20 rounded-2xl text-red-600 shadow-lg shadow-red-600/10">
        <AlertTriangle size={32} />
      </div>

      <div className="text-center">
        <p className="text-sm font-black uppercase italic tracking-tighter text-red-700 dark:text-red-500">
          System Malfunction
        </p>
        <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
          Critical error in data retrieval
        </p>
      </div>

      <button
        onClick={() => window.location.reload()}
        className="mt-2 px-6 py-2 bg-red-600 hover:bg-red-700 text-white text-[10px] font-black uppercase italic rounded-full transition-all">
        Retry Diagnostics
      </button>
    </div>
  );
};

export const DataEmpty = () => {
  return (
    <div className="flex flex-col justify-center items-center gap-4 w-full h-[250px] rounded-[32px] bg-white dark:bg-[#0f1115] border border-dashed border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-2xl text-gray-400">
        <Database size={32} />
      </div>

      <div className="text-center">
        <p className="text-sm font-black uppercase italic tracking-tighter text-gray-600 dark:text-gray-400">
          Garage Empty
        </p>
        <p className="text-[10px] font-bold text-gray-400 uppercase mt-1">
          No records found in current sector
        </p>
      </div>
    </div>
  );
};
