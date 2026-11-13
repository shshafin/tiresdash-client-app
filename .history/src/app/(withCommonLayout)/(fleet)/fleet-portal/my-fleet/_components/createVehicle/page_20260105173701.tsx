"use client";

import React from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Car, Info, ShieldCheck } from "lucide-react";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { useAddVehicle } from "@/src/hooks/fleetVehicle.hook";
import { FleetVehicleValidation } from "@/src/schemas/vehicle.schema";

interface CreateProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

const CreateVehicleModal = ({ isOpen, onOpenChange }: CreateProps) => {
  const { mutate: addVehicle, isPending } = useAddVehicle();

  const onSubmit = (data: any) => {
    addVehicle(data, {
      onSuccess: () => onOpenChange(false),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      backdrop="blur"
      className="rounded-[40px] border border-gray-100 dark:border-gray-800">
      <ModalContent>
        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(
            FleetVehicleValidation.createFleetVehicleZodSchema
          )}>
          <ModalHeader className="flex flex-col gap-1 p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-rose-600 rounded-2xl shadow-lg shadow-rose-600/30">
                <Car
                  className="text-white"
                  size={24}
                />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
                  Add New <span className="text-rose-600">Unit</span>
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  Authorized Fleet Manifest Entry
                </p>
              </div>
            </div>
          </ModalHeader>

          <ModalBody className="p-8 pt-4">
            {/* Vehicle Main Specs */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <FXInput
                name="year"
                label="Year"
                placeholder="e.g. 2024"
              />
              <FXInput
                name="make"
                label="Make"
                placeholder="e.g. Ford"
              />
              <FXInput
                name="model"
                label="Model"
                placeholder="e.g. F-150"
              />
            </div>

            {/* Identification */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <FXInput
                name="licensePlate"
                label="License Plate"
                placeholder="TX-9821"
              />
              <FXInput
                name="vin"
                label="VIN Number"
                placeholder="17-Digit VIN Number"
              />
            </div>

            {/* Tire Specs (Front vs Rear) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <FXInput
                name="frontTireSize"
                label="Front Tire Size"
                placeholder="275/65R18"
              />
              <FXInput
                name="rearTireSize"
                label="Rear Tire Size"
                placeholder="275/65R18"
              />
            </div>

            <FXInput
              name="note"
              label="Fleet Notes (Optional)"
              placeholder="Preferred oil brand, maintenance cycle, etc."
            />

            <div className="mt-4 p-4 bg-gray-50 dark:bg-black/40 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-start gap-3">
              <ShieldCheck
                className="text-rose-600 shrink-0 mt-0.5"
                size={16}
              />
              <p className="text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase italic leading-tight tracking-wide">
                Double-check the tire sizes. Our mobile teams will use this data
                for on-site inventory planning.
              </p>
            </div>
          </ModalBody>

          <ModalFooter className="p-8 pt-4">
            <Button
              variant="light"
              className="font-bold uppercase italic text-[11px]"
              onPress={() => onOpenChange(false)}>
              Discard
            </Button>
            <Button
              type="submit"
              color="danger"
              isLoading={isPending}
              className="font-black uppercase italic tracking-widest px-10 h-12 rounded-2xl shadow-xl shadow-rose-600/30">
              Authorize Access
            </Button>
          </ModalFooter>
        </FXForm>
      </ModalContent>
    </Modal>
  );
};

export default CreateVehicleModal;
