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

  const onSubmit = (data: any) => {
    // 🔍 কনসোলে চেক কর ডাটা আসছে কি না
    console.log("Submitting Data:", data);

    // তোর পোস্টম্যান রিকোয়েস্ট অনুযায়ী সরাসরি ডাটা পাঠাতে হবে
    // কারণ ব্যাকএন্ডে গিয়ে বডি স্ট্রাকচারটা হ্যান্ডেল হচ্ছে
    addVehicle(data, {
      onSuccess: () => {
        onOpenChange(false);
      },
      onError: (err) => {
        console.error("Mutation Error:", err);
      },
    });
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
        {/* 🔥 গুরুত্বপূর্ণ: Zod Schema-তে যদি .body থাকে, তবে এখানে .shape.body পাস করতে হবে অথবা স্কিমা ক্লিন করতে হবে */}
        <FXForm
          onSubmit={onSubmit}
          resolver={zodResolver(
            FleetVehicleValidation.createFleetVehicleZodSchema.shape.body
          )}>
          <ModalHeader className="flex flex-col gap-1 p-6 md:p-8 pb-4">
            {/* ... তোর হেডার কোড ... */}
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
              </div>
            </div>
          </ModalHeader>

          <ModalBody className="p-6 md:p-8 pt-2">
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
                  placeholder="TX-9821"
                />
                <FXInput
                  name="vin"
                  label="VIN Number"
                  placeholder="17-Digit VIN"
                />
              </div>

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
