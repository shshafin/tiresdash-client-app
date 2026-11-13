"use client";

import React, { useState } from "react";
import { Card, CardBody } from "@heroui/card";
import { Button } from "@heroui/button";
import { Divider } from "@heroui/divider";
import { Input, Textarea } from "@heroui/input";
import {
  FileCheck,
  Car,
  Wrench,
  CalendarDays,
  MapPin,
  ArrowLeft,
  ShieldCheck,
  UploadCloud,
  X,
  FileText,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useCreateFleetAppointment } from "@/src/hooks/fleetAppointments.hook";

interface Props {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  prevStep: () => void;
}

const BookingSummary = ({ formData, setFormData, prevStep }: Props) => {
  const router = useRouter();
  const { mutate: createAppointment, isPending } = useCreateFleetAppointment();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // কমন ইনপুট স্টাইল (ServiceSelection এর সাথে মিল রেখে)
  const inputClassNames = {
    label:
      "text-[10px] font-black uppercase tracking-widest text-gray-500 dark:text-gray-400 mb-2",
    inputWrapper: [
      "border-gray-200 dark:border-gray-800",
      "hover:border-rose-500",
      "focus-within:!border-rose-500",
      "bg-white dark:bg-[#0f1115]",
      "rounded-2xl",
    ],
    input: "text-xs font-bold uppercase italic",
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);

      // ফাইল টাইপ ভ্যালিডেশন (ছবি এবং পিডিএফ)
      const validFiles = filesArray.filter(
        (file) =>
          file.type.startsWith("image/") || file.type === "application/pdf"
      );

      if (validFiles.length !== filesArray.length) {
        toast.error("Only Images and PDF files are allowed.");
      }

      setSelectedFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleConfirmBooking = () => {
    const finalData = new FormData();

    const payload = {
      vehicles: formData.vehicles,
      services: formData.services,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      poNumber: formData.poNumber,
      notes: formData.notes,
    };

    finalData.append("data", JSON.stringify(payload));

    selectedFiles.forEach((file) => {
      finalData.append("files", file);
    });

    createAppointment(finalData, {
      onSuccess: () => {
        router.push("/fleet-portal/my-appointments");
      },
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center">
        <Button
          variant="flat"
          onPress={prevStep}
          startContent={<ArrowLeft size={16} />}
          className="w-full sm:w-auto font-bold uppercase italic text-xs rounded-2xl">
          Back to Services
        </Button>

        <Button
          isLoading={isPending}
          onPress={handleConfirmBooking}
          color="danger"
          className="w-full sm:w-auto font-black uppercase italic text-xs px-10 h-12 rounded-2xl shadow-xl shadow-rose-600/30"
          endContent={<FileCheck size={18} />}>
          Confirm & Deploy Manifest
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <Card className="rounded-3xl sm:rounded-[40px] border border-gray-100 dark:border-gray-800 p-3 sm:p-4 shadow-sm bg-white dark:bg-[#0f1115]">
            <CardBody className="space-y-5 sm:space-y-6">
              {/* Header */}
              <div className="flex items-center gap-2 sm:gap-3 text-rose-600">
                <ShieldCheck
                  size={20}
                  className="sm:hidden"
                />
                <ShieldCheck
                  size={24}
                  className="hidden sm:block"
                />
                <h3 className="text-lg sm:text-xl font-black uppercase italic tracking-tighter">
                  Manifest Summary
                </h3>
              </div>

              {/* Schedule + Site */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-start gap-3 p-3 sm:p-4 bg-gray-50 dark:bg-black/20 rounded-2xl sm:rounded-3xl border border-gray-100 dark:border-gray-800">
                  <CalendarDays
                    className="text-rose-600 mt-1"
                    size={14}
                  />
                  <div>
                    <p className="text-[7px] sm:text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Schedule
                    </p>
                    <p className="text-[9px] sm:text-[10px] font-bold uppercase">
                      {formData.date} @ {formData.time}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 sm:p-4 bg-gray-50 dark:bg-black/20 rounded-2xl sm:rounded-3xl border border-gray-100 dark:border-gray-800">
                  <MapPin
                    className="text-rose-600 mt-1"
                    size={14}
                  />
                  <div className="w-full">
                    <p className="text-[7px] sm:text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Site
                    </p>
                    <p className="text-[9px] sm:text-[10px] font-bold uppercase truncate sm:w-32">
                      {formData.address}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3 px-1 sm:px-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Car
                      size={12}
                      className="text-rose-600 sm:hidden"
                    />
                    <Car
                      size={14}
                      className="text-rose-600 hidden sm:block"
                    />
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Total Units
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-black italic">
                    {formData.vehicles.length} Units
                  </span>
                </div>

                <Divider className="opacity-40" />

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Wrench
                      size={12}
                      className="text-rose-600 sm:hidden"
                    />
                    <Wrench
                      size={14}
                      className="text-rose-600 hidden sm:block"
                    />
                    <span className="text-[9px] sm:text-[10px] font-black uppercase tracking-widest text-gray-500">
                      Service Types
                    </span>
                  </div>
                  <span className="text-[11px] sm:text-xs font-black italic">
                    {formData.services.length} Selected
                  </span>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Logistics Inputs with Fixed Spacing */}
          <div className="space-y-8 bg-white dark:bg-[#0f1115] p-8 rounded-[40px] border border-gray-100 dark:border-gray-800">
            <Input
              label="Purchase Order (PO) Number"
              labelPlacement="outside"
              placeholder="Ex: PO-7782-X"
              variant="bordered"
              classNames={inputClassNames}
              value={formData.poNumber}
              onChange={(e) =>
                setFormData({ ...formData, poNumber: e.target.value })
              }
            />
            <Textarea
              label="Field Operations Notes"
              labelPlacement="outside"
              placeholder="Gate codes, technician instructions, etc."
              variant="bordered"
              classNames={{
                ...inputClassNames,
                input: "text-xs font-bold italic min-h-[100px]",
              }}
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
            />
          </div>
        </div>

        {/* 📤 Improved File Upload */}
        <div className="bg-gray-50 dark:bg-black/20 p-8 rounded-[40px] border-2 border-dashed border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center min-h-[400px]">
          <div className="text-center space-y-4 w-full">
            <div className="inline-flex p-5 bg-white dark:bg-[#0f1115] rounded-full shadow-xl text-rose-600 border border-gray-100 dark:border-gray-800">
              <UploadCloud size={40} />
            </div>
            <div>
              <h4 className="text-sm font-black uppercase italic tracking-widest">
                Manifest Attachments
              </h4>
              <p className="text-[9px] text-gray-400 font-bold uppercase italic tracking-widest mt-1">
                Supported: JPG, PNG, PDF (Max 5MB)
              </p>
            </div>

            <input
              type="file"
              multiple
              accept="image/*,application/pdf"
              id="file-upload"
              className="hidden"
              onChange={handleFileChange}
            />
            <label
              htmlFor="file-upload"
              className="block">
              <Button
                as="span"
                color="danger"
                variant="flat"
                className="font-black uppercase italic text-[10px] px-8 rounded-xl cursor-pointer">
                Select Files
              </Button>
            </label>

            <div className="mt-8 space-y-3 max-h-[250px] overflow-y-auto px-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800 animate-in fade-in slide-in-from-top-2">
                  <div className="flex items-center gap-3 truncate">
                    <div className="p-2 bg-rose-50 dark:bg-rose-500/5 rounded-lg text-rose-600">
                      <FileText size={14} />
                    </div>
                    <p className="text-[10px] font-bold uppercase italic truncate max-w-[150px]">
                      {file.name}
                    </p>
                  </div>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    color="danger"
                    onPress={() => removeFile(index)}>
                    <X size={16} />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;
