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
import { useGetAllServices } from "@/src/hooks/service.hook"; // তোর সার্ভিস ফেচ করার হুক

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
  // 🔍 সব গ্লোবাল সার্ভিস নিয়ে আসা
  const { data: servicesData, isLoading } = useGetAllServices();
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
      <div className="flex justify-between items-center">
        <Button
          variant="flat"
          onPress={prevStep}
          startContent={<ArrowLeft size={16} />}
          className="font-bold uppercase italic text-xs rounded-2xl">
          Back to Vehicles
        </Button>
        <Button
          isDisabled={isNextDisabled}
          onPress={nextStep}
          color="danger"
          className="font-black uppercase italic text-xs px-8 rounded-2xl shadow-lg shadow-rose-600/20"
          endContent={<ArrowRight size={16} />}>
          Review Summary
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 🛠️ Service List (Left Side - 2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-xl font-black uppercase italic tracking-tighter flex items-center gap-2">
            <Wrench
              className="text-rose-600"
              size={20}
            />
            Required <span className="text-rose-600">Services</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {services.map((service: any) => {
              const isSelected = formData.services.includes(service._id);
              return (
                <Card
                  key={service._id}
                  isPressable
                  onPress={() => toggleService(service._id)}
                  className={`rounded-[24px] border-2 transition-all ${
                    isSelected
                      ? "border-rose-600 bg-rose-600/5 shadow-md"
                      : "border-gray-100 dark:border-gray-800"
                  }`}>
                  <CardBody className="p-4 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Checkbox
                        color="danger"
                        isSelected={isSelected}
                        onValueChange={() => toggleService(service._id)}
                      />
                      <div>
                        <p className="font-bold uppercase italic text-xs">
                          {service.serviceName}
                        </p>
                        <p className="text-[10px] text-gray-500 font-bold">
                          ${service.servicePrice}
                        </p>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </div>

        {/* 📅 Schedule & Location (Right Side - 1 Col) */}
        <div className="space-y-4 bg-gray-50 dark:bg-black/20 p-6 rounded-[32px] border border-gray-100 dark:border-gray-800">
          <h3 className="text-lg font-black uppercase italic tracking-tighter">
            Logistics
          </h3>

          <div className="space-y-4">
            <Input
              type="date"
              label="Date"
              labelPlacement="outside"
              placeholder="Select Date"
              startContent={
                <Calendar
                  size={16}
                  className="text-gray-400"
                />
              }
              value={formData.date}
              onChange={(e) =>
                setFormData({ ...formData, date: e.target.value })
              }
            />

            <Input
              type="time"
              label="Preferred Time"
              labelPlacement="outside"
              placeholder="Select Time"
              startContent={
                <Clock
                  size={16}
                  className="text-gray-400"
                />
              }
              value={formData.time}
              onChange={(e) =>
                setFormData({ ...formData, time: e.target.value })
              }
            />

            <Input
              type="text"
              label="Service Address"
              labelPlacement="outside"
              placeholder="Street, City, Zip Code"
              startContent={
                <MapPin
                  size={16}
                  className="text-gray-400"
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
