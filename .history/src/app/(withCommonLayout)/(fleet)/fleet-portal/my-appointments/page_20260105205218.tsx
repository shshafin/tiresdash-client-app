"use client";

import React, { useState } from "react";
import { useGetMyAppointments } from "@/src/hooks/fleet-Appointment.hook";
import AppointmentList from "./_components/AppointmentList";
import AppointmentFilters from "./_components/AppointmentFilters";
import { Spinner } from "@heroui/spinner";
import { Calendar } from "lucide-react";

const MyAppointmentsPage = () => {
  const [status, setStatus] = useState("all"); // ফিল্টারিং এর জন্য
  const { data: appointmentsData, isLoading } = useGetMyAppointments({
    status: status === "all" ? undefined : status,
  });

  return (
    <div className="space-y-6 p-4 md:p-0 pb-20">
      {/* 🚀 Header */}
      <div className="bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Service <span className="text-rose-600">Manifests</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 italic">
            Deployment History & Active Status
          </p>
        </div>

        <AppointmentFilters
          currentStatus={status}
          setStatus={setStatus}
        />
      </div>

      {/* 📄 Appointment List */}
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Spinner
            color="danger"
            label="Scanning Deployments..."
          />
        </div>
      ) : (
        <AppointmentList appointments={appointmentsData?.data || []} />
      )}
    </div>
  );
};

export default MyAppointmentsPage;
