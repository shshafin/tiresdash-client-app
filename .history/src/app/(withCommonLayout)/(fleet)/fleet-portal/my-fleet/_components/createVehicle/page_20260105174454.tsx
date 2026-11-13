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
import { Car, ShieldCheck } from "lucide-react";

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

  // 🛠️ সাবমিট হ্যান্ডলার
  const onSubmit = (data: any) => {
    // ব্যাকএন্ড স্কিমা অনুযায়ী ডাটা 'body' প্রপার্টির ভেতর পাঠাতে হবে
    const formattedData = {
      body: data,
    };

    addVehicle(formattedData, {
      onSuccess: () => {
        onOpenChange(false);
      },
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="2xl"
      backdrop="blur"
      scrollBehavior="inside" // মোবাইলে স্ক্রল করার জন্য
      placement="center" // সব ডিভাইসে পজিশন ঠিক রাখার জন্য
      className="rounded-[30px] md:rounded-[40px] border border-gray-100 dark:border-gray-800 m-4">
      <ModalContent>
        <FXForm
          onSubmit={onSubmit}
          // এখানে সরাসরি স্কিমা পাস করো, .body দরকার নেই যদি স্কিমা অলরেডি অবজেক্ট হয়
          resolver={zodResolver(
            FleetVehicleValidation.createFleetVehicleZodSchema
          )}>
          <ModalHeader className="flex flex-col gap-1 p-6 md:p-8 pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 md:p-3 bg-rose-600 rounded-2xl shadow-lg shadow-rose-600/30">
                <Car
                  className="text-white"
                  size={20}
                />
              </div>
              <div>
                <h2 className="text-xl md:text-2xl font-black uppercase italic tracking-tighter text-gray-900 dark:text-white">
                  Add New <span className="text-rose-600">Unit</span>
                </h2>
                <p className="text-[9px] md:text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1 italic">
                  Authorized Fleet Manifest Entry
                </p>
              </div>
            </div>
          </ModalHeader>

          <ModalBody className="p-6 md:p-8 pt-2">
            <div className="space-y-4">
              {/* Vehicle Main Specs */}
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

              {/* Identification */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FXInput
                  name="licensePlate"
                  label="License Plate"
                  placeholder="TX-9821"
                />
                <FXInput
                  name="vin"
                  label="VIN Number"
                  placeholder="17-Digit VIN"
                />
              </div>

              {/* Tire Specs */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                placeholder="Special instructions..."
              />

              <div className="p-4 bg-gray-50 dark:bg-black/40 rounded-2xl border border-gray-100 dark:border-gray-800 flex items-start gap-3">
                <ShieldCheck
                  className="text-rose-600 shrink-0 mt-0.5"
                  size={16}
                />
                <p className="text-[9px] md:text-[10px] font-bold text-gray-500 dark:text-gray-400 uppercase italic leading-tight tracking-wide">
                  Verify specs before authorizing. Data is used for mobile unit
                  inventory.
                </p>
              </div>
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
              color="danger"
              isLoading={isPending}
              className="font-black uppercase italic tracking-widest px-10 h-12 rounded-2xl shadow-xl shadow-rose-600/30 w-full sm:w-auto">
              Authorize Unit
            </Button>
          </ModalFooter>
        </FXForm>
      </ModalContent>
    </Modal>
  );
};

export default CreateVehicleModal;
