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
import { Tabs, Tab } from "@heroui/tabs";
import { Divider } from "@heroui/divider";
import {
  Car,
  Wrench,
  Calendar,
  MapPin,
  FileText,
  Download,
  Hash,
} from "lucide-center"; // তোর প্রজেক্টে lucide-react হলে সেটা দিবি
import { LucideIcon } from "lucide-react";
import StatusBadge from "./StatusBadge";

interface Props {
  isOpen: boolean;
  onOpenChange: () => void;
  appointment: any;
}

const AppointmentDetailModal = ({
  isOpen,
  onOpenChange,
  appointment,
}: Props) => {
  if (!appointment) return null;

  // 🛠️ Backend Base URL (তোর .env বা ডিরেক্ট পোর্ট)
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

  // 📥 Force Download Handler
  const handleDownload = async (fileUrl: string, originalName: string) => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      // ফাইল এক্সটেনশন ঠিক রাখার জন্য অরিজিনাল নাম ইউজ করা
      link.setAttribute("download", originalName);
      document.body.appendChild(link);
      link.click();

      // ক্লিনআপ
      link.parentNode?.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      // ব্যাকআপ হিসেবে নতুন ট্যাবে ওপেন হবে
      window.open(fileUrl, "_blank");
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onOpenChange={onOpenChange}
      size="3xl"
      scrollBehavior="inside"
      className="rounded-[40px] border border-gray-100 dark:border-gray-800">
      <ModalContent>
        {(onClose) => (
          <>
            <ModalHeader className="flex flex-col gap-1 p-8">
              <div className="flex justify-between items-center w-full pr-6">
                <div>
                  <h2 className="text-2xl font-black uppercase italic tracking-tighter">
                    Manifest <span className="text-rose-600">Details</span>
                  </h2>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                    Booking ID: #{appointment._id.toUpperCase()}
                  </p>
                </div>
                <StatusBadge status={appointment.status} />
              </div>
            </ModalHeader>

            <ModalBody className="px-8 pb-8">
              {/* Top Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm">
                    <Calendar size={18} />
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Schedule
                    </p>
                    <p className="text-xs font-bold uppercase">
                      {appointment.date} @ {appointment.time}
                    </p>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-3xl border border-gray-100 dark:border-gray-800 flex items-center gap-4">
                  <div className="p-2 bg-white dark:bg-[#0f1115] rounded-xl text-rose-600 shadow-sm">
                    <MapPin size={18} />
                  </div>
                  <div className="truncate">
                    <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">
                      Location
                    </p>
                    <p className="text-xs font-bold uppercase truncate">
                      {appointment.address}
                    </p>
                  </div>
                </div>
              </div>

              <Tabs
                aria-label="Appointment Details"
                variant="underlined"
                color="danger"
                classNames={{
                  tabList:
                    "gap-6 w-full relative rounded-none p-0 border-b border-divider",
                  cursor: "w-full bg-rose-600",
                  tab: "max-w-fit px-0 h-12",
                  tabContent:
                    "group-data-[selected=true]:text-rose-600 font-black uppercase italic text-xs tracking-widest",
                }}>
                {/* 🚗 Vehicles Tab */}
                <Tab
                  key="vehicles"
                  title={`Fleet Units (${appointment.vehicles?.length})`}>
                  <div className="space-y-3 mt-4">
                    {appointment.vehicles?.map((vehicle: any) => (
                      <div
                        key={vehicle._id}
                        className="flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-gray-50 dark:bg-gray-800 rounded-lg text-gray-400">
                            <Car size={18} />
                          </div>
                          <div>
                            <p className="text-xs font-black uppercase italic">
                              {vehicle.year} {vehicle.make} {vehicle.model}
                            </p>
                            <div className="flex gap-3 mt-1">
                              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                                <Hash size={8} /> {vehicle.licensePlate}
                              </span>
                              <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest italic">
                                VIN: {vehicle.vin?.slice(-8)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Tab>

                {/* 🛠️ Services Tab */}
                <Tab
                  key="services"
                  title="Services">
                  <div className="space-y-3 mt-4">
                    {appointment.services?.map((service: any) => (
                      <div
                        key={service._id}
                        className="flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm">
                        <div className="flex items-center gap-4">
                          <Wrench
                            className="text-rose-600"
                            size={16}
                          />
                          <p className="text-xs font-black uppercase italic">
                            {service.serviceName}
                          </p>
                        </div>
                        <p className="text-xs font-bold text-rose-600">
                          ${service.servicePrice}
                        </p>
                      </div>
                    ))}
                    <Divider className="my-4" />
                    <div className="p-4 bg-rose-600/5 rounded-2xl border border-rose-600/10">
                      <p className="text-[9px] font-black text-rose-600 uppercase tracking-widest mb-1">
                        Fleet PO Number
                      </p>
                      <p className="text-sm font-black uppercase italic tracking-tighter">
                        {appointment.poNumber || "NOT PROVIDED"}
                      </p>
                    </div>
                  </div>
                </Tab>

                {/* 📎 Attachments Tab */}
                <Tab
                  key="files"
                  title={`Files (${appointment.files?.length || 0})`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {appointment.files?.map((file: string, index: number) => {
                      const fileUrl = file.startsWith("http")
                        ? file
                        : `${baseUrl}${file}`;
                      const fileName =
                        file.split("/").pop() || `Attachment_${index + 1}`;

                      return (
                        <div
                          key={index}
                          onClick={() => handleDownload(fileUrl, fileName)}
                          className="flex items-center justify-between p-4 bg-white dark:bg-[#0f1115] rounded-2xl border border-gray-100 dark:border-gray-800 hover:border-rose-600 transition-all group cursor-pointer">
                          <div className="flex items-center gap-3">
                            <FileText
                              size={18}
                              className="text-gray-400 group-hover:text-rose-600"
                            />
                            <span className="text-[10px] font-bold uppercase italic truncate w-32">
                              {fileName.length > 20
                                ? `File_${index + 1}`
                                : fileName}
                            </span>
                          </div>
                          <div className="p-1.5 bg-gray-50 dark:bg-gray-800 rounded-lg group-hover:bg-rose-600 group-hover:text-white transition-colors">
                            <Download size={14} />
                          </div>
                        </div>
                      );
                    })}
                    {(!appointment.files || appointment.files.length === 0) && (
                      <p className="col-span-2 text-center py-10 text-[10px] font-black text-gray-400 uppercase italic tracking-widest">
                        No attachments found.
                      </p>
                    )}
                  </div>
                </Tab>
              </Tabs>

              {appointment.notes && (
                <div className="mt-8 p-6 bg-gray-50 dark:bg-black/20 rounded-[32px] border border-gray-100 dark:border-gray-800">
                  <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-2">
                    Field Operations Notes
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400 italic font-medium leading-relaxed">
                    "{appointment.notes}"
                  </p>
                </div>
              )}
            </ModalBody>

            <ModalFooter className="px-8 pb-8 pt-0">
              <Button
                variant="flat"
                onPress={onClose}
                className="font-black uppercase italic text-xs rounded-2xl px-8">
                Close
              </Button>
            </ModalFooter>
          </>
        )}
      </ModalContent>
    </Modal>
  );
};

export default AppointmentDetailModal;
