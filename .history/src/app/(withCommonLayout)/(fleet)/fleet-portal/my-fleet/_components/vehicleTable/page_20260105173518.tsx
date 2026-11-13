"use client";

import React, { useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Spinner } from "@heroui/spinner";
import { Car, Trash2, Edit3, Eye, Hash, Disc } from "lucide-react";
import { useDeleteVehicle } from "@/src/hooks/fleetVehicle.hook";
import UpdateVehicleModal from "../updateVehicle/page";
import ViewVehicleModal from "../viewVehicle/page";

// Modals


interface VehicleTableProps {
  vehicles: any[];
  isLoading: boolean;
}

const VehicleTable = ({ vehicles, isLoading }: VehicleTableProps) => {
  const { mutate: deleteVehicle } = useDeleteVehicle();

  // State for modals
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [isUpdateOpen, setIsUpdateOpen] = useState(false);
  const [isViewOpen, setIsViewOpen] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner
          color="danger"
          size="lg"
          label="Scanning Fleet..."
          labelColor="danger"
        />
      </div>
    );
  }

  if (!vehicles || vehicles.length === 0) {
    return (
      <div className="text-center py-20 bg-white dark:bg-[#0f1115] rounded-[32px] border-2 border-dashed border-gray-100 dark:border-gray-800">
        <Car
          size={48}
          className="mx-auto text-gray-300 mb-4"
        />
        <h3 className="text-lg font-black uppercase italic tracking-tighter text-gray-400">
          No Units Found
        </h3>
        <p className="text-[10px] text-gray-500 uppercase font-bold mt-1 italic">
          Your fleet manifest is empty.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((vehicle) => (
          <Card
            key={vehicle._id}
            className="rounded-[32px] border border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115] hover:shadow-2xl hover:shadow-rose-600/5 transition-all group overflow-hidden">
            <CardBody className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div className="p-3 bg-rose-600/10 rounded-2xl text-rose-600 border border-rose-600/5 group-hover:scale-110 transition-transform">
                  <Car size={22} />
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    className="text-gray-400 hover:text-rose-600"
                    onPress={() => {
                      setSelectedVehicle(vehicle);
                      setIsUpdateOpen(true);
                    }}>
                    <Edit3 size={16} />
                  </Button>
                  <Button
                    isIconOnly
                    variant="light"
                    size="sm"
                    className="text-gray-400 hover:text-red-600"
                    onPress={() => deleteVehicle(vehicle._id)}>
                    <Trash2 size={16} />
                  </Button>
                </div>
              </div>

              <div className="space-y-1 mb-6">
                <h3 className="text-lg font-black italic uppercase text-gray-900 dark:text-white leading-none">
                  {vehicle.year} {vehicle.make}
                </h3>
                <p className="text-rose-600 font-bold italic uppercase text-xs tracking-[0.2em]">
                  {vehicle.model}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-2 border-t border-gray-50 dark:border-gray-800 pt-6">
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <Hash size={10} /> Plate
                  </span>
                  <span className="text-[11px] font-bold uppercase truncate">
                    {vehicle.licensePlate}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <Disc size={10} /> Front Tire
                  </span>
                  <span className="text-[11px] font-bold uppercase truncate">
                    {vehicle.frontTireSize}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                    <Disc size={10} /> Rear Tire
                  </span>
                  <span className="text-[11px] font-bold uppercase truncate">
                    {vehicle.rearTireSize}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                    VIN Number
                  </span>
                  <span className="text-[11px] font-bold uppercase truncate">
                    {vehicle.vin.slice(-8)}
                  </span>
                </div>
              </div>

              <Button
                variant="flat"
                fullWidth
                className="mt-6 font-black uppercase italic text-[10px] rounded-xl h-10 hover:bg-rose-600 hover:text-white transition-all"
                onPress={() => {
                  setSelectedVehicle(vehicle);
                  setIsViewOpen(true);
                }}
                startContent={<Eye size={14} />}>
                Unit Details
              </Button>
            </CardBody>
          </Card>
        ))}
      </div>

      {/* Modals Rendering */}
      {selectedVehicle && (
        <>
          <UpdateVehicleModal
            isOpen={isUpdateOpen}
            onOpenChange={setIsUpdateOpen}
            vehicle={selectedVehicle}
          />
          <ViewVehicleModal
            isOpen={isViewOpen}
            onOpenChange={setIsViewOpen}
            vehicle={selectedVehicle}
          />
        </>
      )}
    </>
  );
};

export default VehicleTable;
