"use client";

import React from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Checkbox } from "@heroui/checkbox";
import { Spinner } from "@heroui/spinner";
import { Car, Hash, ArrowRight } from "lucide-react";
import { useGetMyFleet } from "@/src/hooks/fleetVehicle.hook";

interface Props {
  selectedVehicles: string[];
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  nextStep: () => void;
}

const VehicleSelection = ({
  selectedVehicles,
  setFormData,
  nextStep,
}: Props) => {
  // 🔍 ফ্লিটের সব গাড়ি নিয়ে আসা (Pagination ছাড়া সব আনতে পারিস অথবা লিমিট বাড়িয়ে দিতে পারিস)
  const { data: fleetData, isLoading } = useGetMyFleet({ limit: 100 });
  const vehicles = fleetData?.data || [];

  const toggleVehicle = (id: string) => {
    setFormData((prev: any) => {
      const isSelected = prev.vehicles.includes(id);
      return {
        ...prev,
        vehicles: isSelected
          ? prev.vehicles.filter((vId: string) => vId !== id) // আন-চেক করলে রিমুভ
          : [...prev.vehicles, id], // চেক করলে অ্যাড
      };
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner
          color="danger"
          label="Loading Fleet Manifest..."
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-black uppercase italic tracking-tighter">
            Select <span className="text-rose-600">Vehicles</span>
          </h3>
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic">
            {selectedVehicles.length} Units Selected
          </p>
        </div>

        <Button
          isDisabled={selectedVehicles.length === 0}
          onPress={nextStep}
          color="danger"
          className="font-black uppercase italic text-xs px-8 rounded-2xl shadow-lg shadow-rose-600/20"
          endContent={<ArrowRight size={16} />}>
          Continue to Services
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {vehicles.map((vehicle: any) => {
          const isSelected = selectedVehicles.includes(vehicle._id);

          return (
            <Card
              key={vehicle._id}
              isPressable
              onPress={() => toggleVehicle(vehicle._id)}
              className={`rounded-[32px] border-2 transition-all overflow-hidden ${
                isSelected
                  ? "border-rose-600 bg-rose-600/5 shadow-xl shadow-rose-600/5"
                  : "border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115]"
              }`}>
              <CardBody className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div
                    className={`p-3 rounded-2xl ${isSelected ? "bg-rose-600 text-white" : "bg-gray-100 dark:bg-gray-800 text-gray-500"}`}>
                    <Car size={20} />
                  </div>
                  <Checkbox
                    color="danger"
                    isSelected={isSelected}
                    onValueChange={() => toggleVehicle(vehicle._id)}
                  />
                </div>

                <div className="space-y-1">
                  <h4 className="font-black italic uppercase text-sm leading-none">
                    {vehicle.year} {vehicle.make}
                  </h4>
                  <p className="text-rose-600 font-bold italic uppercase text-[10px] tracking-widest">
                    {vehicle.model}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-4">
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest flex items-center gap-1">
                      <Hash size={8} /> Plate
                    </span>
                    <span className="text-[10px] font-bold uppercase">
                      {vehicle.licensePlate}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      VIN (Last 8)
                    </span>
                    <span className="text-[10px] font-bold uppercase">
                      {vehicle.vin?.slice(-8)}
                    </span>
                  </div>
                </div>
              </CardBody>
            </Card>
          );
        })}
      </div>

      {vehicles.length === 0 && (
        <div className="text-center py-20 bg-gray-50 dark:bg-black/20 rounded-[40px] border-2 border-dashed border-gray-200 dark:border-gray-800">
          <p className="text-gray-400 font-bold uppercase italic text-sm">
            No vehicles found in your fleet.
          </p>
        </div>
      )}
    </div>
  );
};

export default VehicleSelection;
