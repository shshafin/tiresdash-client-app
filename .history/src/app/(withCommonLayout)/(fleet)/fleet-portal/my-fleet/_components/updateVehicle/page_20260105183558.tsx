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
import { Edit3 } from "lucide-react";

import FXForm from "@/src/components/form/FXForm";
import FXInput from "@/src/components/form/FXInput";
import { useUpdateVehicle } from "@/src/hooks/fleetVehicle.hook";
import { FleetVehicleValidation } from "@/src/schemas/vehicle.schema";

interface UpdateProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  vehicle: any;
}

const UpdateVehicleModal = ({ isOpen, onOpenChange, vehicle }: UpdateProps) => {
  const { mutate: updateVehicle, isPending } = useUpdateVehicle();

  const onSubmit = (data: any) => {
    const onSubmit = (data: any) => {
  // 🛡️ সিনিয়র এপ্রোচ: সরাসরি ডাটা পাঠানো
  // কারণ ব্যাকএন্ডে কন্ট্রোলারে আমরা অলরেডি 'req.body' এক্সেস করি
  updateVehicle(
    { id: vehicle._id, data: data }, 
    {
      onSuccess: () => {
        onOpenChange(false);
      },
    }
  );
};
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      backdrop="blur"
      scrollBehavior="inside"
      placement="center"
      className="rounded-[30px] md:rounded-[40px] border border-gray-100 dark:border-gray-800 m-4">
      <ModalContent>
        {/* 🔥 .shape.body ইউজ করছি যাতে ভ্যালিডেশন এরর না দেয় */}
        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(
            FleetVehicleValidation.updateFleetVehicleZodSchema.shape.body
          )}
          defaultValues={vehicle}>
          <ModalHeader className="flex flex-col gap-1 p-6 md:p-8 pb-4">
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

          <ModalBody className="p-6 md:p-8 pt-4">
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FXInput
                  name="year"
                  label="Year"
                  placeholder="2024"
                />
                <FXInput
                  name="make"
                  label="Make"
                  placeholder="Ford"
                />
                <FXInput
                  name="model"
                  label="Model"
                  placeholder="F-150"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FXInput
                  name="licensePlate"
                  label="License Plate"
                />
                <FXInput
                  name="vin"
                  label="VIN Number"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
            </div>
          </ModalBody>

          <ModalFooter className="p-6 md:p-8 pt-4 flex flex-col-reverse sm:flex-row gap-3">
            <Button
              variant="light"
              className="font-bold uppercase italic text-[11px] w-full sm:w-auto"
              onPress={() => onOpenChange(false)}>
              Discard
            </Button>
            <Button
              type="submit"
              color="primary"
              isLoading={isPending}
              className="font-black uppercase italic tracking-widest px-10 h-12 rounded-2xl shadow-lg shadow-blue-600/20 w-full sm:w-auto">
              Update Manifest
            </Button>
          </ModalFooter>
        </FXForm>
      </ModalContent>
    </Modal>
  );
};

export default UpdateVehicleModal;
