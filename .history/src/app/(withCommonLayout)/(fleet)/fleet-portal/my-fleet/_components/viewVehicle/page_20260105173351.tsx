"use client";

import React from "react";
import { Modal, ModalContent, ModalHeader, ModalBody } from "@heroui/modal";
import { Car, Hash, Disc, FileText, Calendar } from "lucide-react";

const ViewVehicleModal = ({ isOpen, onOpenChange, vehicle }: any) => {
  if (!vehicle) return null;

  const SpecItem = ({ icon: Icon, label, value }: any) => (
    <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border border-gray-100 dark:border-white/5">
      <div className="text-rose-600">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">
          {label}
        </p>
        <p className="text-xs font-bold uppercase">{value || "N/A"}</p>
      </div>
    </div>
  );

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="xl"
      className="rounded-[40px]">
      <ModalContent>
        <ModalHeader className="p-8 pb-0">
          <div className="flex flex-col">
            <span className="text-rose-600 text-[10px] font-black uppercase tracking-[0.3em] mb-1">
              Unit Profile
            </span>
            <h2 className="text-3xl font-black italic uppercase tracking-tighter leading-none">
              {vehicle.year} {vehicle.make}{" "}
              <span className="text-rose-600">{vehicle.model}</span>
            </h2>
          </div>
        </ModalHeader>
        <ModalBody className="p-8">
          <div className="grid grid-cols-2 gap-4">
            <SpecItem
              icon={Hash}
              label="License Plate"
              value={vehicle.licensePlate}
            />
            <SpecItem
              icon={FileText}
              label="VIN Number"
              value={vehicle.vin}
            />
            <SpecItem
              icon={Disc}
              label="Front Tires"
              value={vehicle.frontTireSize}
            />
            <SpecItem
              icon={Disc}
              label="Rear Tires"
              value={vehicle.rearTireSize}
            />
          </div>

          <div className="mt-6 p-6 bg-rose-600/5 rounded-[32px] border border-rose-600/10">
            <div className="flex items-center gap-2 mb-4 text-rose-600">
              <Calendar size={16} />
              <h4 className="text-[10px] font-black uppercase tracking-widest italic">
                Last Service Notes
              </h4>
            </div>
            <p className="text-xs text-gray-500 font-medium italic">
              {vehicle.note ||
                "No specific maintenance notes recorded for this unit."}
            </p>
          </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
};

export default ViewVehicleModal;
