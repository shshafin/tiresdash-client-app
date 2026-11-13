"use client";

import React from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Checkbox } from "@heroui/checkbox";
import { Spinner } from "@heroui/spinner";
import { Input } from "@heroui/input";
import {
  Wrench,
  Calendar,
  Clock,
  MapPin,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import { useGetServices } from "@/src/hooks/service.hook";

interface Props {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  nextStep: () => void;
  prevStep: () => void;
}

const ServiceSelection = ({
  formData,
  setFormData,
  nextStep,
  prevStep,
}: Props) => {
  const { data: servicesData, isLoading } = useGetServices({});
  const services = servicesData?.data || [];

  const toggleService = (id: string) => {
    setFormData((prev: any) => {
      const isSelected = prev.services.includes(id);
      return {
        ...prev,
        services: isSelected
          ? prev.services.filter((sId: string) => sId !== id)
          : [...prev.services, id],
      };
    });
  };

  const isNextDisabled =
    formData.services.length === 0 ||
    !formData.date ||
    !formData.time ||
    !formData.address;

  // কমন ইনপুট স্টাইল
  const inputClassNames = {
    label:
      "text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2", // লেবেল আর ইনপুটের মাঝে স্পেস
    inputWrapper: [
      "h-12",
      "border-gray-200 dark:border-gray-800",
      "hover:border-rose-500",
      "focus-within:!border-rose-500",
      "bg-white dark:bg-[#0f1115]",
      "rounded-2xl",
    ],
    input: "text-xs font-bold uppercase italic",
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Spinner
          color="danger"
          label="Fetching Service Menu..."
        />
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
        <Button
          variant="flat"
          onPress={prevStep}
          startContent={<ArrowLeft size={16} />}
          className="w-full sm:w-auto font-bold uppercase italic text-xs rounded-2xl">
          Back to Vehicles
        </Button>

        <Button
          isDisabled={isNextDisabled}
          onPress={nextStep}
          color="danger"
          className="w-full sm:w-auto font-black uppercase italic text-xs px-8 rounded-2xl shadow-lg shadow-rose-600/20"
          endContent={<ArrowRight size={16} />}>
          Review Summary
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 🛠️ Service List */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex flex-col">
            <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-2">
              <Wrench
                className="text-rose-600"
                size={20}
              />
              Required <span className="text-rose-600">Services</span>
            </h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
              Select one or more services to be performed
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service: any) => {
              const isSelected = formData.services.includes(service._id);
              return (
                <Card
                  key={service._id}
                  isPressable
                  onPress={() => toggleService(service._id)}
                  className={`rounded-[28px] border-2 transition-all ${
                    isSelected
                      ? "border-rose-600 bg-rose-600/5 shadow-md"
                      : "border-gray-100 dark:border-gray-800 bg-white dark:bg-[#0f1115]"
                  }`}>
                  <CardBody className="p-4 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        color="danger"
                        isSelected={isSelected}
                        onValueChange={() => toggleService(service._id)}
                      />
                      <div>
                        <p className="font-bold uppercase italic text-[11px] leading-tight">
                          {service.serviceName}
                        </p>
                        <p className="text-[9px] text-rose-600 font-black mt-0.5">
                          EST. ${service.servicePrice}
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>

        {/* 📅 Schedule & Location (Fixed UI) */}
        <div className="bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800 shadow-sm self-start sticky top-24">
          <div className="mb-8">
            <h3 className="text-lg font-black uppercase italic tracking-tighter">
              Service <span className="text-rose-600">Logistics</span>
            </h3>
            <div className="h-1 w-10 bg-rose-600 mt-1" />
          </div>

          <div className="space-y-8">
            <Input
              type="date"
              label="Deployment Date"
              labelPlacement="outside"
              placeholder="Select Date"
              variant="bordered"
              classNames={inputClassNames}
              startContent={
                <Calendar
                  size={16}
                  className="text-rose-600"
                />
              }
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />

            <Input
              type="time"
              label="Preferred Time Slot"
              labelPlacement="outside"
              placeholder="Select Time"
              variant="bordered"
              classNames={inputClassNames}
              startContent={
                <Clock
                  size={16}
                  className="text-rose-600"
                />
              }
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />

            <Input
              type="text"
              label="Service Site Address"
              labelPlacement="outside"
              placeholder="Street, City, Zip Code"
              variant="bordered"
              classNames={inputClassNames}
              startContent={
                <MapPin
                  size={16}
                  className="text-rose-600"
                />
              }
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSelection;
