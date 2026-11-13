"use client";

import React from "react";
import { Button } from "@heroui/button";

interface FilterProps {
  currentStatus: string;
  setStatus: (status: string) => void;
}

const AppointmentFilters = ({ currentStatus, setStatus }: FilterProps) => {
  const filters = [
    { label: "All Units", value: "all" },
    { label: "Pending", value: "Pending" },
    { label: "Confirmed", value: "Confirmed" },
    { label: "Completed", value: "Completed" },
  ];

  return (
    <div className="flex flex-wrap gap-2 p-1.5 bg-gray-50 dark:bg-black/40 rounded-2xl border border-gray-100 dark:border-gray-800">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          size="sm"
          variant={currentStatus === filter.value ? "solid" : "light"}
          color={currentStatus === filter.value ? "danger" : "default"}
          className={`font-black uppercase italic text-[10px] rounded-xl px-4 ${
            currentStatus === filter.value
              ? "shadow-lg shadow-rose-600/20"
              : "text-gray-500"
          }`}
          onPress={() => setStatus(filter.value)}>
          {filter.label}
        </Button>
      ))}
    </div>
  );
};

export default AppointmentFilters;
