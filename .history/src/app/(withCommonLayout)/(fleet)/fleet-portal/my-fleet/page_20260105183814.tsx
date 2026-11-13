"use client";

import React, { useState } from "react";
import { Search, Plus, FileUp } from "lucide-react";
import { useGetMyFleet } from "@/src/hooks/fleetVehicle.hook";
import VehicleTable from "./_components/vehicleTable/page";
import CreateVehicleModal from "./_components/createVehicle/page";
import BulkUploadModal from "./_components/bulkUpload/page";
import { Button } from "@heroui/button";

const MyFleetPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);

  // 🛡️ সার্চ টার্ম থাকলে সেটা পাঠানো হবে, না থাকলে আনডিফাইন্ড
  const { data: fleetData, isLoading } = useGetMyFleet(
    searchTerm.trim() !== "" ? { searchTerm } : undefined
  );

  return (
    <div className="space-y-6 p-2 md:p-0">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#0f1115] p-6 rounded-[32px] border border-gray-100 dark:border-gray-800 shadow-sm">
        <div>
          <h1 className="text-2xl font-black italic uppercase tracking-tighter text-gray-900 dark:text-white leading-none">
            My <span className="text-rose-600">Fleet</span>
          </h1>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-2 italic">
            Command & Control Manifest
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button
            onPress={() => setIsBulkModalOpen(true)}
            variant="flat"
            className="font-bold uppercase italic text-[10px] rounded-xl h-11"
            startContent={<FileUp size={14} />}>
            Bulk Upload
          </Button>
          <Button
            onPress={() => setIsCreateModalOpen(true)}
            color="danger"
            className="font-black uppercase italic text-[10px] rounded-xl shadow-lg shadow-rose-600/20 px-6 h-11"
            startContent={<Plus size={16} />}>
            Add Vehicle
          </Button>
        </div>
      </div>

      <div className="relative">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          size={18}
        />
        <input
          type="text"
          value={searchTerm} // 👈 Controlled input
          autoComplete="off"
          placeholder="Search by Plate, VIN, or Model..."
          className="w-full pl-12 pr-4 py-4 bg-white dark:bg-[#0f1115] border border-gray-100 dark:border-gray-800 rounded-2xl text-xs font-bold uppercase italic focus:outline-none focus:border-rose-600 transition-all"
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <VehicleTable
        vehicles={fleetData?.data || []}
        isLoading={isLoading}
      />

      <CreateVehicleModal
        isOpen={isCreateModalOpen}
        onOpenChange={setIsCreateModalOpen}
        setSearchTerm={setSearchTerm} // 👈 পাস করা হলো
      />

      <BulkUploadModal
        isOpen={isBulkModalOpen}
        onOpenChange={setIsBulkModalOpen}
      />
    </div>
  );
};

export default MyFleetPage;
