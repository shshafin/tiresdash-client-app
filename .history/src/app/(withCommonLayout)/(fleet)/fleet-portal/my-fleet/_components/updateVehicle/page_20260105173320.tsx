"use client";

import React, { useEffect } from "react";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
} from "@heroui/modal";
import { Button } from "@heroui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { Edit3, Info } from "lucide-react";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { FleetVehicleValidation } from "@/src/validations/vehicle.validation";
import { useUpdateVehicle } from "@/src/hooks/fleetVehicle.hook";

interface UpdateProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: any; // যে গাড়িটা এডিট হবে
}

const UpdateVehicleModal = ({ isOpen, onOpenChange, vehicle }: UpdateProps) => {
  const { mutate: updateVehicle, isPending } = useUpdateVehicle();

  const onSubmit = (data: any) => {
    updateVehicle(
      { id: vehicle._id, data },
      {
        onSuccess: () => onOpenChange(false),
      }
    );
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      backdrop="blur"
      className="rounded-[40px] border border-gray-100 dark:border-gray-800">
      <ModalContent>
        {/* এখানে ডিফল্ট ভ্যালু হিসেবে কারেন্ট গাড়ির ডাটা পাস করা হয়েছে */}
        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(
            FleetVehicleValidation.updateFleetVehicleZodSchema
          )}
          defaultValues={vehicle}>
          <ModalHeader className="flex flex-col gap-1 p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-600/10 rounded-2xl text-blue-600">
                <Edit3 size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                  Update <span className="text-blue-600">Unit</span>
                </h2>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                  Modify vehicle specifications
                </p>
              </div>
            </div>
          </ModalHeader>

          <ModalBody className="p-8 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <FXInput
                name="year"
                label="Year"
              />
              <FXInput
                name="make"
                label="Make"
              />
              <FXInput
                name="model"
                label="Model"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <FXInput
                name="licensePlate"
                label="License Plate"
              />
              <FXInput
                name="vin"
                label="VIN Number"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <FXInput
                name="frontTireSize"
                label="Front Tire Size"
              />
              <FXInput
                name="rearTireSize"
                label="Rear Tire Size"
              />
            </div>

            <FXInput
              name="note"
              label="Additional Notes"
            />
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
              color="primary"
              isLoading={isPending}
              className="font-black uppercase italic tracking-widest px-10 rounded-2xl shadow-lg shadow-blue-600/20">
              Update Manifest
            </Button>
          </ModalFooter>
        </FXForm>
      </ModalContent>
    </Modal>
  );
};

export default UpdateVehicleModal;
