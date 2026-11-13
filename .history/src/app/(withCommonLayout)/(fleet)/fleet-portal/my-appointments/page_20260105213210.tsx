"use client";

import React, { useState, useMemo } from "react";
import { useGetMyAppointments } from "@/src/hooks/fleet-Appointment.hook";
import AppointmentList from "./_components/AppointmentList";
import AppointmentFilters from "./_components/AppointmentFilters";
import { Spinner } from "@heroui/spinner";

const MyAppointmentsPage = () => {
  const [status, setStatus] = useState("all");
  const { data: appointmentsData, isLoading } = useGetMyAppointments({}); // সব নিয়ে আসছি

  // 🚀 ফিল্টারিং লজিক (useMemo পারফরম্যান্সের জন্য ভালো)
  const filteredAppointments = useMemo(() => {
    const allData = appointmentsData?.data || [];
    if (status === "all") return allData;

    // স্ট্যাটাস অনুযায়ী ফিল্টার করছি
    return allData.filter((apt: any) => apt.status === status);
  }, [appointmentsData, status]);

  return (
    <div className="space-y-6 p-4 md:p-0 pb-20">
      <div className="bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            Service <span className="text-rose-600">Manifests</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 italic">
            {filteredAppointments.length} Deployments Found
          </p>
        </div>

        {/* ফিল্টার কম্পোনেন্ট */}
        <AppointmentFilters
          currentStatus={status}
          setStatus={setStatus}
        />
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <Spinner
            color="danger"
            label="Scanning Deployments..."
          />
        </div>
      ) : (
        // 🚀 এখানে filteredAppointments পাঠাচ্ছি
        <AppointmentList appointments={filteredAppointments} />
      )}
    </div>
  );
};

export default MyAppointmentsPage;
