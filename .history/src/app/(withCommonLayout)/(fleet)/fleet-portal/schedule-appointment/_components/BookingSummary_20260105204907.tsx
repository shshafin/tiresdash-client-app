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
} from "lucide-react";
import { useCreateFleetAppointment } from "@/src/hooks/fleet-Appointment.hook";
import { useRouter } from "next/navigation";

interface Props {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  prevStep: () => void;
}

const BookingSummary = ({ formData, setFormData, prevStep }: Props) => {
  const router = useRouter();
  const { mutate: createAppointment, isPending } = useCreateFleetAppointment();
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  // 📁 ফাইল হ্যান্ডলিং
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...filesArray]);
    }
  };

  const removeFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  // 🚀 ফাইনাল সাবমিশন
  const handleConfirmBooking = () => {
    const finalData = new FormData();

    // মেইন অবজেক্টটা 'data' কি-তে স্ট্রিং হিসেবে পাঠাচ্ছি (কন্ট্রোলার অনুযায়ী)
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

    // ফাইলগুলো অ্যাপেন্ড করা
    selectedFiles.forEach((file) => {
      finalData.append("files", file);
    });

    createAppointment(finalData, {
      onSuccess: () => {
        router.push("/fleet-portal/my-appointments"); // সাকসেস হলে লিস্টে নিয়ে যাবে
      },
    });
  };

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
        <Button
          variant="flat"
          onPress={prevStep}
          startContent={<ArrowLeft size={16} />}
          className="font-bold uppercase italic text-xs rounded-2xl">
          Back to Services
        </Button>
        <Button
          isLoading={isPending}
          onPress={handleConfirmBooking}
          color="danger"
          className="font-black uppercase italic text-xs px-10 h-12 rounded-2xl shadow-xl shadow-rose-600/30"
          endContent={<FileCheck size={18} />}>
          Confirm & Deploy Manifest
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* 📝 Summary Details */}
        <div className="space-y-6">
          <Card className="rounded-[32px] border border-gray-100 dark:border-gray-800 p-2 shadow-sm">
            <CardBody className="space-y-6">
              <div className="flex items-center gap-3 text-rose-600">
                <ShieldCheck size={24} />
                <h3 className="text-xl font-black uppercase italic tracking-tighter">
                  Manifest Summary
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-black/20 rounded-2xl">
                  <CalendarDays
                    className="text-gray-400 mt-1"
                    size={16}
                  />
                  <div>
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Schedule
                    </p>
                    <p className="text-xs font-bold uppercase">
                      {formData.date} at {formData.time}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-black/20 rounded-2xl">
                  <MapPin
                    className="text-gray-400 mt-1"
                    size={16}
                  />
                  <div>
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Location
                    </p>
                    <p className="text-xs font-bold uppercase truncate w-32">
                      {formData.address}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Car
                    size={14}
                    className="text-rose-600"
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Selected Units ({formData.vehicles.length})
                  </span>
                </div>
                <Divider className="bg-gray-100 dark:bg-gray-800" />

                <div className="flex items-center gap-2">
                  <Wrench
                    size={14}
                    className="text-rose-600"
                  />
                  <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                    Selected Services ({formData.services.length})
                  </span>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* 📎 Purchase Order & Notes */}
          <div className="space-y-4">
            <Input
              label="Purchase Order (PO) #"
              labelPlacement="outside"
              placeholder="Ex: PO-2024-001"
              value={formData.poNumber}
              onChange={(e) =>
                setFormData({ ...formData, poNumber: e.target.value })
              }
              className="font-bold italic"
            />
            <Textarea
              label="Additional Field Notes"
              labelPlacement="outside"
              placeholder="Special instructions for the technician..."
              value={formData.notes}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              className="font-bold italic"
            />
          </div>
        </div>

        {/* 📤 File Upload Section */}
        <div className="bg-gray-50 dark:bg-black/20 p-8 rounded-[40px] border border-dashed border-gray-200 dark:border-gray-800">
          <div className="text-center space-y-4">
            <div className="inline-flex p-4 bg-white dark:bg-[#0f1115] rounded-full shadow-lg text-rose-600">
              <UploadCloud size={32} />
            </div>
            <h4 className="text-sm font-black uppercase italic tracking-widest">
              Upload PO or Images
            </h4>
            <p className="text-[10px] text-gray-400 font-bold uppercase italic tracking-wider">
              Drag & Drop files or click below
            </p>

            <input
              type="file"
              multiple
              id="file-upload"
              className="hidden"
              onChange={handleFileChange}
            />
            <label htmlFor="file-upload">
              <Button
                as="span"
                variant="flat"
                color="danger"
                className="font-bold uppercase italic text-[10px] cursor-pointer">
                Select Files
              </Button>
            </label>

            <div className="mt-6 space-y-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-white dark:bg-[#0f1115] rounded-xl border border-gray-100 dark:border-gray-800">
                  <p className="text-[10px] font-bold uppercase italic truncate w-48">
                    {file.name}
                  </p>
                  <Button
                    isIconOnly
                    size="sm"
                    variant="light"
                    color="danger"
                    onPress={() => removeFile(index)}>
                    <X size={14} />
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
