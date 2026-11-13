"use client";

import React from "react";
import { CheckCircle2, Clock, AlertCircle, XCircle } from "lucide-react";

const StatusBadge = ({ status }: { status: string }) => {
  const configs: any = {
    Pending: {
      color:
        "text-amber-600 bg-amber-50 dark:bg-amber-500/5 border-amber-200/50",
      icon: <Clock size={12} />,
    },
    Confirmed: {
      color: "text-blue-600 bg-blue-50 dark:bg-blue-500/5 border-blue-200/50",
      icon: <CheckCircle2 size={12} />,
    },
    Completed: {
      color:
        "text-green-600 bg-green-50 dark:bg-green-500/5 border-green-200/50",
      icon: <CheckCircle2 size={12} />,
    },
    Cancelled: {
      color: "text-red-600 bg-red-50 dark:bg-red-500/5 border-red-200/50",
      icon: <XCircle size={12} />,
    },
  };

  const config = configs[status] || configs.Pending;

  return (
    <div
      className={`flex items-center gap-1.5 px-3 py-1 rounded-full border font-black uppercase italic text-[9px] tracking-widest ${config.color}`}>
      {config.icon}
      {status}
    </div>
  );
};

export default StatusBadge;
